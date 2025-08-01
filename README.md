# SocketComm AI - Real-time Chat Application

A modern, real-time chat application with voice commands and file sharing capabilities.

## Features

- **Real-time messaging** using WebSocket (Socket.IO)
- **Voice-to-text input** with Web Speech API
- **File upload and sharing** with drag-and-drop support
- **Smart command recognition** (e.g., `/send filename` via voice)
- **Responsive design** for mobile and desktop
- **Dark/Light mode** toggle
- **User presence indicators**
- **Auto-scrolling chat** with message history

## Architecture

### Frontend (React + TypeScript)
- Built with Vite and React 18
- Tailwind CSS for styling
- Socket.IO client for real-time communication
- Web Speech API for voice recognition
- Lucide React for icons

### Backend (Python Flask)
- Flask-SocketIO for WebSocket handling
- File upload support with binary data
- CORS enabled for cross-origin requests
- Real-time message broadcasting

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Python 3.7+
- pip (Python package manager)

### Backend Setup

1. **Install Python dependencies:**
   ```bash
   pip install flask flask-socketio eventlet
   ```

2. **Start the backend server:**
   ```bash
   python socketcomm_backend.py
   ```
   
   Or use the setup script:
   ```bash
   python start_backend.py
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173`

## Usage

### Basic Chat
- Type messages in the input field and press Enter or click Send
- Messages appear in real-time for all connected users

### Voice Commands
- Click the microphone button to start voice recognition
- Speak your message and it will appear in the input field
- Use voice commands like "/send filename.txt" for special actions

### File Sharing
- Click the paperclip icon to select files
- Drag and drop files directly onto the chat input
- Files are uploaded to the server and notifications are broadcast to all users

### Interface Features
- **Sidebar**: Shows user status and online users
- **Dark Mode**: Toggle between light and dark themes
- **Responsive**: Automatically adapts to mobile screens
- **Auto-scroll**: Chat automatically scrolls to new messages

## Project Structure

```
├── src/
│   ├── components/          # React components
│   │   ├── ChatInput.tsx    # Message input with voice and file upload
│   │   ├── ChatMessage.tsx  # Individual message display
│   │   └── Sidebar.tsx      # User list and settings
│   ├── hooks/               # Custom React hooks
│   │   ├── useSocket.ts     # Socket.IO connection management
│   │   └── useSpeechRecognition.ts # Voice recognition
│   ├── types/               # TypeScript type definitions
│   └── App.tsx              # Main application component
├── socketcomm_backend.py    # Flask-SocketIO backend server
├── requirements.txt         # Python dependencies
├── start_backend.py         # Backend setup script
└── uploaded_files/          # File upload directory
```

## API Events

### Client to Server
- `chat message`: Send a text message
- `file upload`: Upload a file with binary data

### Server to Client
- `chat message`: Receive messages and notifications
- `connect`: Connection established
- `disconnect`: Connection lost

## Development

### Running in Development Mode

1. Start the backend:
   ```bash
   python socketcomm_backend.py
   ```

2. In a new terminal, start the frontend:
   ```bash
   npm run dev
   ```

3. Open multiple browser tabs to test real-time functionality

### Building for Production

```bash
npm run build
```

## Browser Support

- **Voice Recognition**: Chrome, Edge, Safari (with user permission)
- **File Upload**: All modern browsers
- **WebSocket**: All modern browsers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with both frontend and backend running
5. Submit a pull request

## License

MIT License - see LICENSE file for details# SocketComm-AI-Chat
