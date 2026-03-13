# CyberForensic-Toolkit
Module 1 Assignment

A comprehensive digital forensics dashboard designed to streamline case management, evidence integrity verification, and the execution of industry-standard forensic tools. This toolkit provides a modern web interface (React) powered by a robust Python backend (Flask) to handle evidence processing and tool orchestration.

## 🚀 Features

-   **Case Management**: Create and track digital investigation cases with investigator details and timestamps.
-   **Evidence Integrity**: Automated SHA-256 hashing of all registered evidence files to ensure chain of custody.
-   **Tool Integration**:
    -   **Volatility 3 Wrapper**: Interface for memory forensics (e.g., `windows.pslist`).
    -   **The Sleuth Kit (TSK) Wrapper**: Interface for disk image analysis (e.g., `fls`).
-   **Modern Dashboard**: A responsive, dark-mode capability UI built with React and Tailwind CSS.
-   **Real-time Feedback**: Interactive notifications and status updates for long-running forensic tasks.
-   **Secure Storage**: SQLite database integration for persistent logging of cases and evidence metadata.

## 🛠️ Technology Stack

-   **Frontend**: React.js, Tailwind CSS, Lucide React (Icons)
-   **Backend**: Python, Flask, SQLite
-   **Forensics Engine**: Custom wrappers for Volatility 3 and The Sleuth Kit
-   **Database**: SQLite (`forensics_toolkit.db`)

## 📋 Prerequisites

Before running the toolkit, ensure you have the following installed:

1.  **Node.js & npm** (for the frontend)
2.  **Python 3.8+** (for the backend)
3.  **Forensic Tools** (Optional, but required for full functionality):
    -   [Volatility 3](https://github.com/volatilityfoundation/volatility3) (ensure it's in your system PATH or configured in `toolkit_core.py`)
    -   [The Sleuth Kit](https://github.com/sleuthkit/sleuthkit) (specifically `fls`)

## ⚙️ Installation

### 1. specific Backend Setup

Navigate to the root directory where `server.py` is located.

```bash
# Install Python dependencies
pip install flask flask-cors
```

### 2. Frontend Setup

Navigate to the project directory (containing `package.json`).

```bash
# Install Node.js dependencies
npm install
```

## 🖥️ Usage Guide

### Step 1: Start the Backend Server

The backend handles the database and actual forensic operations.

```bash
# From the root directory
python server.py
```
*The server will start at `http://127.0.0.1:5000`*

### Step 2: Start the Frontend Dashboard

Open a new terminal and start the React application.

```bash
# From the root directory
npm start
```
*The application will open in your browser at `http://localhost:3000`*

### Step 3: Operation

1.  **Dashboard**: View active cases and evidence statistics.
2.  **Modules**: Navigate to **Disk Forensics** or **Memory Analysis** tabs.
3.  **Analysis**:
    -   Select an evidence file (e.g., `disk_dump_01.raw`) from the dropdown.
    -   Click **Start Analysis**.
    -   The system will send the file path to the backend, generate a SHA-256 hash, log it to the database, and return the result.

## 🔌 API Endpoints

The Flask backend exposes the following endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/test` | Health check to verify backend connectivity. |
| `POST` | `/api/register-evidence` | Registers a file, calculates hash, and updates DB. Body: `{ "caseId": "...", "filePath": "..." }` |

## 📂 Project Structure

```
CS Forensics Toolkit/
├── server.py              # Flask server entry point
├── toolkit_core.py        # Core logic (hashing, DB, tool wrappers)
├── forensics_toolkit.db   # SQLite database (auto-created)
├── package.json           # Frontend dependencies
├── public/                # Static assets
└── src/
    ├── App.js             # Main React component & UI logic
    ├── index.js           # React entry point
    └── index.css          # Global styles (Tailwind)
```

## 🛡️ License

This project is intended for educational and authorized forensic use only.
