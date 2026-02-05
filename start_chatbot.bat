@echo off
cd services\ia-service\chatbot_pinkviosion
echo Starting Chatbot Service on port 8000...
uvicorn main:app --reload --port 8000
