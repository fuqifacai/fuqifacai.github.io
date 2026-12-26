### 1\. **What Is Corrective RAG (CRAG)?**

**Corrective RAG (CRAG)** is an improved RAG technique designed to address the limitations of traditional RAG. Traditional RAG enhances a language model's generation capability by retrieving relevant documents from an external knowledge base, but if the retrieved documents are inaccurate or irrelevant, the generated content may become misleading or incorrect. CRAG introduces **self-reflection** and **self-grading** mechanisms to evaluate and correct document quality during retrieval and generation, thereby improving the accuracy and relevance of the generated content.

**The core idea of CRAG**:

+   **Evaluate retrieved documents**: Check whether the retrieved documents are relevant to the user query.
+   **Correction mechanism**: If the documents are irrelevant or of insufficient quality, trigger supplementary retrieval (such as web search) or rewrite the query.
+   **Skip knowledge refinement (optional)**: In the LangGraph implementation, to simplify the flow, the knowledge refinement step for documents is usually skipped (splitting documents into "knowledge fragments" and evaluating them one by one).

**Advantages**:

+   Reduce generation errors (hallucination) caused by retrieving irrelevant documents.
+   Improve the precision and contextual relevance of generated content.
+   By dynamically supplementing external data (such as web search), strengthen the model's ability to handle the latest or missing information.

![LangGraph RAG Pattern: Corrective RAG](https://www.shxcj.com/wp-content/uploads/2025/04/6081a7a35b4d1c84e869aac5935f172-819x1024.jpg)

* * *

### 2\. **CRAG Implementation Logic in LangGraph**

In the LangGraph examples/rag/langgraph\_crag.ipynb example, CRAG is implemented as a workflow based on a **StateGraph**.

![LangGraph RAG Pattern: Corrective RAG](https://www.shxcj.com/wp-content/uploads/2025/04/395e35a6-3299-4e70-9bc4-b17ccacffe51.png)

The CRAG workflow includes the following key steps:

1.  **Retrieve documents (Retrieve)**: Retrieve documents related to the user query from the vector database.
2.  **Grade document relevance (Grade Documents)**: Score the relevance of the retrieved documents and determine whether they meet the generation requirements.
3.  **Decide whether to generate (Decide to Generate)**: Based on the document scores, decide whether to generate the answer directly, trigger a web search, or rewrite the query.
4.  **Rewrite the query (Transform Query)**: If the documents are irrelevant, optimize the query so that retrieval can be more effective.
5.  **Web search (Web Search)**: When the retrieved documents are insufficient to answer the question, use external search to supplement information.
6.  **Generate the answer (Generate)**: Generate the answer based on the final document set.

* * *

### 3\. **Walkthrough of the LangGraph CRAG Sample Code**

The following explains how it works, together with code snippets.

#### 3.1 **Define the Graph State (GraphState)**

LangGraph uses a state dictionary to track data in the workflow. The CRAG state includes:

+   question: the query entered by the user.
+   generation: the final generated answer.
+   web\_search: whether a web search is needed.
+   documents: the list of retrieved documents.

```
from typing import List
from typing_extensions import TypedDict
class GraphState(TypedDict):
    question: str
    generation: str
    web_search: str
    documents: List[str]
```

**Explanation**: This state class defines the data structure that each node in the workflow shares and updates, ensuring that information is passed between nodes.

#### 3.2 **Create the Index**

The example uses the **Chroma** vector database to store document embeddings, and uses **OpenAIEmbeddings** to generate vector representations of the documents.

In our demo, we replaced **OpenAIEmbeddings** with HuggingFaceEmbeddings.

You need to import **from** langchain\_huggingface **import** HuggingFaceEmbeddings.

Also note that several URLs provided in the code below may have expired or may be inaccessible. Please change them to your own. **Explanation**:

+   Load blog posts from the specified URLs and split them into small chunks (250 tokens per chunk).
+   Use OpenAI's embedding model to convert documents into vectors and store them in the Chroma database.
+   Create a retriever to find relevant documents based on the query.

```
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import WebBaseLoader
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings

urls = [
    "https://lilianweng.github.io/posts/2023-06-23-agent/",
    "https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/",
    "https://lilianweng.github.io/posts/2023-10-25-adv-attack-llm/",
]

docs = [WebBaseLoader(url).load() for url in urls]
docs_list = [item for sublist in docs for item in sublist]

text_splitter = RecursiveCharacterTextSplitter.from_tiktoken_encoder(
    chunk_size=250, chunk_overlap=0
)
doc_splits = text_splitter.split_documents(docs_list)

# Add to vectorDB
vectorstore = Chroma.from_documents(
    documents=doc_splits,
    collection_name="rag-chroma",
    embedding=OpenAIEmbeddings(),
)
retriever = vectorstore.as_retriever()
```

#### 3.3 **Define Workflow Nodes**

The CRAG workflow includes the following nodes, and each node handles a specific task:

1.  **Retrieve node (retrieve)**: Retrieve documents related to the query from the vector database.

```
def retrieve(state):
    """
    Retrieve documents

    Args:
        state (dict): The current graph state

    Returns:
        state (dict): New key added to state, documents, that contains retrieved documents
    """
    print("---RETRIEVE---")
    question = state["question"]

    # Retrieval
    documents = retriever.get_relevant_documents(question)
    return {"documents": documents, "question": question}
```

2.  **Document grading node (gradeDocuments)**: Use an LLM to evaluate whether the retrieved documents are relevant to the query, typically returning a binary score of "relevant" or "irrelevant".

```
def grade_documents(state):
    """
    Determines whether the retrieved documents are relevant to the question.

    Args:
        state (dict): The current graph state

    Returns:
        state (dict): Updates documents key with only filtered relevant documents
    """

    print("---CHECK DOCUMENT RELEVANCE TO QUESTION---")
    question = state["question"]
    documents = state["documents"]

    # Score each doc
    filtered_docs = []
    web_search = "No"
    for d in documents:
        score = retrieval_grader.invoke(
            {"question": question, "document": d.page_content}
        )
        grade = score.binary_score
        if grade == "yes":
            print("---GRADE: DOCUMENT RELEVANT---")
            filtered_docs.append(d)
        else:
            print("---GRADE: DOCUMENT NOT RELEVANT---")
            web_search = "Yes"
            continue
    return {"documents": filtered_docs, "question": question, "web_search": web_search}
```

3.  **Generate node (generate)**: Use the relevant documents to generate the final answer.

```
def generate(state):
    """
    Generate answer

    Args:
        state (dict): The current graph state

    Returns:
        state (dict): New key added to state, generation, that contains LLM generation
    """
    print("---GENERATE---")
    question = state["question"]
    documents = state["documents"]

    # RAG generation
    generation = rag_chain.invoke({"context": documents, "question": question})
    return {"documents": documents, "question": question, "generation": generation}
```

4.  **Query rewrite node (transformQuery)**: If the documents are irrelevant, rewrite the query to improve retrieval.

```
def transform_query(state):
    """
    Transform the query to produce a better question.

    Args:
        state (dict): The current graph state

    Returns:
        state (dict): Updates question key with a re-phrased question
    """

    print("---TRANSFORM QUERY---")
    question = state["question"]
    documents = state["documents"]

    # Re-write question
    better_question = question_rewriter.invoke({"question": question})
    return {"documents": documents, "question": better_question}
```

5.  **Web search node (webSearch)**: Perform an external search to supplement the documents.

This uses https://tavily.com/. Register and log in there yourself, create an API Key, and fill it into the environment variable in the demo code. **from** langchain\_community.tools.tavily\_search **import** TavilySearchResults

web\_search\_tool = TavilySearchResults(k=3)

```
def web_search(state):
    """
    Web search based on the re-phrased question.

    Args:
        state (dict): The current graph state

    Returns:
        state (dict): Updates documents key with appended web results
    """

    print("---WEB SEARCH---")
    question = state["question"]
    documents = state["documents"]

    # Web search
    docs = web_search_tool.invoke({"query": question})
    web_results = "\n".join([d["content"] for d in docs])
    web_results = Document(page_content=web_results)
    documents.append(web_results)

    return {"documents": documents, "question": question}
```

6.  Decide to generate

```
def decide_to_generate(state):
    """
    Determines whether to generate an answer, or re-generate a question.

    Args:
        state (dict): The current graph state

    Returns:
        str: Binary decision for next node to call
    """

    print("---ASSESS GRADED DOCUMENTS---")
    state["question"]
    web_search = state["web_search"]
    state["documents"]

    if web_search == "Yes":
        # All documents have been filtered check_relevance
        # We will re-generate a new query
        print(
            "---DECISION: ALL DOCUMENTS ARE NOT RELEVANT TO QUESTION, TRANSFORM QUERY---"
        )
        return "transform_query"
    else:
        # We have relevant documents, so generate answer
        print("---DECISION: GENERATE---")
        return "generate"
```

#### 3.4 **Build the Graph Structure**

The workflow is connected through nodes and edges to form a directed graph:

+   **Nodes**: retrieve, gradeDocuments, generate, transformQuery, webSearch.
+   **Edges**:
    +   From START to retrieve.
    +   From retrieve to gradeDocuments.
    +   Based on the result of gradeDocuments, conditionally jump to generate or transformQuery.
    +   From transformQuery to webSearch, then to generate.
    +   From generate to END.

```
from langgraph.graph import END, StateGraph, START

workflow = StateGraph(GraphState)

# Define the nodes
workflow.add_node("retrieve", retrieve)  # retrieve
workflow.add_node("grade_documents", grade_documents)  # grade documents
workflow.add_node("generate", generate)  # generatae
workflow.add_node("transform_query", transform_query)  # transform_query
workflow.add_node("web_search_node", web_search)  # web search

# Build graph
workflow.add_edge(START, "retrieve")
workflow.add_edge("retrieve", "grade_documents")
workflow.add_conditional_edges(
    "grade_documents",
    decide_to_generate,
    {
        "transform_query": "transform_query",
        "generate": "generate",
    },
)
workflow.add_edge("transform_query", "web_search_node")
workflow.add_edge("web_search_node", "generate")
workflow.add_edge("generate", END)

# Compile
app = workflow.compile()
```

**Explanation**:

+   decide\_to\_generate is a conditional function that decides the next step based on the document scores.
+   If at least one document is relevant, generate the answer directly; otherwise, rewrite the query and perform a web search.

#### 3.5 **Run the Workflow**

Run the CRAG workflow, enter a query, and get the generated result:

```
from pprint import pprint

# Run
inputs = {"question": "What are the types of agent memory?"}
for output in app.stream(inputs):
    for key, value in output.items():
        # Node
        pprint(f"Node '{key}':")
        # Optional: print full state at each node
        # pprint.pprint(value["keys"], indent=2, width=80, depth=None)
    pprint("\n---\n")

# Final generation
pprint(value["generation"])
```

**Sample output**:

![LangGraph RAG Pattern: Corrective RAG](https://www.shxcj.com/wp-content/uploads/2025/04/ae36d8f2-89d2-47ec-86c4-b8388c1a2c2d.png)

* * *

### 4\. **Key Characteristics of CRAG**

+   **Dynamic correction**: Dynamically correct irrelevant documents through document grading and supplementary retrieval (such as web search).
+   **Modular design**: LangGraph's graph structure makes each step (node) easy to modify or extend.
+   **State management**: GraphState ensures that information is passed seamlessly between nodes and keeps the workflow consistent.

* * *

### 5\. **Comparison with Traditional RAG**

<table class="has-fixed-layout"><tbody><tr><td>Feature</td><td>Traditional RAG</td><td>CRAG</td></tr><tr><td>Document retrieval</td><td>Use retrieved documents directly</td><td>Evaluate document relevance and supplement retrieval when necessary</td></tr><tr><td>Error handling</td><td>Depends on retrieval quality and is easily affected by irrelevant documents</td><td>Dynamically correct irrelevant or low-quality documents</td></tr><tr><td>External data sources</td><td>Usually does not involve external search</td><td>Supports web search to supplement information</td></tr><tr><td>Complexity</td><td>Simple, linear flow</td><td>Complex, with conditional branches and loops</td></tr></tbody></table>

### . **Notes and Optimization Suggestions**

+   **Performance overhead**: CRAG is more complex than traditional RAG. It involves multiple LLM calls and external APIs (such as Tavily), which increases latency. Personally, I feel this is necessary and acceptable.
+   **Accuracy of document grading**: The quality of the grading model (usually an LLM) directly affects CRAG results. It is recommended to use a high-performance model such as GPT-4o or better.
+   **Dependence on web search**: Tavily Search requires an API key, and the quality of search results may vary depending on how well the query is optimized.

RA/SD Derivative AI Training Camp. Publisher: Scarecrow. Please cite the source when reprinting: https://www.shxcj.com/archives/9570
