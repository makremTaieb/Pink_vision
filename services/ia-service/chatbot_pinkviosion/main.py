from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from database import VectorDB
import os
import json

app = FastAPI(title="PinkVision Chatbot API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database Initialization
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CSV_PATH = os.path.join(BASE_DIR, "BreastCancer_Chatbot_FR_300.csv")
db = VectorDB(CSV_PATH)

class QueryRequest(BaseModel):
    message: str

class QueryResponse(BaseModel):
    answer: str
    sources: list

@app.get("/")
async def root():
    return {"message": "PinkVision Chatbot API is running"}

@app.post("/chat", response_model=QueryResponse)
async def chat(request: QueryRequest):
    try:
        # 1. Retrieve relevant context from ChromaDB
        results = db.query(request.message, n_results=3)
        
        if not results['documents'] or len(results['documents'][0]) == 0:
            return QueryResponse(answer="Désolé, je ne trouve pas d'information à ce sujet.", sources=[])
        
        # 2. Extract context
        contexts = results['documents'][0]
        sources = contexts
        
        # 3. Formulate a response (In a full RAG, this is where you'd call an LLM)
        # For this demonstration, we use the best match's response
        # but we could easily wrap it in a "prompt template"
        best_match_metadata = results['metadatas'][0][0]
        answer = best_match_metadata['reponse']
        
        # Optionally: Add a prefix to show it's built from RAG
        # answer = f"[RAG Response] {answer}"
        
        return QueryResponse(answer=answer, sources=sources)
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
