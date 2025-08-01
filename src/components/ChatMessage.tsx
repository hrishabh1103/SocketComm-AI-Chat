import React from 'react';
import { FileText, Download, Clock } from 'lucide-react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
  isOwnMessage: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isOwnMessage }) => {
  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (message.type === 'system') {
    return (
      <div className="flex justify-center my-4">
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 px-6 py-3 rounded-2xl text-sm text-gray-700 dark:text-gray-300 flex items-center gap-3 shadow-lg backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50">
          <Clock size={14} />
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-6 group`}>
      <div className={`max-w-xs lg:max-w-md px-5 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] ${
        isOwnMessage 
          ? 'bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-blue-500/25 dark:shadow-blue-500/40' 
          : 'bg-white/90 dark:bg-gray-800/90 text-gray-900 dark:text-white backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 shadow-gray-500/10 dark:shadow-black/20'
      }`}>
        
        {!isOwnMessage && message.sender && (
          <div className="text-xs font-semibold mb-2 text-gray-600 dark:text-gray-400 uppercase tracking-wide">
            {message.sender}
          </div>
        )}

        {message.type === 'file' && (
          <div className="flex items-center gap-4 mb-3">
            <div className={`p-3 rounded-xl shadow-inner ${
              isOwnMessage ? 'bg-white/20 backdrop-blur-sm' : 'bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600'
            }`}>
              <FileText size={22} className={isOwnMessage ? 'text-white drop-shadow-sm' : 'text-gray-600 dark:text-gray-300'} />
            </div>
            <div className="flex-1 min-w-0">
              <div className={`font-semibold truncate ${
                isOwnMessage ? 'text-white' : 'text-gray-900 dark:text-white'
              }`}>
                {message.fileName}
              </div>
              {message.fileSize && (
                <div className={`text-xs font-medium ${
                  isOwnMessage ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {formatFileSize(message.fileSize)}
                </div>
              )}
            </div>
            <button className={`p-2 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-lg ${
              isOwnMessage 
                ? 'hover:bg-white/20 text-white backdrop-blur-sm' 
                : 'hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'
            }`}>
              <Download size={18} />
            </button>
          </div>
        )}

        <div className={`${message.type === 'file' ? 'text-sm' : 'text-base'} leading-relaxed`}>
          {message.content}
        </div>

        <div className={`text-xs mt-3 ${
          isOwnMessage ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'
        } flex items-center gap-2 font-medium`}>
          <Clock size={12} />
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
};