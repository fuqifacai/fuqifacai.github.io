## AI Teaches Me RAG Development 3: How to Parse Images in PDFs

The core of this work is being able to parse a PDF file, and then use OCR to obtain the text from the image content inside it, so that it can be recognized and parsed.

### The principle of parsing images in a PDF

In a RAG system, parsing images in a PDF usually involves the following steps:

1.  **Extract images**: Extract the embedded images from the PDF file.
2.  **Image processing**: Convert the extracted images into an analyzable format (such as JPEG/PNG).
3.  **Image content analysis**: Use OCR (optical character recognition) to extract text from the images, or use image recognition techniques to analyze the image content.
4.  **Integrate into RAG**: Feed the extracted content as context into the RAG retrieval and generation flow.

![AI Teaches Me RAG Development 3: How to Parse Images in PDFs](https://www.shxcj.com/wp-content/uploads/2025/03/32bd218c-5a73-40af-ba1c-c961e1b0260a.png)

## Complete usable code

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
from pathlib import Path
import fitz  # PyMuPDF, used for PDF processing
import pytesseract  # Used for OCR
from PIL import Image  # Image processing
import io
import os
import torch

from langchain.docstore.document import Document

def extract_images_from_pdf(pdf_path, output_dir="extracted_images"):
    """
    Extract images from a PDF and save them to the specified directory
    Parameters:
        pdf_path: Path to the PDF file
        output_dir: Directory where extracted images are saved
    Returns:
        A list of extracted image file paths
    """
    # Create the output directory
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    # Open the PDF file
    pdf_document = fitz.open(pdf_path)
    image_paths = []

    # Iterate over every page
    for page_num in range(len(pdf_document)):
        page = pdf_document[page_num]
        image_list = page.get_images(full=True)  # Get all images on the page

        # Iterate over every image on the page
        for img_index, img in enumerate(image_list):
            xref = img[0]  # The image's xref reference
            base_image = pdf_document.extract_image(xref)  # Extract the image data
            image_bytes = base_image["image"]  # The image's byte data
            image_ext = base_image["ext"]  # The image extension (such as jpeg, png)

            # Save the image
            image_filename = f"{output_dir}/image_page{page_num+1}_{img_index}.{image_ext}"
            with open(image_filename, "wb") as image_file:
                image_file.write(image_bytes)
            image_paths.append(image_filename)

    pdf_document.close()
    return image_paths

def extract_text_from_image(image_path):
    """
    Use OCR to extract text from an image
    Parameters:
        image_path: Path to the image file
    Returns:
        The extracted text content
    """
    # Open the image
    image = Image.open(image_path)
    # Use pytesseract for OCR
    text = pytesseract.image_to_string(image)
    return text

def process_pdf_images_for_rag(pdf_path):
    """
    Process images in a PDF and extract their content for RAG
    Parameters:
        pdf_path: Path to the PDF file
    Returns:
        A list of dictionaries containing the image content
    """
    # Extract the images
    image_paths = extract_images_from_pdf(pdf_path)
    image_contents = []

    # Run OCR on each image and extract the text
    for img_path in image_paths:
        text = extract_text_from_image(img_path)
        image_contents.append({
            "image_path": img_path,
            "text_content": text.strip()
        })

    return image_contents

# 1. Load and process documents
def load_documents(file_path):
    # Use PyPDFLoader to load the PDF document
    loader = PyPDFLoader(file_path)
    documents = loader.load()
    return documents

def split_document(documents):
    # Split the document into small chunks for retrieval; each chunk is about 500 characters, suitable for short documents; for long documents this can be adjusted to 1000
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    docs = text_splitter.split_documents(documents)
    return docs

# 2. Create the vector store
def create_vector_store(docs):
    # Use a Hugging Face embedding model to generate vectors; all-MiniLM-L6-v2 is a lightweight, efficient embedding model suitable for rapid development; in production you can consider a stronger model such as all-mpnet-base-v2.
    embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
    
    # Use FAISS to create the vector store
    
    vector_store = FAISS.from_documents(docs, embeddings)
    return vector_store

# 3. Initialize the language model
def initialize_llm():
    # Use a Hugging Face generative model (distilgpt2 is used here as an example). The demo uses distilgpt2 (lightweight, but generation quality is average); it is recommended to replace it with gpt-neo-1.3B or LLaMA (requires local deployment).
    # text_generation_pipeline = pipeline("text-generation", model="distilgpt2", max_length=200)
    # llm = HuggingFacePipeline(pipeline=text_generation_pipeline)
    myLLM = OllamaLLM(model="llama2")
    return myLLM

# 4. Create the RAG chain
def create_rag_chain(vector_store, llm):
# Custom prompt template; only a concise answer is required
    # Prompt (English): Based on the following context, answer the question directly in Chinese and do not add extra content.
    # Context: {context}
    # Question: {question}
    # Answer:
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

# 5. Main function
def main():
    pytesseract.pytesseract.tesseract_cmd = 'tesseract.exe'
    pdf_file = Path('testdata') / 'RAG-TestImage-3.pdf'
    
    # Process images in the PDF
    results = process_pdf_images_for_rag(pdf_file)
    
    # Print the results
    myStrings = []
    for result in results:
        print(f"Image: {result['image_path']}")
        print(f"Extracted Text: {result['text_content']}")
        myStrings.append(result['text_content'])
        print("-" * 50)

    # Load and split the documents
    print("加载和分割文档...")  # Loading and splitting documents...
    # Treat the string content as documents
    documents = [Document(page_content=s) for s in myStrings]
    # Split the documents (this is to keep the original logic and architecture)
    docs=split_document(documents)

    # Create the vector store
    print("创建向量存储...")  # Creating the vector store...
    vector_store = create_vector_store(docs)
    
    # Initialize the language model
    print("初始化语言模型...")  # Initializing the language model...
    llm = initialize_llm()
    
    # Create the RAG chain
    print("创建RAG链...")  # Creating the RAG chain...
    rag_chain = create_rag_chain(vector_store, llm)
    
    # Sample query
    #query = "What is the main topic of the document?"
    # Query: "Which company's product is PhotoTalk?"
    query = "字形绘梦是哪个公司的产品?"
    print(f"查询: {query}")  # Query:
    
    # Run the RAG query and get a precise answer
    #result = rag_chain({"query": query})
    result = rag_chain.invoke({"query": query})
    print(f"回答: {result['result'].strip()}")  # Answer:

if __name__ == "__main__":
    main()
```

#### Notes

+   **Tesseract configuration**: Windows users need to specify the tesseract.exe path; Linux/Mac users should make sure Tesseract is on PATH. On Windows, add C:\\Program Files\\Tesseract-OCR to the PATH environment variable.
+   Download the binary installer from here

download binary from [https://github.com/UB-Mannheim/tesseract/wiki](https://github.com/UB-Mannheim/tesseract/wiki). then add `pytesseract.pytesseract.tesseract_cmd = 'C:\Program Files (x86)\Tesseract-OCR\tesseract.exe'` to your script. Full information: https://github.com/UB-Mannheim/tesseract/wiki

+   **Language support**: OCR uses English by default. If you need other languages, you must install the language pack and specify it in image\_to\_string (for example lang=’chi\_sim’ means Simplified Chinese).
+   **Image quality**: Low-quality images can make OCR results inaccurate; you can preprocess the images (for example by enhancing contrast).

#### . Applications in RAG

+   **Retrieval stage**: Feed text\_content into a vector database (such as FAISS) and build an index. When using FAISS (Facebook AI Similarity Search) to store strings as embeddings, FAISS itself does not handle strings directly; it operates on numeric vectors (embeddings). Therefore you first need to convert the strings into vector representations (usually with a pretrained embedding model such as BERT, Word2Vec, or SentenceTransformers), and then store those vectors in the FAISS index
+   **Generation stage**: Provide the extracted text as context to the language model so it can generate an answer.

This DEMO can parse images. However, the quality of the strings read from the images is not very good.

![AI Teaches Me RAG Development 3: How to Parse Images in PDFs](https://www.shxcj.com/wp-content/uploads/2025/03/46f10ea8-9c94-4c85-bca2-bce5eb2050a1.png)
