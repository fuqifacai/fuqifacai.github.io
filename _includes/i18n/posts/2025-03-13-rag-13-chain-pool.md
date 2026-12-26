## AI Teaches Me RAG Development 13: Using a Chain Pool to Improve Multi-User Session Performance

To strengthen the chain caching mechanism for multi-user sessions in RAG and reduce memory consumption, you can consider using a chain pool, similar to a memory pool or a database connection pool. The following are the key implementation steps:

+   **Shared components**: The vector store and the language model (LLM) are already shared, which reduces duplicated resources.
+   **Optimized memory**: Use summary memory (ConversationSummaryMemory) instead of the full history to reduce each user's memory footprint.
+   **Limit memory**: Set a maximum token limit (`max_token_limit`) on memory to control the amount of data.
+   **Manage inactive users**: Periodically unload chains for inactive users, store the history in a database, and load it only when needed.

An unexpected detail is that this approach not only reduces memory usage, but can also support restoring user sessions after the application restarts.

![AI Teaches Me RAG Development 13: Using a Chain Pool to Improve Multi-User Session Performance](https://www.shxcj.com/wp-content/uploads/2025/03/089b7e2ec563707a90924ee8219729e-910x1024.jpg)

Complete code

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

In the code above, we encapsulated two classes.

1.  UserSessionManage is responsible for managing multi-user state
2.  FRAG is responsible for managing the basic RAG behavior and operation calls
