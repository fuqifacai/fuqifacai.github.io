## AI Teaches Me RAG Development 4: How to Handle Table Data in PDF Files

+   Research shows that the Camelot library can effectively handle table data in PDF files and is suitable for RAG development.
+   After extracting a table, convert each row of data into a string with column names, which makes retrieval easier for a RAG system.
+   You may need to install Ghostscript separately, depending on the complexity of the PDF.

![AI Teaches Me RAG Development 4: How to Handle Table Data in PDF Files](https://www.shxcj.com/wp-content/uploads/2025/03/7be35001-f5d3-4615-9eb6-ca2e2cdd14ac.png)

## 1 Steps for extracting tables

First, make sure the Camelot and pandas libraries are installed. You can install them with the following command:

`pip install camelot-py pandas`

## 2 Complete code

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
import camelot
import pandas as pd
import io
import os
import torch

from langchain.docstore.document import Document

# Export table data from a PDF file as one row of data at a time.
# This converts each row into a format such as "Name: Alice, Age: 30", which is suitable for a RAG system.
def extract_data_from_pdf(pdf_path):
    """
     Export table data from a PDF file as one row of data at a time.
    Parameters:
        pdf_path: Path to the PDF file
    Returns:
        A list of dictionaries of extracted text content
    """
    tables = camelot.read_pdf(pdf_path)
    if len(tables) > 0:
        first_table = tables[0]
        df = first_table.dataframe
        documents = []
        for index, row in df.iterrows():
            row_str = ', '.join([f"{col}: {value}" for col, value in zip(df.columns, row)])
            documents = documents + [row_str]
    return documents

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
    pdf_file1 = Path('testdata') / 'RAG-TestImage-3.pdf'
    
    # Process images in the PDF
    results = process_pdf_images_for_rag(pdf_file1)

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

    print("处理表格数据...")  # Processing table data...
    #  After extraction, the documents list may be:
    # "姓名: Alice, 年龄: 30"  # Name: Alice, Age: 30
    # "姓名: Bob, 年龄: 25"  # Name: Bob, Age: 25
    pdf_file2 = Path('testdata') / 'RAG-TestTable-4.pdf'
    sheet_documents=extract_data_from_pdf(pdf_file2)
    sheet_doc=split_document(sheet_documents)

    print("合并Doc数据...")  # Merging Doc data...
    # Concatenate the two sets of documents
    allDocs=docs+sheet_doc
    # Create the vector store
    print("创建向量存储...")  # Creating the vector store...
    vector_store = create_vector_store(allDocs)
    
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

## 3 Code explanation

1.  **Read the PDF**:
    1.  camelot.read\_pdf(‘example.pdf’) uses the default ‘lattice’ method (suitable for tables with clear grid lines) to read the PDF and returns a TableList object containing all extracted tables.
    2.  If the PDF table has no grid lines, you can try camelot.read\_pdf(‘example.pdf’, flavor=’stream’).
    3.  “Name: Alice, Age: 30”
    4.  “Name: Bob, Age: 25”
2.  **Check and extract**:
    1.  len(tables) checks how many tables were found; if it is 0, it indicates that there are no tables.
    2.  tables\[0\].dataframe converts the first table into a pandas DataFrame for later processing.
3.  **Prepare RAG data**:
    1.  Iterate over every row of the DataFrame and use iterrows() to get the row data.
    2.  Combine column names and values with zip(df.columns, row) to create strings such as “Name: Alice, Age: 30”.
    3.  All strings are stored in the documents list for further processing by the RAG system, such as creating embeddings or storing them in a vector database.

#### Considerations and optimizations

+   **Handling multiple tables**: If the PDF contains multiple tables, you can loop over tables and repeat the steps above for each table, producing multiple document lists.
+   **Complex tables**: For tables with merged cells or no grid lines, Camelot may need parameter adjustments (such as flavor=’stream’), or it can be combined with other tools such as Tabula-py.
+   **Output format**: Camelot supports exporting to CSV, JSON, and other formats (for example first\_table.to\_csv(‘table.csv’)), which makes flexible integration with a RAG system convenient.

#### Potential challenges and solutions

+   **Dependency issues**: Camelot may require Ghostscript. If installation fails, you can refer to [Camelot Py | Anaconda.org](https://anaconda.org/conda-forge/camelot-py) and install it with conda.
+   **Extraction accuracy**: For complex PDFs, extraction results may be imperfect. You can adjust the pages parameter (for example pages=’1-3′) or check the results manually.

![AI Teaches Me RAG Development 4: How to Handle Table Data in PDF Files](https://www.shxcj.com/wp-content/uploads/2025/03/2fd4169d-c5d7-40cb-ac32-38f257f7aa87.png)
