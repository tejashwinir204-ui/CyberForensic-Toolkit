@echo off
echo ========================================
echo Starting CS Forensics Toolkit...
echo ========================================

echo [*] Starting Flask Server (Backend)...
start "Forensics Backend" python server.py

echo [*] Starting React App (Frontend)...
echo    (This will open in your browser automatically)
npm start
