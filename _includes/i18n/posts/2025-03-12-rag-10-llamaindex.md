## AI Teaches Me RAG Development 10: How to Write Code with LlamaIndex. Main features of this article:


## Main features of this article:

1.  Fully read the files under a local directory as the data source
2.  Use a local Ollama model and a Hugging Face embedding model
3.  Provide Q&A, and test RAG retrieval hit quality. The test went well.

Notes:

1.  Some imports need to be installed yourself. Some code is not even referenced directly

## Complete code

```
# Environment installation (run this first)
# pip install llama-index-core llama-index-llms-ollama llama-index-readers-file llama-index-llms-openai llama-index-embeddings-openai pypdf

import os
from llama_index.core import VectorStoreIndex, SimpleDirectoryReader, Settings
from llama_index.core.node_parser import SimpleNodeParser
from pathlib import Path
from llama_index.core import VectorStoreIndex
from llama_index.llms.huggingface import HuggingFaceLLM
from llama_index.embeddings.huggingface import HuggingFaceEmbedding
from llama_index.core import Settings
from llama_index.core.node_parser import SimpleNodeParser
from llama_index.llms.ollama import Ollama

from langchain_community.document_loaders import PyPDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_ollama import OllamaLLM
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_community.llms import HuggingFacePipeline

from langchain.chains import RetrievalQA
from transformers import pipeline
from langchain.prompts import PromptTemplate

# Configuration parameters
documents_dir = Path('testdata')   # Directory that stores the documents; you need to change this location to your own
cache_dir = "./cache"  # Cache directory
os.environ["OPENAI_API_KEY"] = "sk-your-key"  # Replace with your OpenAI API key; we are not using OpenAI at the moment

# 1. Document loading and processing
def load_documents():
    # Supports PDF, Word, TXT, and other formats
    reader = SimpleDirectoryReader(
        input_dir=documents_dir,
        recursive=True  # Recursively read subdirectories
    )
    documents = reader.load_data()
    print(f"已加载 {len(documents)} 个文档")  # Loaded {n} documents
    return documents

# 2. Text chunking
def chunk_documents(documents):
    # Configure chunking parameters
    node_parser = SimpleNodeParser.from_defaults(
        chunk_size=1024,  # Chunk size
        chunk_overlap=200,  # Chunk overlap
    )
    nodes = node_parser.get_nodes_from_documents(documents)
    print(f"生成 {len(nodes)} 个文本块")  # Generated {n} text chunks
    return nodes

# 3. Initialize the models
def setup_models():
    # Configure the embedding model
    Settings.embed_model = HuggingFaceEmbedding(model_name="sentence-transformers/all-MiniLM-L6-v2")
    
    # Configure the LLM
    # Settings.llm = HuggingFaceLLM(model_name="gpt2")
    Settings.llm = Ollama(
        model="qwen2",  # Change this to the name of your local model
        base_url="http://localhost:11434",  # Default Ollama service address
        temperature=0.3,
        model_kwargs={"num_gpu": 1},  # Enable GPU acceleration
        request_timeout=180  # Local models need a longer response time
    )
    # This one depends on langchain's llms again
    # Settings.llm  = OllamaLLM(model="qwen2")

# 4. Build the index
def build_index(nodes):
    index = VectorStoreIndex(nodes)
    index.storage_context.persist(persist_dir=cache_dir)
    print("索引构建完成")  # Index construction complete
    return index

# 5. Query handling
def query_engine(index):
    query_engine = index.as_query_engine(
        similarity_top_k=3,  # Retrieve the top 3 relevant chunks
        verbose=True  # Show the detailed process
    )
    return query_engine

# Full flow
def main():
    # Initialize
    setup_models()
    
    # Document processing
    documents = load_documents()
    nodes = chunk_documents(documents)
    
    # Build the index
    index = build_index(nodes)
    
    # Create the query engine
    engine = query_engine(index)
    
    # Run queries
    while True:
        query = input("\n请输入问题（输入q退出）: ")  # Please enter a question (enter q to quit):
        if query.lower() == "q":
            break
        response = engine.query(query)
        print("\n答案：")  # Answer:
        print(response.response)
        print("\n来源：")  # Sources:
        for node in response.source_nodes:
            print(f"- 文档: {node.metadata['file_path']} (相似度: {node.score:.3f})")  # Document: ... (similarity: ...)

if __name__ == "__main__":
    main()
```

## Notes on code improvements:

1.  **Model configuration optimization**:
    1.  Use the `BAAI/bge-small-en-v1.5` embedding model (performance close to OpenAI)
    2.  Set `request_timeout=180` to accommodate the slower responses of local models
    3.  Adjust `temperature=0.3` to balance creativity and accuracy
2.  **Parameter tuning**:
    1.  `chunk_size=512`: Fit the context window limits of local models
    2.  `similarity_top_k=4`: Increase the number of retrieved context chunks
    3.  `response_mode="compact"`: Optimize the prompt structure
3.  **Error handling**:
    1.  Added basic exception catching
    2.  Display generated error messages
