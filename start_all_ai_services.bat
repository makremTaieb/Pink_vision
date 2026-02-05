@echo off
echo ========================================
echo Starting All AI Services
echo ========================================
echo.
echo Starting Chatbot Service (Port 8000)...
start "Chatbot Service" cmd /k "cd services\ia-service\chatbot_pinkviosion && uvicorn main:app --reload --port 8000"
timeout /t 3 /nobreak >nul
echo.
echo Starting Mammographic AI Service (Port 8001)...
start "Mammographic AI Service" cmd /k "cd services\ia-service\mammographic-app && uvicorn app.main:app --reload --port 8001"
echo.
echo Starting Predictive UI (Port 8501)...
start "Predictive UI" cmd /k "cd services\ia-service\mammographic-app && streamlit run streamlit_app.py"
echo.
echo ========================================
echo All AI Services Started!
echo ========================================
echo.
echo Chatbot Service: http://localhost:8000
echo Mammographic AI: http://localhost:8001
echo Predictive UI : http://localhost:8501
echo.
pause
