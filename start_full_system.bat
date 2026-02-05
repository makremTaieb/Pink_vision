@echo off
setlocal enabledelayedexpansion

echo ============================================================
echo      PINK VISION - SYSTEME DE SANTE INTELLIGENT
echo ============================================================
echo.
echo [1/5] Demarrage du Backend Chatbot (Port 8000)...
start "Chatbot Backend" cmd /k "cd services\ia-service\chatbot_pinkviosion && python -m uvicorn main:app --reload --port 8000"

timeout /t 5 /nobreak >nul
echo [2/5] Demarrage du Frontend Chatbot (Port 3000)...
start "Chatbot Frontend" cmd /k "cd services\ia-service\chatbot_pinkviosion\frontend-react && npm run dev"

timeout /t 5 /nobreak >nul
echo [3/5] Demarrage de l'API Mammographique (Port 8001)...
start "Mammographic API" cmd /k "cd services\ia-service\mammographic-app && python -m uvicorn app.main:app --reload --port 8001"

timeout /t 5 /nobreak >nul
echo [4/5] Demarrage de l'Application Predictive (Streamlit Port 8501)...
start "Predictive App" cmd /k "cd services\ia-service\mammographic-app && python -m streamlit run streamlit_app.py"

timeout /t 5 /nobreak >nul
echo [5/5] Demarrage du Frontend E-Health Principal (Port 5173)...
start "Main Frontend" cmd /k "cd frontend\react-app && npm run dev"

echo.
echo ============================================================
echo    TOUT LES SERVICES SONT EN COURS DE DEMARRAGE
echo ============================================================
echo.
echo  - Frontend Principal    : http://localhost:5173
echo  - Chatbot Assistant     : http://localhost:3000
echo  - App Predictive (ML)   : http://localhost:8501
echo  - Chatbot API           : http://localhost:8000
echo  - Mammographie API      : http://localhost:8001
echo.
echo Appuyez sur une touche pour quitter cette fenetre de controle.
pause >nul
