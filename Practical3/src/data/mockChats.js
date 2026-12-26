export const INITIAL_CHATS = [
  {
    id: 'chat-1',
    name: 'Alex Thompson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    color: '#149E48',
    online: true,
    lastSeen: 'Online',
    lastTime: '12:27 PM',
    unreadCount: 1,
    isFavorite: true,
    messages: [
      {
        id: 'm1',
        text: 'Hey! How are you?',
        time: '2:15 PM',
        isMe: false,
      },
      {
        id: 'm2',
        text: "Hi Alex! I'm good, thanks! How about you?",
        time: '2:16 PM',
        isMe: true,
      },
      {
        id: 'm3',
        text: 'Great! Just finished work 🎉',
        time: '2:16 PM',
        isMe: false,
      },
      {
        id: 'm4',
        text: 'Nice! Wanna grab coffee later?',
        time: '2:17 PM',
        isMe: true,
      },
      {
        id: 'm5',
        text: 'Sounds perfect! Where?',
        time: '2:18 PM',
        isMe: false,
      },
    ],
    autoReplies: [
      'Sounds good! See you at 5 PM.',
      'Awesome, let me know when you reach!',
      'Sure thing 👍',
      'That works great for me!',
    ],
  },
  {
    id: 'chat-2',
    name: 'Jordan Lee',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    color: '#0EA5E9',
    online: true,
    lastSeen: 'Online',
    lastTime: '1:15 PM',
    unreadCount: 2,
    isFavorite: true,
    messages: [
      {
        id: 'm201',
        text: 'Hey, I pushed the updated React Native components.',
        time: '1:12 PM',
        isMe: true,
      },
      {
        id: 'm202',
        text: 'Looking forward to our project demo tomorrow!',
        time: '1:15 PM',
        isMe: false,
      },
    ],
    autoReplies: [
      'Got it! Pulling the latest changes now.',
      'Looks clean on my Expo Go screen!',
      'Let us review the UI before submission.',
    ],
  },
  {
    id: 'chat-3',
    name: 'Samantha Green',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    color: '#8B5CF6',
    online: false,
    lastSeen: 'Last seen 1h ago',
    lastTime: '2:42 PM',
    unreadCount: 3,
    isFavorite: true,
    messages: [
      {
        id: 'm301',
        text: 'Can we discuss the design feedback for Practical 3?',
        time: '2:42 PM',
        isMe: false,
      },
    ],
    autoReplies: [
      'I really like the green bubble styling!',
      'Yes, let us check spacing on smaller phones.',
      'Thanks for updating the layout so quickly!',
    ],
  },
  {
    id: 'chat-4',
    name: 'Michael Brown',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    color: '#F59E0B',
    online: true,
    lastSeen: 'Online',
    lastTime: '3:05 PM',
    unreadCount: 4,
    isFavorite: true,
    messages: [
      {
        id: 'm401',
        text: 'Will you be attending the workshop this Friday?',
        time: '3:05 PM',
        isMe: false,
      },
    ],
    autoReplies: [
      'Great, I will save a seat for you!',
      'It starts at 10:30 AM in Lab 2.',
      'Bring your laptop with Expo Go ready!',
    ],
  },
];

export const INITIAL_CALLS = [
  {
    id: 'call-1',
    name: 'Alex Thompson',
    avatar: INITIAL_CHATS[0].avatar,
    color: '#149E48',
    type: 'incoming',
    time: 'Today, 11:20 AM',
    missed: false,
  },
  {
    id: 'call-2',
    name: 'Jordan Lee',
    avatar: INITIAL_CHATS[1].avatar,
    color: '#0EA5E9',
    type: 'outgoing',
    time: 'Yesterday, 6:45 PM',
    missed: false,
  },
  {
    id: 'call-3',
    name: 'Samantha Green',
    avatar: INITIAL_CHATS[2].avatar,
    color: '#8B5CF6',
    type: 'incoming',
    time: 'Yesterday, 2:10 PM',
    missed: true,
  },
];

export function formatCurrentTime() {
  return new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}
