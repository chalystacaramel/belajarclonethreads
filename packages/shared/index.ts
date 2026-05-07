// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Post types
export interface Post {
  id: string;
  content: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
  authorId: string;
  author: User;
  _count?: {
    likes: number;
    comments: number;
  };
}

// Comment types
export interface Comment {
  id: string;
  content: string;
  createdAt: Date;
  authorId: string;
  author: User;
  postId: string;
  parentId?: string;
  replies?: Comment[];
}

// Like types
export interface Like {
  id: string;
  userId: string;
  postId: string;
  createdAt: Date;
}

// Notification types
export interface Notification {
  id: string;
  type: string;
  message: string;
  read: boolean;
  createdAt: Date;
  userId: string;
}

// Auth types
export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}