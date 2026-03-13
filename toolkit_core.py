import os
import hashlib
import sqlite3
import subprocess
import datetime

class ForensicsManager:
    """
    Core Logic for the 60% Implementation.
    Handles DB setup, SHA-256 Hashing, and Tool Wrappers.
    """
    def __init__(self, db_name="forensics_toolkit.db"):
        self.db_name = db_name
        self._initialize_db()

    def _initialize_db(self):
        """Creates the SQLite schema for Case and Evidence tracking."""
        with sqlite3.connect(self.db_name) as conn:
            cursor = conn.cursor()
            # Cases Table
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS cases (
                    case_id TEXT PRIMARY KEY,
                    case_name TEXT NOT NULL,
                    investigator TEXT,
                    created_at TIMESTAMP
                )
            ''')
            # Evidence Table with Integrity (Hash) column
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS evidence (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    case_id TEXT,
                    filename TEXT NOT NULL,
                    file_path TEXT NOT NULL,
                    file_hash TEXT NOT NULL,
                    file_size INTEGER,
                    added_at TIMESTAMP,
                    FOREIGN KEY (case_id) REFERENCES cases (case_id)
                )
            ''')
            conn.commit()

    def generate_sha256(self, file_path):
        """Generates a SHA-256 digital fingerprint for any evidence file."""
        sha256_hash = hashlib.sha256()
        try:
            with open(file_path, "rb") as f:
                # Read in chunks to handle massive (GBs) data volumes
                for byte_block in iter(lambda: f.read(4096), b""):
                    sha256_hash.update(byte_block)
            return sha256_hash.hexdigest()
        except FileNotFoundError:
            return "FILE_NOT_FOUND"

    def register_evidence(self, case_id, file_path):
        """Automated workflow: Hash the file, then log it to the database."""
        file_name = os.path.basename(file_path)
        file_size = os.path.getsize(file_path)
        file_hash = self.generate_sha256(file_path)
        
        with sqlite3.connect(self.db_name) as conn:
            cursor = conn.cursor()
            cursor.execute('''
                INSERT INTO evidence (case_id, filename, file_path, file_hash, file_size, added_at)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', (case_id, file_name, file_path, file_hash, file_size, datetime.datetime.now()))
            conn.commit()
        
        print(f"[+] Evidence Registered: {file_name}")
        print(f"[+] SHA-256 Integrity: {file_hash}")
        return file_hash

    def run_volatility_scan(self, dump_path, plugin="windows.pslist"):
        """
        Wrapper for Volatility 3. 
        Note: Requires volatility3 to be installed in the environment.
        """
        print(f"[*] Running Volatility plugin: {plugin} on {dump_path}...")
        try:
            # Example command: python3 vol.py -f mem.dump windows.pslist
            # Using subprocess to run the external tool
            result = subprocess.run(
                ["vol", "-f", dump_path, plugin], 
                capture_output=True, 
                text=True, 
                check=True
            )
            return result.stdout
        except subprocess.CalledProcessError as e:
            return f"Error executing Volatility: {e}"
        except FileNotFoundError:
            return "Volatility tool not found in PATH."

    def run_tsk_file_list(self, image_path):
        """
        Wrapper for The Sleuth Kit 'fls' command to list files in a disk image.
        """
        print(f"[*] Listing files in disk image: {image_path}")
        try:
            result = subprocess.run(
                ["fls", "-r", image_path], 
                capture_output=True, 
                text=True, 
                check=True
            )
            return result.stdout
        except Exception as e:
            return f"TSK Error: {e}"

# Example usage for the demo:
if __name__ == "__main__":
    toolkit = ForensicsManager()
    
    # 1. Create a dummy case
    # toolkit.register_case("CASE-001", "Ransomware Analysis", "Wilson Tom")
    
    # 2. Add evidence (This would normally be an uploaded file)
    # toolkit.register_evidence("CASE-001", "/path/to/suspect_drive.img")
    
    print("Forensics Manager initialized. Ready for module execution.")