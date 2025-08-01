export interface Message {
  id: string;
  type: 'user' | 'system' | 'file';
  content: string;
  timestamp: Date;
  sender?: string;
  fileName?: string;
  fileSize?: number;
}

export interface User {
  id: string;
  alias: string;
  status: 'online' | 'away' | 'offline';
  avatar?: string;
}

export interface ChatState {
  messages: Message[];
  users: User[];
  currentUser: User;
  isConnected: boolean;
}