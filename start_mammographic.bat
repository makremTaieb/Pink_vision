@echo off
cd services\ia-service\mammographic-app
echo Starting Mammographic AI Service on port 8001...
uvicorn app.main:app --reload --port 8001
