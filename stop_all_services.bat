@echo off
echo ============================================================
echo     PINK VISION - ARRET DE TOUS LES SERVICES
echo ============================================================

echo [1/3] Arret des conteneurs Docker...
docker-compose -f docker-compose.simplified.yml down

echo [2/3] Arret des processus Python...
taskkill /f /im python.exe 2>nul
taskkill /f /im pythonw.exe 2>nul

echo [3/3] Arret des processus Node.js...
taskkill /f /im node.exe 2>nul

echo ============================================================
echo   TOUS LES SERVICES ONT ETE ARRETES
echo ============================================================
echo Appuyez sur une touche pour quitter...
pause > nul