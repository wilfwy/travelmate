export interface User {
  id: string;
  name: string;
  age: number;
  nationality: string;
  travelStyle: 'Adventure' | 'Cultural' | 'Relax' | 'Party';
  destinations: string[];
  personality: string[];
  avatar?: string;
}

export interface Match extends User {
  compatibilityScore: number;
  sharedTraits: string[];
  nextDestination: string;
}

export const MOCK_MATCHES: Match[] = [
  {
    id: '1',
    name: 'Elena',
    age: 27,
    nationality: 'Spain',
    travelStyle: 'Adventure',
    destinations: ['Bali', 'Kyoto', 'Lisbon'],
    personality: ['Outgoing', 'Foodie', 'Hiker'],
    compatibilityScore: 98,
    sharedTraits: ['Adventure', 'Foodie', 'Kyoto'],
    nextDestination: 'Bali',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena'
  },
  {
    id: '2',
    name: 'Marcus',
    age: 31,
    nationality: 'Germany',
    travelStyle: 'Cultural',
    destinations: ['Zermatt', 'Kyoto', 'Rome'],
    personality: ['Quiet', 'History Buff', 'Photographer'],
    compatibilityScore: 94,
    sharedTraits: ['Cultural', 'Kyoto', 'Photographer'],
    nextDestination: 'Zermatt',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus'
  },
  {
    id: '3',
    name: 'Sarah',
    age: 25,
    nationality: 'Canada',
    travelStyle: 'Relax',
    destinations: ['Medellín', 'Bali', 'Lisbon'],
    personality: ['Yoga', 'Beach Lover', 'Early Bird'],
    compatibilityScore: 89,
    sharedTraits: ['Relax', 'Bali', 'Beach Lover'],
    nextDestination: 'Medellín',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  {
    id: '4',
    name: 'Lukas',
    age: 29,
    nationality: 'Sweden',
    travelStyle: 'Adventure',
    destinations: ['Cape Town', 'Zermatt', 'Lisbon'],
    personality: ['Surfer', 'Nature', 'Chill'],
    compatibilityScore: 85,
    sharedTraits: ['Adventure', 'Nature', 'Lisbon'],
    nextDestination: 'Cape Town',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lukas'
  }
];

export const MOCK_CONVERSATIONS = [
  {
    id: 'conv1',
    participant: MOCK_MATCHES[0],
    messages: [
      { id: 'm1', senderId: '1', text: 'Hey! I saw you are planning to go to Bali too?', timestamp: '2024-06-01T10:00:00Z' },
      { id: 'm2', senderId: 'me', text: 'Yes! Planning for next month. Have you been there before?', timestamp: '2024-06-01T10:05:00Z' },
      { id: 'm3', senderId: '1', text: 'Never, but I found some amazing hidden waterfalls we could explore.', timestamp: '2024-06-01T10:10:00Z' },
      { id: 'm4', senderId: 'me', text: 'That sounds incredible. Are they difficult to reach?', timestamp: '2024-06-01T10:12:00Z' },
      { id: 'm5', senderId: '1', text: 'A bit of hiking involved, but totally worth it for the view!', timestamp: '2024-06-01T10:15:00Z' },
      { id: 'm6', senderId: 'me', text: 'Perfect, I love hiking. What about the accommodation?', timestamp: '2024-06-01T10:18:00Z' },
      { id: 'm7', senderId: '1', text: 'I was thinking of a boutique villa in Ubud, very peaceful.', timestamp: '2024-06-01T10:20:00Z' }
    ]
  },
  {
    id: 'conv2',
    participant: MOCK_MATCHES[1],
    messages: [
      { id: 'm8', senderId: '2', text: 'Your Kyoto photos are stunning! Are you a pro?', timestamp: '2024-06-02T15:00:00Z' },
      { id: 'm9', senderId: 'me', text: 'Thanks! Just a hobbyist, but I love capturing local architecture.', timestamp: '2024-06-02T15:30:00Z' },
      { id: 'm10', senderId: '2', text: 'I am planning a trip there in November for the autumn leaves.', timestamp: '2024-06-02T15:35:00Z' },
      { id: 'm11', senderId: 'me', text: 'November is the best time! The maples are breathtaking.', timestamp: '2024-06-02T15:40:00Z' },
      { id: 'm12', senderId: '2', text: 'Would you like to join for a sunrise shoot at Fushimi Inari?', timestamp: '2024-06-02T15:45:00Z' },
      { id: 'm13', senderId: 'me', text: 'I would love to! It is much better before the crowds arrive.', timestamp: '2024-06-02T15:50:00Z' }
    ]
  },
  {
    id: 'conv3',
    participant: MOCK_MATCHES[2],
    messages: [
      { id: 'm14', senderId: '3', text: 'Hi! I see we both love yoga and Bali!', timestamp: '2024-06-03T09:00:00Z' },
      { id: 'm15', senderId: 'me', text: 'Namaste! Yes, I try to go to a retreat once a year.', timestamp: '2024-06-03T09:10:00Z' },
      { id: 'm16', senderId: '3', text: 'There is a great one in Canggu starting next week.', timestamp: '2024-06-03T09:15:00Z' },
      { id: 'm17', senderId: 'me', text: 'Oh, I might be able to make that. Which studio?', timestamp: '2024-06-03T09:20:00Z' },
      { id: 'm18', senderId: '3', text: 'The Practice. They have amazing teachers.', timestamp: '2024-06-03T09:25:00Z' }
    ]
  }
];

export const MOCK_EVENTS = [
  {
    id: 'e1',
    title: 'Kyoto Temple Tour',
    location: 'Kyoto, Japan',
    date: '2024-06-15',
    time: '09:00',
    type: 'Cultural',
    isShared: true,
    companions: [MOCK_MATCHES[1]]
  },
  {
    id: 'e2',
    title: 'Surf Session',
    location: 'Canggu, Bali',
    date: '2024-06-20',
    time: '07:00',
    type: 'Adventure',
    isShared: false,
    companions: []
  }
];
