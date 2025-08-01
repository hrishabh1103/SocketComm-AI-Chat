#!/usr/bin/env python3
"""
Script to start the SocketComm Flask backend server
"""

import subprocess
import sys
import os

def install_requirements():
    """Install required Python packages"""
    print("Installing required packages...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✓ Packages installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"✗ Failed to install packages: {e}")
        return False
    return True

def create_upload_directory():
    """Create the uploaded_files directory if it doesn't exist"""
    upload_dir = "uploaded_files"
    if not os.path.exists(upload_dir):
        os.makedirs(upload_dir)
        print(f"✓ Created {upload_dir} directory")
    else:
        print(f"✓ {upload_dir} directory already exists")

def start_server():
    """Start the Flask-SocketIO server"""
    print("Starting SocketComm backend server...")
    try:
        subprocess.run([sys.executable, "socketcomm_backend.py"])
    except KeyboardInterrupt:
        print("\n✓ Server stopped")
    except Exception as e:
        print(f"✗ Error starting server: {e}")

if __name__ == "__main__":
    print("=== SocketComm Backend Setup ===")
    
    if install_requirements():
        create_upload_directory()
        start_server()
    else:
        print("Setup failed. Please install requirements manually and try again.")