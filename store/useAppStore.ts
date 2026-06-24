import { create } from 'zustand';
import { User, Match, MOCK_MATCHES, MOCK_CONVERSATIONS, MOCK_EVENTS } from '@/lib/mock-data';
import type {
  AuthUser,
  TravelerProfile,
  DnaResult,
  VerificationState,
  TrustCircle,
  TrustContactExtended,
  MatchFilters,
  FlightBuddy,
  NearbyTraveler,
  VerificationLevelType,
} from '@/types';

// --- User Store ---
interface UserState {
  user: User | null;
  plan: 'Free' | 'Premium';
  isVerified: boolean;
  setUser: (user: User) => void;
  setPlan: (plan: 'Free' | 'Premium') => void;
  setVerified: (status: boolean) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: {
    id: 'me',
    name: 'Alex Nomad',
    age: 28,
    nationality: 'France',
    travelStyle: 'Adventure',
    destinations: ['Bali', 'Kyoto'],
    personality: ['Outgoing', 'Nature', 'Hiker'],
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
  },
  plan: 'Free',
  isVerified: false,
  setUser: (user) => set({ user }),
  setPlan: (plan) => set({ plan }),
  setVerified: (status) => set({ isVerified: status }),
}));

// --- Auth Store ---
interface AuthState {
  authUser: AuthUser | null;
  isAuthenticated: boolean;
  showAuthModal: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
  setShowAuthModal: (show: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  authUser: null,
  isAuthenticated: false,
  showAuthModal: false,
  login: (user) => set({ authUser: user, isAuthenticated: true, showAuthModal: false }),
  logout: () => set({ authUser: null, isAuthenticated: false }),
  setShowAuthModal: (show) => set({ showAuthModal: show }),
}));

// --- Profile Store ---
interface ProfileState {
  profile: TravelerProfile;
  dna: DnaResult | null;
  updateProfile: (updates: Partial<TravelerProfile>) => void;
  setDna: (dna: DnaResult) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: {
    photoURL: '',
    bio: 'Explorer passionné à la recherche de nouvelles aventures.',
    languages: ['Français', 'English'],
    travelStyle: 'Adventure',
    interests: ['Randonnée', 'Photographie', 'Gastronomie'],
    destinations: ['Bali', 'Kyoto', 'Lisbonne'],
    socialLinks: [],
  },
  dna: null,
  updateProfile: (updates) => set((state) => ({ profile: { ...state.profile, ...updates } })),
  setDna: (dna) => set({ dna }),
}));

// --- Verification Store ---
interface VerificationState_ {
  verification: VerificationState;
  setLevel: (level: VerificationLevelType) => void;
  verifyEmail: () => void;
  verifyPhone: () => void;
  verifyId: () => void;
  verifyLive: () => void;
}

export const useVerificationStore = create<VerificationState_>((set) => ({
  verification: {
    level: 0,
    emailVerified: false,
    phoneVerified: false,
    idVerified: false,
    liveVerified: false,
    badges: [],
  },
  setLevel: (level) => set((state) => ({ verification: { ...state.verification, level } })),
  verifyEmail: () => set((state) => ({
    verification: {
      ...state.verification,
      emailVerified: true,
      level: Math.max(state.verification.level, 1) as VerificationLevelType,
      badges: [...new Set([...state.verification.badges, 'email'])],
    },
  })),
  verifyPhone: () => set((state) => ({
    verification: {
      ...state.verification,
      phoneVerified: true,
      level: Math.max(state.verification.level, 2) as VerificationLevelType,
      badges: [...new Set([...state.verification.badges, 'phone'])],
    },
  })),
  verifyId: () => set((state) => ({
    verification: {
      ...state.verification,
      idVerified: true,
      level: Math.max(state.verification.level, 2) as VerificationLevelType,
      badges: [...new Set([...state.verification.badges, 'id'])],
    },
  })),
  verifyLive: () => set((state) => ({
    verification: {
      ...state.verification,
      liveVerified: true,
      level: 3,
      badges: [...new Set([...state.verification.badges, 'live', 'verified'])],
    },
  })),
}));

// --- Trust Circle Store ---
interface TrustState {
  circle: TrustCircle;
  addContact: (contact: TrustContactExtended) => void;
  removeContact: (id: string) => void;
  toggleShareLocation: () => void;
  toggleShareItinerary: () => void;
  setEmergencyContact: (id: string | null) => void;
}

export const useTrustStore = create<TrustState>((set) => ({
  circle: {
    contacts: [
      {
        id: '1',
        name: 'Marie Lambert',
        email: 'marie@example.com',
        phone: '+33612345678',
        relation: 'Soeur',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marie',
        verified: true,
        since: '2024-01-15',
        active: true,
      },
      {
        id: '2',
        name: 'Thomas Dubois',
        email: 'thomas@example.com',
        phone: '+33698765432',
        relation: 'Ami',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas',
        verified: true,
        since: '2024-03-20',
        active: false,
      },
    ],
    shareLocation: true,
    shareItinerary: true,
    emergencyContact: '1',
  },
  addContact: (contact) => set((state) => ({
    circle: { ...state.circle, contacts: [...state.circle.contacts, contact] },
  })),
  removeContact: (id) => set((state) => ({
    circle: {
      ...state.circle,
      contacts: state.circle.contacts.filter(c => c.id !== id),
      emergencyContact: state.circle.emergencyContact === id ? null : state.circle.emergencyContact,
    },
  })),
  toggleShareLocation: () => set((state) => ({
    circle: { ...state.circle, shareLocation: !state.circle.shareLocation },
  })),
  toggleShareItinerary: () => set((state) => ({
    circle: { ...state.circle, shareItinerary: !state.circle.shareItinerary },
  })),
  setEmergencyContact: (id) => set((state) => ({
    circle: { ...state.circle, emergencyContact: id },
  })),
}));

// --- Match Filters Store ---
interface FilterState {
  filters: MatchFilters;
  setFilter: (key: keyof MatchFilters, value: any) => void;
  resetFilters: () => void;
}

const DEFAULT_FILTERS: MatchFilters = {
  dateRange: null,
  destination: '',
  budgetMin: 0,
  budgetMax: 10000,
  ageMin: 18,
  ageMax: 80,
  gender: [],
  verificationLevelMin: 0,
  travelStyle: [],
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: DEFAULT_FILTERS,
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value },
  })),
  resetFilters: () => set({ filters: DEFAULT_FILTERS }),
}));

// --- New Module Stores ---

// Flight Companion Store
interface FlightState {
  myFlight: { flightNumber: string; date: string; from: string; to: string } | null;
  buddies: FlightBuddy[];
  setMyFlight: (flight: { flightNumber: string; date: string; from: string; to: string }) => void;
  setBuddies: (buddies: FlightBuddy[]) => void;
}

export const useFlightStore = create<FlightState>((set) => ({
  myFlight: null,
  buddies: [],
  setMyFlight: (flight) => set({ myFlight: flight }),
  setBuddies: (buddies) => set({ buddies }),
}));

// Qui est là Store
interface NearbyState {
  travelers: NearbyTraveler[];
  setTravelers: (travelers: NearbyTraveler[]) => void;
  refresh: () => void;
}

export const useNearbyStore = create<NearbyState>((set) => ({
  travelers: [
    { uid: 'n1', name: 'Camille', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Camille', age: 26, distance: '1.2 km', location: 'Ubud, Bali', status: 'available', compatibility: 92, lastActive: '2 min', tags: ['Yoga', 'Nature', 'Foodie'] },
    { uid: 'n2', name: 'Lucas', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas', age: 30, distance: '3.5 km', location: 'Canggu, Bali', status: 'available', compatibility: 88, lastActive: '15 min', tags: ['Surf', 'Photography', 'Chill'] },
    { uid: 'n3', name: 'Sophie', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie', age: 28, distance: '5.8 km', location: 'Seminyak, Bali', status: 'busy', compatibility: 75, lastActive: '1h', tags: ['Shopping', 'Beach', 'Party'] },
    { uid: 'n4', name: 'Hugo', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Hugo', age: 32, distance: '0.8 km', location: 'Ubud, Bali', status: 'available', compatibility: 95, lastActive: '5 min', tags: ['Hiking', 'Meditation', 'Culture'] },
  ],
  setTravelers: (travelers) => set({ travelers }),
  refresh: () => {},
}));

// --- Match Store ---
interface MatchState {
  matches: Match[];
  liked: string[];
  skipped: string[];
  matchesThisMonth: number;
  likeMatch: (id: string) => void;
  skipMatch: (id: string) => void;
}

export const useMatchStore = create<MatchState>((set) => ({
  matches: MOCK_MATCHES,
  liked: [],
  skipped: [],
  matchesThisMonth: 0,
  likeMatch: (id) => set((state) => ({
    liked: [...state.liked, id],
    matchesThisMonth: state.matchesThisMonth + 1
  })),
  skipMatch: (id) => set((state) => ({ skipped: [...state.skipped, id] })),
}));

// --- Message Store ---
interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  participant: Match;
  messages: Message[];
}

interface MessageState {
  conversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversation: (id: string | null) => void;
  sendMessage: (convId: string, text: string) => void;
}

export const useMessageStore = create<MessageState>((set) => ({
  conversations: MOCK_CONVERSATIONS,
  activeConversationId: null,
  setActiveConversation: (id) => set({ activeConversationId: id }),
  sendMessage: (convId, text) => set((state) => ({
    conversations: state.conversations.map(conv =>
      conv.id === convId
        ? {
            ...conv,
            messages: [...conv.messages, { id: Math.random().toString(), senderId: 'me', text, timestamp: new Date().toISOString() }]
          }
        : conv
    )
  })),
}));

// --- Itinerary Store ---
interface TravelEvent {
  id: string;
  title: string;
  location: string;
  date: string;
  time: string;
  type: string;
  isShared: boolean;
  companions: Match[];
}

interface ItineraryState {
  events: TravelEvent[];
  addEvent: (event: TravelEvent) => void;
  toggleShared: (id: string) => void;
}

export const useItineraryStore = create<ItineraryState>((set) => ({
  events: MOCK_EVENTS,
  addEvent: (event) => set((state) => ({ events: [...state.events, event] })),
  toggleShared: (id) => set((state) => ({
    events: state.events.map(e => e.id === id ? { ...e, isShared: !e.isShared } : e)
  })),
}));

// --- Referral / Parrainage Store ---
interface ReferralState {
  code: string;
  totalInvites: number;
  earnedPoints: number;
  referrals: { name: string; date: string; status: 'joined' | 'pending'; points: number }[];
  generateCode: () => void;
  addReferral: (name: string) => void;
}

export const useReferralStore = create<ReferralState>((set) => ({
  code: 'ALEX2024',
  totalInvites: 3,
  earnedPoints: 150,
  referrals: [
    { name: 'Marie L.', date: '2024-06-10', status: 'joined', points: 50 },
    { name: 'Pierre D.', date: '2024-06-15', status: 'joined', points: 50 },
    { name: 'Sophie M.', date: '2024-06-20', status: 'pending', points: 0 },
  ],
  generateCode: () => set({ code: `MATE${Math.random().toString(36).slice(2, 8).toUpperCase()}` }),
  addReferral: (name) => set((state) => ({
    referrals: [...state.referrals, { name, date: new Date().toISOString().slice(0, 10), status: 'pending' as const, points: 0 }],
    totalInvites: state.totalInvites + 1,
  })),
}));

// --- Plan Store ---
interface PlanState {
  plan: 'Free' | 'Premium';
  limits: { matches: number };
  upgrade: () => void;
  canMatch: () => boolean;
}

export const usePlanStore = create<PlanState>((set, get) => ({
  plan: 'Free',
  limits: { matches: 5 },
  upgrade: () => set({ plan: 'Premium' }),
  canMatch: () => {
    const { plan, limits } = get();
    if (plan === 'Premium') return true;
    const matchesUsed = useMatchStore.getState().matchesThisMonth;
    return matchesUsed < limits.matches;
  }
}));