import pandas as pd
import chromadb
from chromadb.utils import embedding_functions
import os

class VectorDB:
    def __init__(self, csv_path, db_path="./chroma_db"):
        self.csv_path = csv_path
        self.db_path = db_path
        self.client = chromadb.PersistentClient(path=self.db_path)
        # Using a local embedding function
        self.embedding_func = embedding_functions.SentenceTransformerEmbeddingFunction(model_name="all-MiniLM-L6-v2")
        self.collection_name = "breast_cancer_docs"
        
        # Initialize collection
        self.collection = self.client.get_or_create_collection(
            name=self.collection_name,
            embedding_function=self.embedding_func
        )
        
        if self.collection.count() == 0:
            self._load_data()

    def _load_data(self):
        print("Loading data into ChromaDB...")
        df = pd.read_csv(self.csv_path)
        
        # Combine question and response for context
        documents = []
        metadatas = []
        ids = []
        
        for i, row in df.iterrows():
            # We store the response as the main document and question as metadata or vice-versa
            # For RAG, it's often good to index the questions and return the answers
            doc_text = f"Question: {row['question']}\nRéponse: {row['reponse']}"
            documents.append(doc_text)
            metadatas.append({
                "question": str(row['question']),
                "reponse": str(row['reponse']),
                "label": str(row['label'])
            })
            ids.append(f"doc_{i}")
            
        # Add to collection in chunks if necessary, but 300 is small
        self.collection.add(
            documents=documents,
            metadatas=metadatas,
            ids=ids
        )
        print(f"Successfully loaded {len(documents)} documents.")

    def query(self, text, n_results=3):
        results = self.collection.query(
            query_texts=[text],
            n_results=n_results
        )
        return results
