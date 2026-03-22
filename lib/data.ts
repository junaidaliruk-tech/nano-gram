import { User, Post, Comment, Story, Highlight, Notification, Chat } from './types';

export const currentUser: User = {
  id: 'u1',
  username: 'junaid.ali',
  fullName: 'Junaid Ali',
  avatarUrl: 'https://picsum.photos/seed/junaid/150/150',
  isVerified: true,
};

export const users: User[] = [
  currentUser,
  { id: 'u2', username: 'nature_lover', fullName: 'Nature Photography', avatarUrl: 'https://picsum.photos/seed/nature/150/150', hasStory: true, isVerified: true, isOnline: true, mutualFriends: ['tech_guru', 'travel_diaries'] },
  { id: 'u3', username: 'tech_guru', fullName: 'Tech Guru', avatarUrl: 'https://picsum.photos/seed/tech/150/150', hasStory: true, isCloseFriend: true, isOnline: true, isTyping: true },
  { id: 'u4', username: 'travel_diaries', fullName: 'Travel Diaries', avatarUrl: 'https://picsum.photos/seed/travel/150/150', hasStory: true, mutualFriends: ['nature_lover'] },
  { id: 'u5', username: 'foodie_adventures', fullName: 'Foodie Adventures', avatarUrl: 'https://picsum.photos/seed/food/150/150', hasStory: false, isOnline: true },
  { id: 'u6', username: 'fitness_freak', fullName: 'Fitness Freak', avatarUrl: 'https://picsum.photos/seed/fitness/150/150', hasStory: true },
  { id: 'u7', username: 'art_gallery', fullName: 'Art Gallery', avatarUrl: 'https://picsum.photos/seed/art/150/150', hasStory: true },
  { id: 'u8', username: 'music_vibes', fullName: 'Music Vibes', avatarUrl: 'https://picsum.photos/seed/music/150/150', hasStory: false },
  { id: 'u9', username: 'daily_quotes', fullName: 'Daily Quotes', avatarUrl: 'https://picsum.photos/seed/quotes/150/150', hasStory: true },
];

export const highlights: Highlight[] = [
  { id: 'h1', title: 'Travel ✈️', cover: 'https://picsum.photos/seed/h1/150/150' },
  { id: 'h2', title: 'Food 🍔', cover: 'https://picsum.photos/seed/h2/150/150' },
  { id: 'h3', title: 'Setup 💻', cover: 'https://picsum.photos/seed/h3/150/150' },
  { id: 'h4', title: 'Fitness 💪', cover: 'https://picsum.photos/seed/h4/150/150' },
];

export const stories: Story[] = users.filter(u => u.hasStory).map((u, i) => ({
  id: `s${i}`,
  user: u,
  isCloseFriend: u.isCloseFriend,
  viewed: false,
  items: [
    { id: `si${i}1`, url: `https://picsum.photos/seed/story${i}1/800/1600`, type: 'image', duration: 5000, viewCount: u.id === 'u1' ? 245 : undefined },
    { id: `si${i}2`, url: `https://picsum.photos/seed/story${i}2/800/1600`, type: 'image', duration: 5000, viewCount: u.id === 'u1' ? 210 : undefined },
  ]
}));

export const posts: Post[] = [
  {
    id: 'p1',
    user: users[1],
    images: ['https://picsum.photos/seed/post1a/800/1000', 'https://picsum.photos/seed/post1b/800/1000', 'https://picsum.photos/seed/post1c/800/1000'],
    caption: 'Lost in the beauty of nature. Swipe to see more! 🌲✨ #nature #photography #wanderlust',
    translatedText: 'Perdido en la belleza de la naturaleza. ¡Desliza para ver más! 🌲✨',
    location: 'Yosemite National Park',
    likes: 1245,
    comments: [
      { id: 'c1', user: users[2], text: 'Stunning view!', likes: 12, createdAt: '2h', isLiked: false },
      { id: 'c2', user: users[3], text: 'Where is this?', likes: 5, createdAt: '3h', isLiked: true, replies: [
        { id: 'r1', user: users[1], text: '@tech_guru Yosemite!', likes: 2, createdAt: '1h' }
      ] },
    ],
    createdAt: '2 HOURS AGO',
    isSaved: true,
  },
  {
    id: 'p4',
    user: users[0],
    images: ['https://picsum.photos/seed/post4/800/1000', 'https://picsum.photos/seed/post4b/800/1000'],
    caption: 'Just another day at the office. ☕️ #work #coffee #grind',
    likes: 567,
    comments: [],
    createdAt: '2 DAYS AGO',
    isPinned: true,
  },
  {
    id: 'p2',
    user: users[2],
    images: ['https://picsum.photos/seed/post2/800/1000'],
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    caption: 'My new setup is finally complete! 💻🚀 #workspace #tech #developer',
    likes: 892,
    comments: [
      { id: 'c3', user: users[0], text: 'Looks amazing! What monitor is that?', likes: 3, createdAt: '5h' },
    ],
    createdAt: '5 HOURS AGO',
  },
  {
    id: 'p3',
    user: users[3],
    images: ['https://picsum.photos/seed/post3/800/1000'],
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    caption: 'Exploring the hidden gems of the city. 🏙️🚶‍♂️ #travel #cityscape #adventure',
    location: 'Tokyo, Japan',
    likes: 3421,
    comments: [
      { id: 'c4', user: users[4], text: 'I need to visit this place!', likes: 20, createdAt: '1d' },
    ],
    createdAt: '1 DAY AGO',
  },
  {
    id: 'p5',
    user: users[4],
    images: ['https://picsum.photos/seed/post5/800/1000'],
    caption: 'Delicious brunch this morning! 🥞🍓 #foodie #brunch #weekend',
    likes: 1024,
    comments: [],
    createdAt: '3 DAYS AGO',
  },
  {
    id: 'p6',
    user: users[5],
    images: ['https://picsum.photos/seed/post6/800/1000'],
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    caption: 'Morning run completed. Feeling energized! 🏃‍♂️💨 #fitness #running #health',
    likes: 210,
    comments: [],
    createdAt: '4 DAYS AGO',
  },
  {
    id: 'p7',
    user: users[6],
    images: ['https://picsum.photos/seed/post7/800/1000'],
    caption: 'New art piece I just finished. Let me know what you think! 🎨✨ #art #painting #creative',
    likes: 450,
    comments: [],
    createdAt: '1 WEEK AGO',
  },
  {
    id: 'p8',
    user: users[7],
    images: ['https://picsum.photos/seed/post8/800/1000'],
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    caption: 'Vibing to some new tunes. 🎧🎶 #music #vibes #chill',
    likes: 320,
    comments: [],
    createdAt: '1 WEEK AGO',
  },
  {
    id: 'p9',
    user: users[8],
    images: ['https://picsum.photos/seed/post9/800/1000'],
    caption: '“The only way to do great work is to love what you do.” – Steve Jobs 💡 #quotes #inspiration #motivation',
    likes: 890,
    comments: [],
    createdAt: '2 WEEKS AGO',
  },
  {
    id: 'p10',
    user: users[1],
    images: ['https://picsum.photos/seed/post10/800/1000'],
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    caption: 'Epic moments from the latest adventure! 🎬✨ #cinematic #epic #journey',
    likes: 5432,
    comments: [
      { id: 'c5', user: users[2], text: 'This is incredible!', likes: 45, createdAt: '2h' }
    ],
    createdAt: '3 WEEKS AGO',
  },
  {
    id: 'p11',
    user: users[3],
    images: ['https://picsum.photos/seed/post11/800/1000'],
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
    caption: 'Taking the beast off-road! 🚙💨 #offroad #subaru #adventure',
    likes: 2100,
    comments: [],
    createdAt: '1 MONTH AGO',
  },
  {
    id: 'p12',
    user: users[5],
    images: ['https://picsum.photos/seed/post12/800/1000'],
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    caption: 'Sci-fi vibes today. 🤖🌌 #scifi #vfx #future',
    likes: 880,
    comments: [],
    createdAt: '1 MONTH AGO',
  }
];

export const notifications: Notification[] = [
  { id: 'n1', user: users[1], type: 'like', postImage: 'https://picsum.photos/seed/post4/800/1000', time: '2h', isUnread: true },
  { id: 'n2', user: users[2], type: 'comment', text: 'Looks amazing! What monitor is that?', postImage: 'https://picsum.photos/seed/post4/800/1000', time: '5h', isUnread: true },
  { id: 'n3', user: users[3], type: 'follow', time: '1d', isUnread: false },
  { id: 'n4', user: users[4], type: 'mention', text: 'mentioned you in a comment: @junaid.ali check this out!', postImage: 'https://picsum.photos/seed/post3/800/1000', time: '2d', isUnread: false },
];

export const chats: Chat[] = [
  {
    id: 'ch1',
    user: users[1],
    unread: 2,
    messages: [
      { id: 'm1', senderId: 'u1', text: 'Hey, are we still on for tomorrow?', time: '10:00 AM', isRead: true },
      { id: 'm2', senderId: 'u2', text: 'Yes! Let\'s meet at the cafe.', time: '10:05 AM' },
      { id: 'm3', senderId: 'u2', text: 'Can\'t wait! ☕️', time: '10:06 AM' },
    ]
  },
  {
    id: 'ch2',
    user: users[2],
    unread: 0,
    messages: [
      { id: 'm4', senderId: 'u3', text: 'Did you see the new framework release?', time: 'Yesterday', isRead: true },
      { id: 'm5', senderId: 'u1', text: 'Yeah, looks super promising. I might try it out this weekend.', time: 'Yesterday', isLiked: true, isRead: true },
    ]
  },
  {
    id: 'ch3',
    user: users[3],
    unread: 0,
    messages: [
      { id: 'm6', senderId: 'u4', text: 'Sent an attachment.', time: 'Monday', isRead: true },
    ]
  }
];

export const getUserByUsername = (username: string) => {
  return users.find(u => u.username === username);
};
