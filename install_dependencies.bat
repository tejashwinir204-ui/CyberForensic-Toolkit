@echo off
echo ========================================
echo Installing Dependencies...
echo ========================================

echo [*] Installing Python requirements...
pip install flask flask-cors

echo [*] Installing Node.js requirements...
call npm install

echo.
echo ========================================
echo Dependencies Installed!
echo You can now run "run_toolkit.bat"
echo ========================================
pause
