export interface User {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
  isVerified?: boolean;
  hasStory?: boolean;
  isCloseFriend?: boolean;
  isOnline?: boolean;
  isTyping?: boolean;
  mutualFriends?: string[];
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  likes: number;
  createdAt: string;
  isLiked?: boolean;
  replies?: Comment[];
}

export interface Post {
  id: string;
  user: User;
  images: string[];
  videoUrl?: string;
  caption: string;
  likes: number;
  comments: Comment[];
  createdAt: string;
  isLiked?: boolean;
  isSaved?: boolean;
  location?: string;
  isPinned?: boolean;
  translatedText?: string;
}

export interface StoryItem {
  id: string;
  url: string;
  type: 'image' | 'video';
  duration: number;
  viewCount?: number;
}

export interface Story {
  id: string;
  user: User;
  items: StoryItem[];
  isCloseFriend?: boolean;
  viewed?: boolean;
}

export interface Highlight {
  id: string;
  title: string;
  cover: string;
}

export interface Notification {
  id: string;
  user: User;
  type: 'like' | 'comment' | 'follow' | 'mention';
  postImage?: string;
  text?: string;
  time: string;
  isUnread?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  time: string;
  isLiked?: boolean;
  isRead?: boolean;
}

export interface Chat {
  id: string;
  user: User;
  messages: Message[];
  unread?: number;
}
