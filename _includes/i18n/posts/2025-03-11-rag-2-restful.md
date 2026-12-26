## AI Teaches Me RAG Development 2: Building a RESTful API


This lesson is more advanced.

We encapsulate the previous RAG content into a service, and we want the outside world to call it as an API.

So we need to embed a web server, which Python can get done quickly.

![AI Teaches Me RAG Development 2: Building a RESTful API](https://www.shxcj.com/wp-content/uploads/2025/03/14bb1b8d-26fc-40f9-9058-0655408ad26c.png)

## 1 The full code is as follows

```
#from langchain.document_loaders import PyPDFLoader
from langchain_community.document_loaders import PyPDFLoader

from langchain.text_splitter import RecursiveCharacterTextSplitter

#from langchain_community.llms import Ollama
from langchain_ollama import OllamaLLM
#from langchain.embeddings import HuggingFaceBgeEmbeddings
from langchain_huggingface import HuggingFaceEmbeddings
#from langchain.vectorstores import FAISS
from langchain_community.vectorstores import FAISS

#from langchain.llms import HuggingFacePipeline
from langchain_community.llms import HuggingFacePipeline

from langchain.chains import RetrievalQA
from transformers import pipeline
from langchain.prompts import PromptTemplate

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from transformers import pipeline
import os

# Initialize the FastAPI application
app = FastAPI(title="RAG API", description="A simple RAG API for retrieving answers from documents")

# Define the request body model
class QueryRequest(BaseModel):
    query: str

# Global variables that store the RAG chain (to avoid repeated initialization)
rag_chain = None
vector_store = None

# 1. Load and process documents
def load_and_split_documents(file_path):
    if not os.path.exists(file_path):
        raise ValueError(f"文件 {file_path} 不存在")  # File {file_path} does not exist
    loader = PyPDFLoader(file_path)
    documents = loader.load()
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    docs = text_splitter.split_documents(documents)
    return docs

# 2. Create the vector store
def create_vector_store(docs):
    embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")
    vector_store = FAISS.from_documents(docs, embeddings)
    return vector_store

# 3. Initialize the language model
def initialize_llm():
    myLLM = OllamaLLM(model="llama2")
    return myLLM

# 4. Create the RAG chain
def create_rag_chain(vector_store, llm):
    # Prompt (English): Based on the following context, answer the question directly in Chinese and do not add extra content.
    # Context: {context}
    # Question: {question}
    # Answer:
    prompt_template = """根据以下上下文，直接用中文回答问题，不要添加多余内容。

上下文: {context}

问题: {question}

回答: """
    PROMPT = PromptTemplate(template=prompt_template, input_variables=["context", "question"])
    qa_chain = RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",
        retriever=vector_store.as_retriever(search_kwargs={"k": 3}),
        return_source_documents=False,
        chain_type_kwargs={"prompt": PROMPT}
    )
    return qa_chain

# 5. Initialize the service
def initialize_service(file_path="example.pdf"):
    global rag_chain, vector_store
    print("加载和分割文档...")  # Loading and splitting documents...
    docs = load_and_split_documents(file_path)
    print("创建向量存储...")  # Creating the vector store...
    vector_store = create_vector_store(docs)
    print("初始化语言模型...")  # Initializing the language model...
    llm = initialize_llm()
    print("创建RAG链...")  # Creating the RAG chain...
    rag_chain = create_rag_chain(vector_store, llm)
    print("服务初始化完成")  # Service initialization complete

# 6. API endpoint: query interface
@app.post("/query", response_model=dict)
async def query_document(request: QueryRequest):
    if rag_chain is None:
        raise HTTPException(status_code=503, detail="服务尚未初始化，请等待或联系管理员")  # Service is not initialized yet; please wait or contact the administrator
    try:
        result = rag_chain({"query": request.query})
        return {"answer": result["result"].strip()}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"查询失败: {str(e)}")  # Query failed:

# 7. Initialize on startup
@app.lifespan("startup")
async def startup_event():
    initialize_service("D:\\RAG-TestImage-3.pdf")  # Replace with your PDF path

# Run the service
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=9897)
```

How to use it: after starting this program.

Use curl

The query below means "What is the main topic of the document?"

```
curl -X POST "http://localhost:8000/query" -H "Content-Type: application/json" -d '{"query": "文档的主要主题是什么？"}'
```

Response

{“answer”: “xxxxxxx “}

## 2 Deployment and third-party calls

1.  **Local testing**
    1.  Run uvicorn app:app –host 0.0.0.0 –port 8000 to access it locally.
    2.  Third parties can call it through a LAN IP (for example http://192.168.x.x:8000/query).
    

## 3 Sample call (from a third-party perspective)

+   **Python client**:

The query below means "What is the main topic of the document?" The sample output answer means "artificial intelligence."

```
import requests
url = "http://localhost:8000/query"
data = {"query": "文档的主要主题是什么？"}  # What is the main topic of the document?
response = requests.post(url, json=data)
print(response.json())  # Output: {"answer": "人工智能"}  # artificial intelligence
```

+   **Security recommendations**:
    +   Add API key verification:
