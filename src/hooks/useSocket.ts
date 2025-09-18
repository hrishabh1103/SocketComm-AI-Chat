import { useEffect, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { Message, User } from '../types';

export const useSocket = (serverUrl?: string) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [connectionAttempts, setConnectionAttempts] = useState(0);

  useEffect(() => {
    // Use the provided serverUrl or default to localhost
    const backendUrl = serverUrl || 'http://localhost:5050';
    
    const newSocket = io(backendUrl, {
      transports: ['polling', 'websocket'],
      timeout: 5000,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      setIsConnected(true);
      setConnectionAttempts(0);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server');
      setIsConnected(false);
    });

    newSocket.on('connect_error', (error) => {
      console.log('Connection error:', error);
      setConnectionAttempts(prev => prev + 1);
      setIsConnected(false);
    });

    newSocket.on('reconnect_attempt', (attemptNumber) => {
      console.log('Reconnection attempt:', attemptNumber);
      setConnectionAttempts(attemptNumber);
    });
    newSocket.on('chat message', (data: string) => {
      console.log('Received message:', data);
      
      // Parse different message types
      // ye bhi dekhle yahan saare same aa rhe hain 
      
      let messageType: 'user' | 'system' | 'file' = 'user';
      let sender = 'Unknown';
      let content = data;

      if (data.startsWith('[Server]')) {
        messageType = 'system';
        content = data.replace('[Server]', '').trim();
      } else if (data.startsWith('[File]')) {
        messageType = 'file';
        content = data.replace('[File]', '').trim();
        sender = 'System';
      } else {
        // Regular user message
        sender = 'User';
      }

      const newMessage: Message = {
        id: Date.now().toString() + Math.random(),
        type: messageType,
        content: content,
        timestamp: new Date(),
        sender: messageType === 'system' ? undefined : sender,
        fileName: messageType === 'file' ? content.replace(' uploaded.', '') : undefined
      };

      setMessages(prev => [...prev, newMessage]);
    });

    setSocket(newSocket);

    // Set up demo users
    setUsers([
      { id: '1', alias: 'You', status: 'online' },
      { id: '2', alias: 'Other Users', status: 'online' }
    ]);

    return () => {
      newSocket.close();
    };
  }, [serverUrl]);

  const sendMessage = useCallback((content: string) => {
    if (socket && socket.connected && content.trim()) {
      console.log('Sending message:', content);
      socket.emit('chat message', content);
    }
  }, [socket]);

  const sendFile = useCallback(async (file: File) => {
    if (socket && socket.connected) {
      try {
        console.log('Sending file:', file.name);
        
        // Convert file to ArrayBuffer
        const arrayBuffer = await file.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        
        // Send file data to server
        socket.emit('file upload', {
          filename: file.name,
          content: Array.from(uint8Array) // Convert to regular array for JSON serialization
        });

        // Add local file message for immediate feedback
        const fileMessage: Message = {
          id: Date.now().toString(),
          type: 'file',
          content: `Uploading ${file.name}...`,
          timestamp: new Date(),
          sender: 'You',
          fileName: file.name,
          fileSize: file.size
        };
        setMessages(prev => [...prev, fileMessage]);
        
      } catch (error) {
        console.error('Error sending file:', error);
        
        // Add error message
        const errorMessage: Message = {
          id: Date.now().toString(),
          type: 'system',
          content: `Failed to upload ${file.name}`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    }
  }, [socket]);

  return {
    socket,
    isConnected,
    messages,
    users,
    sendMessage,
    sendFile
  };
};
