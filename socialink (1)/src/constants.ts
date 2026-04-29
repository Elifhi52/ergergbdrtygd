import { Post, User, Notification } from './types';

export const CURRENT_USER: User = {
  id: 'current-user',
  name: 'H LW',
  username: '@samibabu187',
  avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=HLW&backgroundColor=7c3aed',
  bio: '',
  followers: 0,
  following: 0,
  postsCount: 0,
};

export const MOCK_POSTS: Post[] = [
  {
    id: 'post-1',
    userId: 'elifdakota',
    author: {
      name: 'Elifdakota',
      username: '@elifdakota',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elif',
    },
    content: 'Check out this amazing video I found!',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 12,
    commentsCount: 2,
    timestamp: 'almost 5 years ago',
  },
  {
    id: 'post-2',
    userId: 'socialink-team',
    author: {
      name: 'Socialink Team',
      username: '@socialink',
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=S&backgroundColor=7c3aed',
    },
    content: 'Welcome to the platform! We are excited to have you here. #socialink #launch',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000',
    likes: 42,
    commentsCount: 5,
    timestamp: 'about 2 hours ago',
    hashtags: ['socialink', 'launch']
  },
  {
    id: 'post-3',
    userId: 'nature-photo',
    author: {
      name: 'Nature Photography',
      username: '@nature',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nature',
    },
    content: 'Golden hour at its finest. There is something magical about the way light dances through the mountains.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
    likes: 128,
    commentsCount: 35,
    timestamp: 'about 17 hours ago',
    hashtags: ['photography', 'goldenhour', 'mountains']
  },
  {
    id: 'post-4',
    userId: 'tech-daily',
    author: {
      name: 'Tech Daily',
      username: '@techdaily',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tech',
    },
    content: 'Just finished building a new AI-powered recommendation engine. The results are incredible—3x improvement in user engagement. Sometimes the best features are the ones you never see.',
    likes: 85,
    commentsCount: 12,
    timestamp: 'about 21 hours ago',
    hashtags: ['tech', 'AI', 'engineering']
  },
  {
    id: 'post-5',
    userId: 'food-travel',
    author: {
      name: 'Food & Travel',
      username: '@foodie',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Food',
    },
    content: 'Street food in Tokyo! The flavors here are unmatched. Every corner has a hidden gem waiting to be discovered.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000',
    likes: 210,
    commentsCount: 48,
    timestamp: 'about 1 day ago',
    hashtags: ['food', 'tokyo', 'streetfood', 'travel', 'japan']
  },
  {
    id: 'post-6',
    userId: 'creative-studio',
    author: {
      name: 'Creative Studio',
      username: '@creative',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Creative',
    },
    content: 'Minimalism is not about having less, it is about making room for what matters most. New workspace setup complete.',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000',
    likes: 156,
    commentsCount: 22,
    timestamp: 'about 2 days ago',
    hashtags: ['design', 'minimalism', 'workspace']
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    type: 'follow',
    user: {
      name: 'Elifdakota',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elif',
    },
    timestamp: 'about 7 hours ago',
  }
];

export const TRENDING_TAGS = [
  '#design', '#minimalism', '#workspace', '#creative', '#nature', '#photography', '#goldenhour', '#mountains'
];
