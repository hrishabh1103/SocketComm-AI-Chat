import React from 'react';
import { Users, Settings, Moon, Sun, Wifi, WifiOff } from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  users: User[];
  currentUser: User;
  isConnected: boolean;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isCollapsed: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  users,
  currentUser,
  isConnected,
  darkMode,
  onToggleDarkMode,
}) => {
  const getStatusColor = (status: User['status']) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="h-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl shadow-black/10 dark:shadow-black/30 border-r border-gray-200/50 dark:border-gray-700/50 flex flex-col overflow-hidden">
      
      {/* Header */}
      <div className="p-5 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg transform hover:rotate-12 transition-transform duration-300">
            SC
          </div>
          <div className="flex-1">
            <h1 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              SocketComm AI
            </h1>
            <div className="flex items-center gap-2">
              {isConnected ? (
                <Wifi size={14} className="text-green-500" />
              ) : (
                <WifiOff size={14} className="text-red-500" />
              )}
              <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Section */}
      <div className="p-4 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 shadow-inner">
            <Settings size={16} className="text-gray-600 dark:text-gray-400" />
          </div>
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Settings</span>
        </div>
        
        {/* Theme Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="w-full p-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-700 dark:hover:to-gray-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              {darkMode ? (
                <Sun size={20} className="text-yellow-500 drop-shadow-lg" />
              ) : (
                <Moon size={20} className="text-indigo-600 drop-shadow-lg" />
              )}
            </div>
            <span className="font-medium text-gray-700 dark:text-gray-300">
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </span>
          </div>
          <div className={`w-12 h-6 rounded-full transition-all duration-300 ${
            darkMode ? 'bg-blue-500' : 'bg-gray-300'
          }`}>
            <div className={`w-5 h-5 bg-white rounded-full shadow-lg transform transition-transform duration-300 mt-0.5 ${
              darkMode ? 'translate-x-6' : 'translate-x-0.5'
            }`}></div>
          </div>
        </button>
      </div>

      {/* Current User */}
      <div className="p-4 border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="flex items-center gap-4 p-3 rounded-xl bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 shadow-inner">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-sm font-bold shadow-lg transform hover:rotate-6 transition-transform duration-300">
              {currentUser.alias.charAt(0).toUpperCase()}
            </div>
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-gray-900 shadow-lg ${getStatusColor(currentUser.status)}`}></div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 dark:text-white">{currentUser.alias}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 capitalize font-medium">{currentUser.status}</p>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/50 dark:to-purple-900/50 shadow-inner">
            <Users size={16} className="text-blue-600 dark:text-blue-400" />
          </div>
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Online Users ({users.length})
          </span>
        </div>
        
        {users.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center">
              <Users size={24} className="text-gray-500 dark:text-gray-400" />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {isConnected ? 'No other users online' : 'Waiting for connection...'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {users.map(user => (
              <div key={user.id} className="flex items-center gap-4 p-3 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-white/80 dark:hover:bg-gray-800/80 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 backdrop-blur-sm">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white text-sm font-bold shadow-lg transform hover:rotate-6 transition-transform duration-300">
                    {user.alias.charAt(0).toUpperCase()}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-gray-900 shadow-lg ${getStatusColor(user.status)}`}></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{user.alias}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 capitalize font-medium">{user.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            SocketComm AI v1.0
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Real-time chat with voice & files
          </p>
        </div>
      </div>
    </div>
  );
};