export interface Member {
  id: string;
  name: string;
  avatar: string;
  role: "ORGANIZER" | "MEMBER";
  upiId?: string;
}

export interface ItineraryItem {
  id: string;
  dayNumber: number;
  timeSlot: "MORNING" | "AFTERNOON" | "EVENING";
  time: string;
  title: string;
  description: string;
  location: string;
  coordinates: { lat: number; lng: number };
  estimatedCost: number;
  votes: { upvotes: number; downvotes: number; userVoted?: "UP" | "DOWN" };
  isLocked: boolean;
  category: "Culture" | "Beach" | "Adventure" | "Dining" | "Nightlife";
}

export interface BookingItem {
  id: string;
  type: "FLIGHT" | "TRAIN" | "HOTEL";
  provider: string;
  referenceNo: string;
  title: string;
  subtitle: string;
  timing: string;
  price: number;
  status: "CONFIRMED" | "SAVED";
  passengers: number;
}

export interface MediaItem {
  id: string;
  url: string;
  title: string;
  uploader: string;
  dayNumber: number;
  location: string;
  coordinates: { lat: number; lng: number };
  takenAt: string;
  originalSize: string;
  compressedSize: string;
}

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  paidBy: string;
  date: string;
  category: string;
  splitWith: string[];
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
  toUpiId: string;
}

export interface MessageItem {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isSystem?: boolean;
}

export const INITIAL_MEMBERS: Member[] = [
  { id: "u1", name: "Amitabha", avatar: "AM", role: "ORGANIZER", upiId: "amitabha@okhdfcbank" },
  { id: "u2", name: "Priya", avatar: "PR", role: "MEMBER", upiId: "priya@okaxis" },
  { id: "u3", name: "Rohan", avatar: "RO", role: "MEMBER", upiId: "rohan@ybl" },
  { id: "u4", name: "Aarav", avatar: "AA", role: "MEMBER", upiId: "aarav@paytm" },
  { id: "u5", name: "Sneha", avatar: "SN", role: "MEMBER", upiId: "sneha@okicici" },
];

export const INITIAL_BOOKINGS: BookingItem[] = [
  {
    id: "b1",
    type: "FLIGHT",
    provider: "IndiGo 6E-241",
    referenceNo: "6E-DEL-GOI-992",
    title: "DEL (New Delhi) → GOI (Goa Dabolim)",
    subtitle: "Non-stop • Economy Class",
    timing: "06:45 AM - 09:15 AM (2h 30m)",
    price: 32900,
    status: "CONFIRMED",
    passengers: 5,
  },
  {
    id: "b2",
    type: "HOTEL",
    provider: "Marriott Resort & Spa",
    referenceNo: "MAR-GOA-7718",
    title: "Sea-Facing Luxury Villa (3 Bed Suites)",
    subtitle: "Miramar Beach, Panaji, North Goa",
    timing: "Check-in: 02:00 PM • 3 Nights",
    price: 45000,
    status: "CONFIRMED",
    passengers: 5,
  },
  {
    id: "b3",
    type: "TRAIN",
    provider: "IRCTC Vande Bharat 22229",
    referenceNo: "VB-CSMT-MAO",
    title: "Mumbai CSMT → Madgaon Jn",
    subtitle: "Executive Chair Car • Fast Scenic Western Ghats",
    timing: "05:25 AM - 01:10 PM (7h 45m)",
    price: 12450,
    status: "SAVED",
    passengers: 5,
  },
];

export const INITIAL_ITINERARY: ItineraryItem[] = [
  {
    id: "s1",
    dayNumber: 1,
    timeSlot: "MORNING",
    time: "09:30 AM",
    title: "Fort Aguada Lighthouse & Ramparts",
    description: "Historic 17th-century Portuguese fortress overlooking Sinquerim beach with panoramic Arabian Sea views.",
    location: "Sinquerim, Candolim, Goa",
    coordinates: { lat: 15.4926, lng: 73.7738 },
    estimatedCost: 300,
    votes: { upvotes: 6, downvotes: 0, userVoted: "UP" },
    isLocked: true,
    category: "Culture",
  },
  {
    id: "s2",
    dayNumber: 1,
    timeSlot: "AFTERNOON",
    time: "01:30 PM",
    title: "Seafood Feast at Fisherman's Wharf",
    description: "Goan prawn curry, butter garlic crab, and kingfish rawa fry beside the river.",
    location: "Panaji / Sal River",
    coordinates: { lat: 15.4989, lng: 73.8278 },
    estimatedCost: 3500,
    votes: { upvotes: 5, downvotes: 1, userVoted: "UP" },
    isLocked: true,
    category: "Dining",
  },
  {
    id: "s3",
    dayNumber: 1,
    timeSlot: "EVENING",
    time: "06:00 PM",
    title: "Sunset Catamaran Cruise with Music",
    description: "Private sailboat cruise along Mandovi estuary during sunset.",
    location: "Mandovi Bay Marina",
    coordinates: { lat: 15.5005, lng: 73.8322 },
    estimatedCost: 4200,
    votes: { upvotes: 4, downvotes: 2 },
    isLocked: false,
    category: "Adventure",
  },
  {
    id: "s4",
    dayNumber: 2,
    timeSlot: "MORNING",
    time: "08:30 AM",
    title: "Anjuna Flea Market & Beach Shack Breakfast",
    description: "Bohemian artisanal craft stalls, spices, and organic iced coffee at German Bakery.",
    location: "Anjuna Beach, North Goa",
    coordinates: { lat: 15.5818, lng: 73.7437 },
    estimatedCost: 1500,
    votes: { upvotes: 5, downvotes: 0, userVoted: "UP" },
    isLocked: true,
    category: "Beach",
  },
  {
    id: "s5",
    dayNumber: 2,
    timeSlot: "AFTERNOON",
    time: "02:00 PM",
    title: "Grand Island Scuba Reef Diving",
    description: "Boat excursion with certified dive masters, coral reef exploration, and underwater video.",
    location: "Grand Island, Vasco Bay",
    coordinates: { lat: 15.3512, lng: 73.7689 },
    estimatedCost: 6500,
    votes: { upvotes: 4, downvotes: 1 },
    isLocked: false,
    category: "Adventure",
  },
  {
    id: "s6",
    dayNumber: 2,
    timeSlot: "EVENING",
    time: "08:30 PM",
    title: "Dinner & Cocktails at Thalassa",
    description: "Iconic Greek open-air restaurant perched over Siolim river with sunset fire shows.",
    location: "Vaddy, Siolim",
    coordinates: { lat: 15.6251, lng: 73.7663 },
    estimatedCost: 5000,
    votes: { upvotes: 5, downvotes: 0, userVoted: "UP" },
    isLocked: true,
    category: "Nightlife",
  },
];

export const INITIAL_MEDIA: MediaItem[] = [
  {
    id: "m1",
    url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop",
    title: "Sunset at Sinquerim Ramparts",
    uploader: "Amitabha",
    dayNumber: 1,
    location: "Fort Aguada (15.4926° N, 73.7738° E)",
    coordinates: { lat: 15.4926, lng: 73.7738 },
    takenAt: "Oct 23, 2026 • 05:45 PM",
    originalSize: "12.4 MB",
    compressedSize: "720 KB",
  },
  {
    id: "m2",
    url: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop",
    title: "Anjuna Beach Wave Break",
    uploader: "Priya",
    dayNumber: 2,
    location: "Anjuna Beach (15.5818° N, 73.7437° E)",
    coordinates: { lat: 15.5818, lng: 73.7437 },
    takenAt: "Oct 24, 2026 • 09:15 AM",
    originalSize: "8.9 MB",
    compressedSize: "490 KB",
  },
  {
    id: "m3",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
    title: "Catamaran Morning Deck",
    uploader: "Rohan",
    dayNumber: 1,
    location: "Mandovi Marina (15.5005° N, 73.8322° E)",
    coordinates: { lat: 15.5005, lng: 73.8322 },
    takenAt: "Oct 23, 2026 • 06:12 PM",
    originalSize: "14.1 MB",
    compressedSize: "810 KB",
  },
  {
    id: "m4",
    url: "https://images.unsplash.com/photo-1510414842594-a61752d5ab5a?q=80&w=1000&auto=format&fit=crop",
    title: "Greek Sunset View at Thalassa",
    uploader: "Sneha",
    dayNumber: 2,
    location: "Siolim Cliffs (15.6251° N, 73.7663° E)",
    coordinates: { lat: 15.6251, lng: 73.7663 },
    takenAt: "Oct 24, 2026 • 07:45 PM",
    originalSize: "11.7 MB",
    compressedSize: "680 KB",
  },
];

export const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: "e1",
    title: "IndiGo Flight Group Deposit",
    amount: 32900,
    paidBy: "Amitabha",
    date: "Oct 22, 2026",
    category: "Flights",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
  },
  {
    id: "e2",
    title: "Fisherman's Wharf Seafood Lunch",
    amount: 5400,
    paidBy: "Priya",
    date: "Oct 23, 2026",
    category: "Dining",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
  },
  {
    id: "e3",
    title: "Self-Drive Thar & Scooter Rentals (3 Days)",
    amount: 9500,
    paidBy: "Rohan",
    date: "Oct 23, 2026",
    category: "Transit",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
  },
  {
    id: "e4",
    title: "Catamaran Sunset Sailing Charter",
    amount: 4200,
    paidBy: "Amitabha",
    date: "Oct 23, 2026",
    category: "Activities",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
  },
];

export const INITIAL_MESSAGES: MessageItem[] = [
  {
    id: "msg1",
    sender: "System",
    avatar: "⚡",
    content: "Trip 'Goa Monsoon Odyssey' initialized with 6-digit Code: GOA789",
    timestamp: "10:00 AM",
    isSystem: true,
  },
  {
    id: "msg2",
    sender: "Amitabha",
    avatar: "AM",
    content: "Hey team! I added the morning flight and the first two stops. Vote on Day 2 scuba diving when you can!",
    timestamp: "10:05 AM",
  },
  {
    id: "msg3",
    sender: "Priya",
    avatar: "PR",
    content: "Upvoted the Fort Aguada stop and Thalassa for dinner! Also settled the lunch bill.",
    timestamp: "10:12 AM",
  },
  {
    id: "msg4",
    sender: "System",
    avatar: "⚡",
    content: "Quorum reached! 'Fort Aguada Lighthouse' locked into Day 1 Morning slot (+6 votes).",
    timestamp: "10:14 AM",
    isSystem: true,
  },
  {
    id: "msg5",
    sender: "Rohan",
    avatar: "RO",
    content: "Just picked up the Thar from Dabolim airport. See you guys at Miramar villa!",
    timestamp: "10:20 AM",
  },
];
