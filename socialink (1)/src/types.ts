export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio?: string;
  followers: number;
  following: number;
  postsCount: number;
}

export interface Post {
  id: string;
  userId: string;
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  content: string;
  image?: string;
  video?: string;
  likes: number;
  commentsCount: number;
  timestamp: string;
  hashtags?: string[];
}

export interface Notification {
  id: string;
  type: 'follow' | 'like' | 'comment';
  user: {
    name: string;
    avatar: string;
  };
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  participants: User[];
  messages: Message[];
}
