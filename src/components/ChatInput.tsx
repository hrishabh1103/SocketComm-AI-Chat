import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, MicOff, Command } from 'lucide-react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onSendFile: (file: File) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, onSendFile, disabled }) => {
  const [message, setMessage] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setMessage(transcript);
      resetTranscript();
    }
  }, [transcript, resetTranscript]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [message]);

  const handleSend = () => {
    if (message.trim() && !disabled) {
      // Check for voice commands
      if (message.startsWith('/send ')) {
        const fileName = message.substring(6).trim();
        onSendMessage(`🎤 Voice command: Send file "${fileName}"`);
      } else {
        onSendMessage(message);
      }
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onSendFile(file);
      e.target.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      onSendFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const toggleVoiceRecognition = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="p-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50 shadow-2xl shadow-black/5 dark:shadow-black/20">
      <div
        className={`relative bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-3xl border-2 transition-all duration-300 shadow-lg hover:shadow-xl ${
          isDragging 
            ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 shadow-blue-500/25' 
            : 'border-gray-200/50 dark:border-gray-700/50'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        
        {isDragging && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 backdrop-blur-sm rounded-3xl z-10">
            <div className="text-blue-600 dark:text-blue-400 font-semibold text-lg animate-pulse">
              Drop file to upload
            </div>
          </div>
        )}

        <div className="flex items-end gap-3 p-3">
          
          {/* File Upload */}
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={disabled}
            className="p-2.5 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-gray-600 dark:hover:to-gray-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-95"
            title="Upload file"
          >
            <Paperclip size={20} className="text-gray-700 dark:text-gray-300" />
          </button>

          {/* Voice Recognition */}
          {browserSupportsSpeechRecognition && (
            <button
              onClick={toggleVoiceRecognition}
              disabled={disabled}
              className={`p-2.5 rounded-2xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-95 ${
                isListening 
                  ? 'bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white animate-pulse shadow-red-500/25' 
                  : 'bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 hover:from-gray-300 hover:to-gray-400 dark:hover:from-gray-600 dark:hover:to-gray-500 text-gray-700 dark:text-gray-300'
              }`}
              title={isListening ? "Stop recording" : "Start voice input"}
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
          )}

          {/* Text Input */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={isListening ? "Listening..." : "Type a message or use voice commands like '/send filename'..."}
              disabled={disabled}
              className="w-full bg-transparent resize-none outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 disabled:cursor-not-allowed min-h-[28px] max-h-[120px] text-base leading-relaxed"
              rows={1}
            />
            
            {message.startsWith('/') && (
              <div className="absolute -top-10 left-0 flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 px-3 py-2 rounded-xl shadow-lg backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50">
                <Command size={14} />
                Voice command detected
              </div>
            )}
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={!message.trim() || disabled}
            className="p-2.5 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 text-white transition-all duration-200 disabled:cursor-not-allowed transform hover:scale-110 active:scale-95 disabled:hover:scale-100 shadow-lg hover:shadow-xl shadow-blue-500/25 disabled:shadow-none"
            title="Send message"
          >
            <Send size={20} />
          </button>
        </div>

        {/* Voice Recognition Indicator */}
        {isListening && (
          <div className="px-3 pb-3">
            <div className="flex items-center gap-3 text-red-500 text-sm font-medium bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-xl">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-lg"></div>
              Recording... Speak now or say commands like "send filename"
            </div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        className="hidden"
        accept="*/*"
      />
    </div>
  );
};