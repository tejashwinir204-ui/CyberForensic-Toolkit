#!/bin/bash

echo "========================================"
echo "   Forensics Toolkit - Auto Setup"
echo "========================================"

# 1. Install Python Dependencies
echo "[*] Installing required Python libraries..."
pip install flask flask-cors

if [ $? -eq 0 ]; then
    echo "[+] Dependencies installed successfully."
else
    echo "[-] Error installing dependencies. Please check your Python/Pip installation."
    exit 1
fi

# 2. Start the Server
echo "[*] Starting the Forensic Backend Server..."
echo "    (Press Ctrl+C to stop the server)"
echo "========================================"

# Check if python3 exists, if not use python
if command -v python3 &> /dev/null; then
    python3 server.py
else
    python server.py
fi
