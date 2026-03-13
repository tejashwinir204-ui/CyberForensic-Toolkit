from flask import Flask, jsonify, request
from flask_cors import CORS
import os
from toolkit_core import ForensicsManager

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Initialize the forensics toolkit
toolkit = ForensicsManager()

@app.route('/api/test', methods=['GET'])
def test_connection():
    return jsonify({"status": "success", "message": "Backend is reachable!"})

@app.route('/api/register-evidence', methods=['POST'])
def register_evidence():
    try:
        data = request.json
        case_id = data.get('caseId')
        file_path = data.get('filePath')

        if not case_id or not file_path:
            return jsonify({"error": "Missing caseId or filePath"}), 400

        # In a real app, we'd validate the path effectively.
        # For this local demo, we trust the local path provided by the "investigator".
        if not os.path.exists(file_path):
             return jsonify({"error": "File not found on server"}), 404

        file_hash = toolkit.register_evidence(case_id, file_path)
        
        return jsonify({
            "status": "success",
            "hash": file_hash,
            "filename": os.path.basename(file_path),
            "message": "Evidence successfully hashed and logged."
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Starting Flask Forensic Server on port 5000...")
    app.run(debug=True, port=5000)
