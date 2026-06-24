export interface UserProfile {
  id: number;
  name: string;
  email: string;
  age: number;
  avatar: string;
  nationality: string;
  bio: string;
  style: string[];
  destinations: string[];
  dna: {
    adventure: number;
    culture: number;
    comfort: number;
    social: number;
  };
  verified: boolean;
  verificationLevel: 1 | 2 | 3;
  trips: number;
  countries: number;
  visitedCountries: string[];
  nextTrip?: {
    dest: string;
    dates: string;
    budget: string;
  };
  badges: string[];
  points: number;
  subscription: "free" | "explorer" | "nomad";
  trustCircle: TrustContact[];
  sosActive: boolean;
  locationSharing: boolean;
  img?: string;
  compatibility?: number;
  currentCity?: string;
}

export interface Trip {
  id: string;
  destination: string;
  country: string;
  emoji: string;
  dates: string;
  buddy: UserProfile;
  status: "planning" | "confirmed" | "ongoing" | "completed";
  itinerary?: Itinerary;
  wallet: TravelWallet;
  journal: JournalEntry[];
  checklist: ChecklistItem[];
  flightNumber?: string;
}

export interface Itinerary {
  title: string;
  days: ItineraryDay[];
  budgetEstimate: string;
  bestTips: string[];
  votes: Record<string, "up" | "down">;
  packingList?: string[];
  localPhrases?: { phrase: string; translation: string }[];
  emergencyNumbers?: { service: string; number: string }[];
  bestApps?: { name: string; use: string }[];
}

export interface ItineraryDay {
  day: number;
  theme: string;
  morning: ItinerarySlot;
  afternoon: ItinerarySlot;
  evening: ItinerarySlot;
}

export interface ItinerarySlot {
  activity: string;
  place: string;
  tip: string;
  votes: number;
  userVote?: "up" | "down";
}

export interface TravelWallet {
  total: number;
  spent: number;
  currency: string;
  expenses: Expense[];
}

export interface Expense {
  id: string;
  label: string;
  amount: number;
  paidBy: string;
  split: boolean;
  date: string;
  category: "transport" | "hebergement" | "nourriture" | "activite" | "autre";
}

export interface Message {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
  read: boolean;
}

export interface Notification {
  id: string;
  type: "match" | "message" | "trip" | "community" | "sos";
  title: string;
  body: string;
  time: string;
  read: boolean;
  avatar?: string;
}

export interface Tip {
  id: string;
  user: string;
  avatar: string;
  destination: string;
  text: string;
  likes: number;
  liked: boolean;
  time: string;
  category: "bons_plans" | "arnaque" | "transport" | "nourriture" | "securite";
}

export interface TrustContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  active: boolean;
}

export interface JournalEntry {
  id: string;
  text: string;
  date: string;
  author: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
  category: string;
}

export interface ForumThread {
  id: string;
  destination: string;
  title: string;
  author: string;
  avatar: string;
  content: string;
  replies: ForumReply[];
  likes: number;
  time: string;
  tags: string[];
}

export interface ForumReply {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
}

export interface Challenge {
  id: string;
  emoji: string;
  title: string;
  description: string;
  points: number;
  category: "gastronomie" | "exploration" | "social" | "photo" | "aventure";
  status: "todo" | "inprogress" | "done";
}

export interface LocalGuide {
  id: string;
  name: string;
  avatar: string;
  city: string;
  languages: string[];
  specialty: string;
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  bio: string;
}

export interface Destination {
  name: string;
  country: string;
  emoji: string;
  members: number;
  temp: string;
  vibe: string;
  tips: number;
  img: string;
  trending: boolean;
  description: string;
  topActivities: string[];
  budget: string;
  bestTime: string;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  zones: AirportZone[];
}

export interface AirportZone {
  id: string;
  label: string;
  detail: string;
  status: string;
  statusColor: string;
  services: string[];
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

// --- Auth ---
export interface AuthUser {
  uid: string;
  email: string;
  name: string;
  avatar: string;
  authProvider: "email" | "google" | "apple";
}

// --- Profile ---
export interface TravelerProfile {
  photoURL: string;
  bio: string;
  languages: string[];
  travelStyle: string;
  interests: string[];
  destinations: string[];
  socialLinks: { platform: string; url: string }[];
}

// --- Voyage DNA (personality test) ---
export type DnaDimension = "adventure" | "culture" | "comfort" | "social" | "spontaneity";

export interface DnaResult {
  adventure: number;
  culture: number;
  comfort: number;
  social: number;
  spontaneity: number;
  archetype: string;
  archetypeDesc: string;
}

export interface DnaQuestion {
  id: string;
  text: string;
  dimension: DnaDimension;
  weight: number;
}

// --- Verification Levels ---
export type VerificationLevelType = 0 | 1 | 2 | 3;

export interface VerificationState {
  level: VerificationLevelType;
  emailVerified: boolean;
  phoneVerified: boolean;
  idVerified: boolean;
  liveVerified: boolean;
  badges: string[];
}

// --- Trust Circle ---
export interface TrustContactExtended {
  id: string;
  name: string;
  email: string;
  phone: string;
  relation: string;
  avatar: string;
  verified: boolean;
  since: string;
  active: boolean;
}

export interface TrustCircle {
  contacts: TrustContactExtended[];
  shareLocation: boolean;
  shareItinerary: boolean;
  emergencyContact: string | null;
}

// --- Matching Filters ---
export interface MatchFilters {
  dateRange: [string, string] | null;
  destination: string;
  budgetMin: number;
  budgetMax: number;
  ageMin: number;
  ageMax: number;
  gender: string[];
  verificationLevelMin: VerificationLevelType;
  travelStyle: string[];
}

// --- Flight Companion ---
export interface FlightInfo {
  flightNumber: string;
  airline: string;
  departure: string;
  arrival: string;
  date: string;
  time: string;
  from: string;
  to: string;
}

export interface FlightBuddy {
  uid: string;
  name: string;
  avatar: string;
  flight: FlightInfo;
  compatibility: number;
  age: number;
  bio: string;
}

// --- Nearby / Qui est là ---
export interface NearbyTraveler {
  uid: string;
  name: string;
  avatar: string;
  age: number;
  distance: string;
  location: string;
  status: "available" | "busy" | "away";
  compatibility: number;
  lastActive: string;
  tags: string[];
}

// --- Module 3 : Voyage ---
export interface TripPlan {
  id: string;
  destination: string;
  country: string;
  emoji: string;
  startDate: string;
  endDate: string;
  budget: number;
  currency: string;
  status: "planning" | "confirmed" | "ongoing" | "completed";
  companions: string[];
  itineraryDays: ItineraryDayV2[];
  wallet: TravelWalletV2;
  checklist: ChecklistItemV2[];
  notes: string;
  serendipityMode: boolean;
}

export interface ItineraryDayV2 {
  day: number;
  date: string;
  theme: string;
  slots: ItinerarySlotV2[];
}

export interface ItinerarySlotV2 {
  time: string;
  activity: string;
  place: string;
  tip: string;
  cost: number;
  category: "food" | "visit" | "transport" | "fun" | "rest";
  votes: number;
  userVote?: "up" | "down";
}

export interface TravelWalletV2 {
  total: number;
  spent: number;
  currency: string;
  expenses: ExpenseV2[];
}

export interface ExpenseV2 {
  id: string;
  label: string;
  amount: number;
  paidBy: string;
  split: boolean;
  date: string;
  category: "transport" | "hebergement" | "nourriture" | "activite" | "autre";
}

export interface ChecklistItemV2 {
  id: string;
  label: string;
  done: boolean;
  category: string;
}

export interface SpotExchange {
  id: string;
  tripId: string;
  destination: string;
  title: string;
  description: string;
  totalSpots: number;
  availableSpots: number;
  price: number;
  currency: string;
  startDate: string;
  endDate: string;
  host: string;
  hostAvatar: string;
}

// --- Module 4 : Découverte ---
export interface GeoPlace {
  id: string;
  name: string;
  category: "restaurant" | "museum" | "nature" | "nightlife" | "shopping" | "activity";
  lat: number;
  lng: number;
  rating: number;
  voteCount: number;
  priceLevel: 1 | 2 | 3;
  description: string;
  image: string;
  tags: string[];
  distance?: string;
  userVote?: "up" | "down";
}

export interface AirportMap {
  code: string;
  name: string;
  city: string;
  zones: AirportZoneV2[];
}

export interface AirportZoneV2 {
  id: string;
  label: string;
  detail: string;
  status: string;
  statusColor: string;
  services: string[];
}

export interface LocalGuide {
  id: string;
  name: string;
  avatar: string;
  city: string;
  languages: string[];
  specialty: string;
  pricePerHour: number;
  rating: number;
  reviewCount: number;
  bio: string;
  verified: boolean;
}

// --- Module 5 : Communauté ---
export interface TipPost {
  id: string;
  destination: string;
  user: string;
  avatar: string;
  text: string;
  likes: number;
  liked: boolean;
  time: string;
  category: "bons_plans" | "arnaque" | "transport" | "nourriture" | "securite";
  comments: number;
}

export interface ForumThread {
  id: string;
  destination: string;
  title: string;
  author: string;
  avatar: string;
  content: string;
  replies: ForumReply[];
  likes: number;
  time: string;
  tags: string[];
}

export interface ForumReply {
  id: string;
  author: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
}

export interface TravelJournalEntry {
  id: string;
  tripId: string;
  date: string;
  title: string;
  text: string;
  author: string;
  avatar: string;
  images: string[];
  mood: string;
  isPublic: boolean;
  location: string;
  likes: number;
  comments: number;
}

export interface Challenge {
  id: string;
  emoji: string;
  title: string;
  description: string;
  points: number;
  category: "gastronomie" | "exploration" | "social" | "photo" | "aventure";
  status: "todo" | "inprogress" | "done";
}

// --- Module 6 : Sécurité ---
export interface SOSAlert {
  id: string;
  userId: string;
  type: "medical" | "danger" | "lost" | "theft" | "other";
  status: "active" | "resolved";
  location: string;
  lat: number;
  lng: number;
  timestamp: string;
  message: string;
  contactsNotified: string[];
}

export interface DestinationAlert {
  id: string;
  destination: string;
  type: "security" | "weather" | "political" | "health";
  severity: "info" | "warning" | "critical";
  title: string;
  description: string;
  date: string;
  source: string;
}
