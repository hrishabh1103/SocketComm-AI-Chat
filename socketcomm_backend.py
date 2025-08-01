# socketcomm_backend.py
# Flask-SocketIO backend to connect your React (Bolt) frontend to your Python-based TCP socket server.

from flask import Flask, request, jsonify
from flask_socketio import SocketIO, emit
import eventlet
import os

app = Flask(__name__)
app.config['SECRET_KEY'] = 'socketcomm_secret'
socketio = SocketIO(app, cors_allowed_origins="*")

UPLOAD_DIR = 'uploaded_files'
os.makedirs(UPLOAD_DIR, exist_ok=True)

connected_users = set()

@app.route('/')
def index():
    return "SocketComm backend running"

@socketio.on('connect')
def on_connect():
    print("[+] New client connected")
    emit('chat message', "[Server] Welcome to SocketComm!")

@socketio.on('disconnect')
def on_disconnect():
    print("[-] Client disconnected")

@socketio.on('chat message')
def handle_message(data):
    print(f"[Chat] {data}")
    emit('chat message', data, broadcast=True)

@socketio.on('file upload')
def handle_file(data):
    filename = data['filename']
    content = data['content']
    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, 'wb') as f:
        f.write(bytearray(content))

    print(f"[File] Received file: {filename}")
    emit('chat message', f"[File] {filename} uploaded.", broadcast=True)

if __name__ == '__main__':
    print("[✓] Flask backend running on http://localhost:5000")
    socketio.run(app, host='0.0.0.0', port=5050)