@echo off
echo ============================================================
echo     PINK VISION - SERVICES AI ET FRONTEND
echo ============================================================

echo [1/3] Demarrage du Backend Chatbot (IA Port 8000)...
start cmd /k "cd services/ia-service/chatbot_pinkviosion && python main.py"

echo [2/3] Demarrage de l'API Mammographique (IA Port 8001)...
start cmd /k "cd services/ia-service/mammographic-app && streamlit run streamlit_app.py"

echo [3/3] Demarrage du Frontend E-Health Principal (Port 5173)...
start cmd /k "cd frontend/react-app && npm run dev"

echo [4/4] Demarrage du Frontend Chatbot (Port 3000)...
start cmd /k "cd services/ia-service/chatbot_pinkviosion/frontend-react && npm run dev"

echo ============================================================
echo   SERVICES AI ET FRONTEND EN COURS DE DEMARRAGE
echo ============================================================
echo - Frontend Principal    : http://localhost:5173
echo - Chatbot Assistant     : http://localhost:3000
echo - App Predictive (ML)   : http://localhost:8501
echo - Chatbot API           : http://localhost:8000
echo - Mammographie API      : http://localhost:8001
echo ============================================================
echo Appuyez sur une touche pour quitter cette fenetre...
pause > nul