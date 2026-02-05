@echo off
setlocal enabledelayedexpansion

echo ============================================================
echo      PINK VISION - SYSTEME DE SANTE INTELLIGENT
echo ============================================================
echo.
echo [1/6] Demarrage du Service d'Authentification (.NET Port 5000)...
start "Auth Service" cmd /k "cd services\auth-service\AuthService.API && dotnet run --urls http://localhost:5000"

timeout /t 5 /nobreak >nul
echo [2/6] Demarrage du Backend Chatbot (IA Port 8000)...
start "Chatbot Backend" cmd /k "cd services\ia-service\chatbot_pinkviosion && python -m uvicorn main:app --reload --port 8000"

timeout /t 5 /nobreak >nul
echo [3/6] Demarrage du Frontend Chatbot (Port 3000)...
start "Chatbot Frontend" cmd /k "cd services\ia-service\chatbot_pinkviosion\frontend-react && npm run dev"

timeout /t 5 /nobreak >nul
echo [4/6] Demarrage de l'API Mammographique (IA Port 8001)...
start "Mammographic API" cmd /k "cd services\ia-service\mammographic-app && python -m uvicorn app.main:app --reload --port 8001"

timeout /t 5 /nobreak >nul
echo [5/6] Demarrage de l'Application Predictive (Streamlit Port 8501)...
start "Predictive App" cmd /k "cd services\ia-service\mammographic-app && python -m streamlit run streamlit_app.py"

timeout /t 5 /nobreak >nul
echo [6/6] Demarrage du Frontend E-Health Principal (Port 5173)...
start "Main Frontend" cmd /k "cd frontend\react-app && npm run dev"

echo.
echo ============================================================
echo    TOUS LES SERVICES SONT EN COURS DE DEMARRAGE
echo ============================================================
echo.
echo  - Frontend Principal    : http://localhost:5173
echo  - Service Auth (.NET)   : http://localhost:5000
echo  - Chatbot Assistant     : http://localhost:3000
echo  - App Predictive (ML)   : http://localhost:8501
echo  - Chatbot API           : http://localhost:8000
echo  - Mammographie API      : http://localhost:8001
echo.
echo IMPORTANT: Assurez-vous que MongoDB est lance sur le port 27017.
echo.
echo Appuyez sur une touche pour quitter cette fenetre de controle.
pause >nul
