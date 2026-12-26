## AI Teaches Me RAG Development 12: Handling Multi-User Sessions

## 1 Overview

In RAG (retrieval-augmented generation), handling multi-user sessions requires ensuring that each user's query history and context stay independent, so that each user can receive a personalized response. The following is a simple way to achieve this:

+   **User identification**: Assign each user a unique ID, such as a username or a session token.
+   **Session management**: Use LangChain's memory features (such as ConversationBufferMemory) to maintain a separate conversation history for each user.
+   **Request handling**: Receive user requests through a web framework (such as Flask), retrieve the corresponding conversation chain based on the user ID, generate a response, and update the history.

For example, you can receive POST requests through a Flask server that include a user ID and query content, then return a personalized answer.

![AI Teaches Me RAG Development 12: Handling Multi-User Sessions](https://www.shxcj.com/wp-content/uploads/2025/03/a5b43d5ad5419423b71ad04fb1fe7c4-910x1024.jpg)

## 2 Implementation Steps

1.  **Set up the environment**:
    1.  Install the necessary libraries, such as LangChain, Flask, and OpenAI.
    2.  Prepare a vector store (such as FAISS) to store documents for retrieval.
2.  **Create a session manager**:
    1.  Define a class (such as UserSessionManager) to manage user-specific conversation chains, with each chain containing independent memory.
    2.  When a new user makes a request for the first time, create new memory and a new chain for that user.
3.  **Handle user requests**:
    1.  The user sends a request through the API, including the user ID and the query.
    2.  Retrieve the corresponding chain based on the user ID, and call LangChain's ConversationalRetrievalChain to generate a response.
    3.  Return the response and update the user's conversation history.

An unexpected detail is that this approach applies not only to real-time chat, but can also be extended to persistent storage (such as a database) so that user history is retained after the application restarts.

## 3 Complete Code Illustration

The prompt templates in the sample below are written in Chinese because the demo asks the model to answer in Chinese. English meaning: "Based on the following context, answer the question directly in Chinese, without adding extra content. Context: {context} Question: {question} Answer:"

```
from langchain.chains import ConversationalRetrievalChain
from langchain.memory import ConversationBufferMemory
from flask import Flask, request, jsonify
from langchain_ollama import OllamaLLM
from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_ollama import OllamaLLM
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.document_loaders import DirectoryLoader
from langchain_community.llms import HuggingFacePipeline
from langchain.chains import RetrievalQA
from transformers import pipeline
from langchain.prompts import PromptTemplate
from pathlib import Path
import torch
from langchain.chains import ConversationalRetrievalChain
from langchain.memory import ConversationSummaryMemory
import time
from datetime import datetime, timedelta

# To support multiple users, a manager class is needed to track each user's conversation chain. Each chain should contain independent memory
# and inactive chains should be cleaned up periodically
class UserSessionManager:
    def __init__(self, llm, vector_store, inactivity_timeout=300):  # 5-minute inactivity timeout
        self.user_chains = {}  # Store active user chains
        self.user_last_active = {}  # Track last active time
        self.llm = llm
        self.vector_store = vector_store
        self.inactivity_timeout = inactivity_timeout

    def cleanup_inactive(self):
        """Clean up chains for inactive users"""
        current_time = datetime.now()
        inactive_users = [
            user_id for user_id, last_active in self.user_last_active.items()
            if (current_time - last_active).total_seconds() > self.inactivity_timeout
        ]
        for user_id in inactive_users:
            del self.user_chains[user_id]
            del self.user_last_active[user_id]
            print(f"Removed inactive user {user_id}")

    # 5. Look up the chain for the corresponding ID from the locally maintained list; create a new one if it does not exist
    def get_chain(self, user_id):
        if user_id not in self.user_chains:
            # Use summary memory to reduce memory usage
            memory = ConversationSummaryMemory(llm=self.llm, max_token_limit=1000)
            # Custom prompt template that only asks for a concise answer
            # English: Based on the following context, answer the question directly in Chinese, without adding extra content.
            prompt_template = """根据以下上下文，直接用中文回答问题，不要添加多余内容。
            上下文: {context}
            问题: {question}
            回答: """
            PROMPT = PromptTemplate(template=prompt_template, input_variables=["context", "question"])

            chain = ConversationalRetrievalChain.from_llm(
                llm=self.llm,
                retriever=self.vector_store.as_retriever(),
                memory=memory,
                chain_type_kwargs={"prompt": PROMPT}  # Use the custom prompt
            )
            self.user_chains[user_id] = chain
        # Record this user's last active time
        self.user_last_active[user_id] = datetime.now()
        return self.user_chains[user_id]

# Our custom basic wrapper class for handling core RAG behavior
class FRAG:
    # 1. Load and process documents
    def load_documents(self,file_path):
        # Use PyPDFLoader to load PDF documents
        loader = PyPDFLoader(file_path)
        documents = loader.load()
        return documents

    def split_document(self,documents):
        # Split documents into small chunks for easier retrieval. Each chunk is about 500 characters, suitable for short documents; for long documents this can be adjusted to 1000
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
        docs = text_splitter.split_documents(documents)
        return docs

    # 1. Load all file types under this directory
    def load_documents_from_dir(self,directory_path):
        loader = DirectoryLoader(directory_path,glob="**/*", show_progress=True)

    # If the directory contains multiple file types (such as .txt and .pdf), the default UnstructuredFileLoader can usually handle them, but for specific types you may want to use a dedicated loader to optimize performance

    # The glob parameter supports wildcards:

    # **/*.txt: matches .txt files in all subdirectories.
    # **/*: matches all files (including subdirectories).
    # Multiple patterns can be passed as a list, for example glob=["**/*.txt", "**/*.pdf"], but note that all files still use the same loader.

        documents = loader.load()
        return documents

    def add_docs_to_vector_store(self,docs):
        self.vector_store.add_documents(docs)
        

    # 2. Create the vector store
    def create_vector_store(self,docs):
        # Use a HuggingFace embedding model to generate vectors. all-MiniLM-L6-v2 is a lightweight and efficient embedding model suitable for rapid development; for production, consider a stronger model such as all-mpnet-base-v2.
        embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
        
        # Create the vector store with FAISS
        vector_store = FAISS.from_documents(docs, embeddings)
        
        return vector_store

    # 3. Initialize the language model
    def initialize_llm(self):
        # Use a Hugging Face generation model (distilgpt2 is used here as an example). The demo uses distilgpt2 (lightweight, but generation quality is average); it is recommended to replace it with gpt-neo-1.3B or LLaMA (requires local deployment).
        # text_generation_pipeline = pipeline("text-generation", model="distilgpt2", max_length=200)
        # llm = HuggingFacePipeline(pipeline=text_generation_pipeline)
        myLLM = OllamaLLM(model="llama2")
        #myLLM = OllamaLLM(model="qwen2")
        return myLLM

    # 4. Create the RAG chain
    def create_rag_chain(self,vector_store, llm):
    # Custom prompt template that only asks for a concise answer
        # English: Based on the following context, answer the question directly in Chinese, without adding extra content.
        prompt_template = """根据以下上下文，直接用中文回答问题，不要添加多余内容。
    上下文: {context}
    问题: {question}
    回答: """
        
        PROMPT = PromptTemplate(template=prompt_template, input_variables=["context", "question"])
        
        # Create the RetrievalQA chain
        qa_chain = RetrievalQA.from_chain_type(
            llm=llm,
            chain_type="stuff",
            retriever=vector_store.as_retriever(search_kwargs={"k": 3}),
            return_source_documents=False,  # Do not return source documents
            chain_type_kwargs={"prompt": PROMPT}  # Use the custom prompt
        )
        return qa_chain
    

app = Flask(__name__)

# Loading documents and creating the vector store are exposed outside for more flexibility.
# Create the global session manager object
myBasicRag=FRAG()
dir_path = Path('testdata')
docs1=myBasicRag.load_documents_from_dir(dir_path)
docs2=myBasicRag.split_document(docs1)

session_manager = UserSessionManager(myBasicRag.initialize_llm(), myBasicRag.create_vector_store(docs2))

# HTTP POST endpoint exposed for external calls
@app.route("/query", methods=["POST"])
def handle_query():
    data = request.get_json()
    user_id = data["user_id"]
    query = data["query"]

    chain = session_manager.get_chain(user_id)
    response = chain({"question": query})

    return jsonify({"answer": response["answer"]})

if __name__ == "__main__":
    app.run()
```

## 4 Technical Details and Extensions

+   **Separation of retrieval and generation**: By default, ConversationalRetrievalChain retrieves documents based on the current question, then generates a response by combining that with the conversation history. Retrieval depends only on the current question, while generation takes history into account. This can make retrieval for follow-up questions (such as "What is the population of Paris?") less context-aware. If you need to improve this, you can customize the retriever to include a summary of the history in the query.
+   **Concurrency**: When multiple users make requests at the same time, they theoretically will not interfere with each other because each user has an independent chain. However, if the LLM or vector store has concurrency limits, you need to consider asynchronous processing or rate limiting.
+   **Persistence**: In the current implementation, in-memory memory is lost after the application restarts. To support persistence, you can use LangChain's MongoDBChatMessageHistory and similar options to store conversation history in a database.

1.  Best practices

+   **Performance optimization**: For a large number of users, creating many chains can consume a lot of memory. You can consider loading memory on demand, or using a more efficient memory implementation (such as summary memory).
+   **Security considerations**: Ensure user ID verification to prevent malicious users from tampering with other people's sessions.
+   **Scalability**: If users have different permissions, you can configure independent vector stores for different user groups.

#### Conclusion

With LangChain's ConversationalRetrievalChain and a custom UserSessionManager, multi-user sessions in RAG can be handled effectively. Each user has an independent conversation history, which ensures context isolation. Combined with a web framework such as Flask, you can build a practical multi-user RAG application. In the future, persistent storage and customized retrieval can be considered to improve performance.
