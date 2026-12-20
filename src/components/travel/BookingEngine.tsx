"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Plane, 
  Hotel, 
  Train, 
  Star, 
  Check, 
  Clock, 
  Luggage, 
  Coffee, 
  Sparkles, 
  ArrowRight, 
  MapPin,
  ChevronRight,
  Search,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Info
} from "lucide-react";
import ETicketModal, { ETicketData } from "./ETicketModal";

interface FlightItem {
  id: string;
  airline: string;
  flightNumber: string;
  logo: string;
  from: string;
  fromTime: string;
  to: string;
  toTime: string;
  duration: string;
  stops: string;
  baggage: string;
  meal: string;
  price: number;
  featuredBadge?: string;
  isIrctcAir?: boolean;
}

interface TrainItem {
  id: string;
  trainNumber: string;
  trainName: string;
  type: string;
  fromStation: string;
  fromCode: string;
  fromTime: string;
  toStation: string;
  toCode: string;
  toTime: string;
  duration: string;
  runningDays: string;
  classes: { name: string; code: string; price: number; availability: string; badge?: string }[];
  catering: string;
  featuredBadge?: string;
}

interface StayItem {
  id: string;
  name: string;
  type: string;
  location: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  imageUrl: string;
  amenities: string[];
  badge?: string;
  description: string;
}

const SAMPLE_TRAINS: TrainItem[] = [
  {
    id: "tr-1",
    trainNumber: "22229",
    trainName: "Goa Vande Bharat Express",
    type: "IRCTC Semi High Speed",
    fromStation: "Mumbai CSMT",
    fromCode: "CSMT",
    fromTime: "05:25 AM",
    toStation: "Madgaon Junction (Goa)",
    toCode: "MAO",
    toTime: "01:10 PM",
    duration: "7h 45m (Scenic Konkan Ghats)",
    runningDays: "Mon, Wed, Fri, Sat, Sun",
    classes: [
      { name: "AC Chair Car", code: "CC", price: 1690, availability: "AVAILABLE - 42", badge: "Most Popular" },
      { name: "Exec Chair Car", code: "EC", price: 2980, availability: "AVAILABLE - 18", badge: "Luxury 180° Rotating Seats" },
    ],
    catering: "Hot Breakfast & Beverage Included in Fare",
    featuredBadge: "Fastest Transit to Goa",
  },
  {
    id: "tr-2",
    trainNumber: "12432",
    trainName: "Trivandrum Rajdhani Express",
    type: "IRCTC Superfast Premium",
    fromStation: "Hazrat Nizamuddin (Delhi)",
    fromCode: "NZM",
    fromTime: "06:16 AM",
    toStation: "Madgaon Junction (Goa)",
    toCode: "MAO",
    toTime: "07:05 AM (+1)",
    duration: "24h 49m Overnight",
    runningDays: "Sun, Tue, Wed",
    classes: [
      { name: "3 Tier AC", code: "3A", price: 2490, availability: "AVAILABLE - 68" },
      { name: "2 Tier AC", code: "2A", price: 3450, availability: "AVAILABLE - 24", badge: "Bedrolls Included" },
      { name: "1st Class AC", code: "1A", price: 5890, availability: "AVAILABLE - 6", badge: "Private Lockable Coupe" },
    ],
    catering: "Multi-Course Hot Lunch, Dinner & Morning Tea Included",
    featuredBadge: "Complimentary Hot Gourmet Meals",
  },
  {
    id: "tr-3",
    trainNumber: "12051",
    trainName: "Madgaon Jan Shatabdi Express",
    type: "IRCTC Superfast with VistaDome",
    fromStation: "Mumbai CSMT",
    fromCode: "CSMT",
    fromTime: "05:10 AM",
    toStation: "Madgaon Junction (Goa)",
    toCode: "MAO",
    toTime: "02:40 PM",
    duration: "9h 30m",
    runningDays: "All 7 Days",
    classes: [
      { name: "VistaDome 360° Glass", code: "EV", price: 2150, availability: "AVAILABLE - 12", badge: "Glass Roof & Observation Deck" },
      { name: "AC Chair Car", code: "CC", price: 1140, availability: "AVAILABLE - 54" },
      { name: "Second Seating", code: "2S", price: 345, availability: "RAC - 14" },
    ],
    catering: "Pantry Snacks & Packaged Drinking Water Available",
    featuredBadge: "VistaDome Glass Roof Experience",
  },
  {
    id: "tr-4",
    trainNumber: "12780",
    trainName: "Goa Express Superfast",
    type: "Daily Konkan Express",
    fromStation: "New Delhi (NDLS)",
    fromCode: "NDLS",
    fromTime: "03:15 PM",
    toStation: "Vasco Da Gama (Goa)",
    toCode: "VSG",
    toTime: "05:30 AM (+2)",
    duration: "38h 15m",
    runningDays: "All 7 Days",
    classes: [
      { name: "3 Tier AC", code: "3A", price: 2280, availability: "AVAILABLE - 82" },
      { name: "Sleeper Class", code: "SL", price: 850, availability: "AVAILABLE - 140", badge: "Best Budget Value" },
    ],
    catering: "E-Catering via IRCTC food on track",
    featuredBadge: "Direct Heritage Rail Link",
  },
];

const SAMPLE_FLIGHTS: FlightItem[] = [
  {
    id: "fl-1",
    airline: "IndiGo (IRCTC Air Partner)",
    flightNumber: "6E-241",
    logo: "✈️",
    from: "New Delhi (DEL - T3)",
    fromTime: "06:45 AM",
    to: "Goa Dabolim (GOI)",
    toTime: "09:15 AM",
    duration: "2h 30m",
    stops: "Non-stop",
    baggage: "15 kg Check-in + 7 kg Cabin",
    meal: "Snacks Available",
    price: 4750,
    featuredBadge: "Fastest Morning Flight",
    isIrctcAir: true,
  },
  {
    id: "fl-2",
    airline: "Air India (IRCTC Air LTC Eligible)",
    flightNumber: "AI-883",
    logo: "🇮🇳",
    from: "New Delhi (DEL - T3)",
    fromTime: "11:15 AM",
    to: "Goa Dabolim (GOI)",
    toTime: "01:40 PM",
    duration: "2h 25m",
    stops: "Non-stop",
    baggage: "25 kg Check-in Included",
    meal: "Hot Meals Included",
    price: 5290,
    featuredBadge: "Free Hot Gourmet Lunch & 25kg Bags",
    isIrctcAir: true,
  },
  {
    id: "fl-3",
    airline: "Akasa Air",
    flightNumber: "QP-1382",
    logo: "🧡",
    from: "New Delhi (DEL - T2)",
    fromTime: "03:30 PM",
    to: "Goa Mopa (GOX)",
    toTime: "06:10 PM",
    duration: "2h 40m",
    stops: "Non-stop",
    baggage: "15 kg Check-in",
    meal: "Cafe Akasa Buy Onboard",
    price: 4180,
    featuredBadge: "Best Economy Value",
  },
  {
    id: "fl-4",
    airline: "Emirates (International Air Partner)",
    flightNumber: "EK-512",
    logo: "✨",
    from: "New Delhi (DEL)",
    fromTime: "08:20 PM",
    to: "Bali Denpasar (DPS)",
    toTime: "10:45 AM (+1)",
    duration: "10h 55m",
    stops: "1 stop (Dubai DXB)",
    baggage: "30 kg Check-in",
    meal: "Full Multi-Course Service",
    price: 24900,
    featuredBadge: "Luxury International",
  },
];

const SAMPLE_STAYS: StayItem[] = [
  {
    id: "st-1",
    name: "The Westin Goa Beach Resort & Spa",
    type: "5-Star Luxury Resort",
    location: "Anjuna, North Goa",
    rating: 4.93,
    reviews: 840,
    pricePerNight: 9800,
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop",
    amenities: ["Free Breakfast Buffet", "Lagoon Pool", "High-speed Wi-Fi", "Beach Access"],
    badge: "Squad Favorite",
    description: "Nestled steps from Anjuna beach with swim-up cocktails, cabanas, and live acoustic music.",
  },
  {
    id: "st-2",
    name: "Villa Solstice Heritage Estate",
    type: "Private 4-BHK Luxury Villa",
    location: "Assagao, North Goa",
    rating: 4.97,
    reviews: 310,
    pricePerNight: 16500,
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1000&auto=format&fit=crop",
    amenities: ["Private Infinity Pool", "Chef On-Demand", "Bose Sound System", "Billiards Lounge"],
    badge: "Entire Villa for Squad",
    description: "Centuries-old restored Portuguese villa with sprawling tropical gardens and private butler service.",
  },
  {
    id: "st-3",
    name: "Uluwatu Sunset Cliff Chalet",
    type: "Cliffside Ocean Suite",
    location: "Uluwatu, Bali",
    rating: 4.98,
    reviews: 1240,
    pricePerNight: 12400,
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000&auto=format&fit=crop",
    amenities: ["Caldera Ocean View", "Infinity Plunge Pool", "Floating Breakfast", "Daily Yoga"],
    badge: "World Class Views",
    description: "Perched 100 meters above the Indian Ocean with direct panoramas of Bali's legendary surf breaks.",
  },
  {
    id: "st-4",
    name: "Matterhorn Peak View Chalet",
    type: "Alpine Ski Lodge",
    location: "Zermatt, Switzerland",
    rating: 4.96,
    reviews: 620,
    pricePerNight: 28900,
    imageUrl: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=1000&auto=format&fit=crop",
    amenities: ["Matterhorn View Balcony", "Cedar Sauna", "Heated Ski Locker", "Swiss Fondue Bar"],
    badge: "Ski-in / Ski-out",
    description: "Cozy timber-clad alpine chalet facing the Matterhorn with private hot tub under the snowy stars.",
  },
];

export default function BookingEngine() {
  const [bookingType, setBookingType] = useState<"TRAINS" | "FLIGHTS" | "STAYS">("TRAINS");
  const [selectedTicket, setSelectedTicket] = useState<ETicketData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Live PNR Checker State
  const [pnrInput, setPnrInput] = useState("4829182941");
  const [pnrResult, setPnrResult] = useState<any | null>(null);
  const [pnrChecking, setPnrChecking] = useState(false);

  const handlePnrCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pnrInput.trim()) return;
    setPnrChecking(true);
    setTimeout(() => {
      setPnrChecking(false);
      setPnrResult({
        pnr: pnrInput.trim(),
        trainNumber: "22229",
        trainName: "GOA VANDE BHARAT EXP",
        date: "23-Oct-2026",
        from: "CSMT (Mumbai)",
        to: "MAO (Madgaon, Goa)",
        coach: "C3",
        seats: "41, 42, 43, 44, 45",
        status: "CNF (Confirmed)",
        chartStatus: "CHART PREPARED",
        platform: "PF #4 at CSMT",
      });
    }, 600);
  };

  const handleBookTrain = (train: TrainItem, classChoice: { name: string; code: string; price: number }) => {
    const randomPnr = `${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000000 + Math.random() * 9000000)}`;
    setSelectedTicket({
      type: "TRAIN",
      title: `${train.trainName} (${train.trainNumber})`,
      provider: `IRCTC Official • ${train.type}`,
      code: train.trainNumber,
      trainNumber: train.trainNumber,
      passengerName: "Amitabha (Organizer) + 4 Squad Guests",
      travelDate: "Oct 23, 2026",
      from: `${train.fromCode} - ${train.fromStation}`,
      to: `${train.toCode} - ${train.toStation}`,
      seatOrRoom: "Seats 41, 42, 43, 44, 45 (Window & Aisle)",
      coach: classChoice.code === "EC" ? "E1" : classChoice.code === "1A" ? "H1" : "C3",
      quota: `${classChoice.code} / General Quota`,
      departureTime: train.fromTime,
      arrivalTime: train.toTime,
      totalPaid: `₹${(classChoice.price * 5).toLocaleString("en-IN")}`,
      pnr: randomPnr,
      squadMembersCount: 5,
    });
    setIsModalOpen(true);
  };

  const handleBookFlight = (flight: FlightItem) => {
    setSelectedTicket({
      type: "FLIGHT",
      title: `${flight.from.split("(")[0]} to ${flight.to.split("(")[0]}`,
      provider: `${flight.airline} (${flight.flightNumber})`,
      code: flight.flightNumber,
      passengerName: "Amitabha (Organizer) + 4 Squad Guests",
      travelDate: "Oct 23, 2026",
      from: flight.from,
      to: flight.to,
      seatOrRoom: "Seats 12A - 12E",
      departureTime: flight.fromTime,
      arrivalTime: flight.toTime,
      totalPaid: `₹${(flight.price * 5).toLocaleString("en-IN")}`,
      pnr: `TRIP-${Math.floor(100000 + Math.random() * 900000)}`,
      squadMembersCount: 5,
    });
    setIsModalOpen(true);
  };

  const handleBookStay = (stay: StayItem) => {
    setSelectedTicket({
      type: "HOTEL",
      title: stay.name,
      provider: stay.type,
      code: `VILLA-${stay.id.toUpperCase()}`,
      passengerName: "Amitabha (Organizer) & Travel Squad",
      travelDate: "Oct 23 - Oct 27, 2026 (4 Nights)",
      from: stay.location,
      seatOrRoom: "Master Suite + 3 Guest Rooms",
      totalPaid: `₹${(stay.pricePerNight * 4).toLocaleString("en-IN")}`,
      pnr: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
      squadMembersCount: 5,
    });
    setIsModalOpen(true);
  };

  return (
    <section id="booking-engine-section" className="py-16 sm:py-24 bg-slate-50/80 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-bold border border-orange-200">
              <Train className="w-3.5 h-3.5 text-orange-600" />
              <span>IRCTC NextGen Trains, IRCTC Air & Squad Stays</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Compare & Book Travel in One Tap
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Book official Indian Railways trains (Vande Bharat, Rajdhani, VistaDome) and airline flights with instant PNR confirmation and squad synchronization.
            </p>
          </div>

          {/* Toggle Trains vs Flights vs Stays */}
          <div className="inline-flex p-1 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-x-auto no-scrollbar">
            <button
              onClick={() => setBookingType("TRAINS")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                bookingType === "TRAINS"
                  ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Train className="w-4 h-4" />
              <span>IRCTC Trains ({SAMPLE_TRAINS.length})</span>
            </button>

            <button
              onClick={() => setBookingType("FLIGHTS")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                bookingType === "FLIGHTS"
                  ? "bg-sky-500 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Plane className="w-4 h-4" />
              <span>Flights & IRCTC Air ({SAMPLE_FLIGHTS.length})</span>
            </button>

            <button
              onClick={() => setBookingType("STAYS")}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                bookingType === "STAYS"
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Hotel className="w-4 h-4" />
              <span>Stays & Villas ({SAMPLE_STAYS.length})</span>
            </button>
          </div>
        </div>

        {/* IRCTC Live PNR Status Checker Bar */}
        <div className="mb-8 p-4 sm:p-5 bg-white rounded-3xl border border-orange-200 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 w-full lg:w-auto">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0 font-bold">
              🚆
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="font-bold text-slate-900 text-sm">Live IRCTC PNR Status Checker</h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  Direct CRIS Rail Sync
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Verify current reservation & coach chart status instantly.</p>
            </div>
          </div>

          <form onSubmit={handlePnrCheck} className="flex items-center gap-2 w-full lg:w-auto">
            <input
              type="text"
              maxLength={10}
              value={pnrInput}
              onChange={(e) => setPnrInput(e.target.value)}
              placeholder="Enter 10-Digit PNR"
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-mono font-bold text-slate-900 focus:outline-none focus:border-orange-500 w-full sm:w-44"
            />
            <button
              type="submit"
              disabled={pnrChecking}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 transition-colors shadow-xs whitespace-nowrap"
            >
              {pnrChecking ? "Checking..." : "Check Status"}
            </button>
          </form>
        </div>

        {/* Live PNR Result Display */}
        {pnrResult && (
          <div className="mb-8 p-5 bg-orange-50/70 border border-orange-200 rounded-3xl shadow-sm animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-orange-200/80">
              <div className="flex items-center space-x-2">
                <span className="font-mono font-bold text-orange-700 text-sm">PNR: {pnrResult.pnr}</span>
                <span className="text-slate-400">•</span>
                <span className="font-bold text-slate-900 text-sm">{pnrResult.trainNumber} / {pnrResult.trainName}</span>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 self-start sm:self-auto">
                ✓ {pnrResult.status} ({pnrResult.chartStatus})
              </span>
            </div>

            <div className="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Route</span>
                <span className="font-bold text-slate-900">{pnrResult.from} → {pnrResult.to}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Assigned Coach</span>
                <span className="font-bold text-slate-900">{pnrResult.coach}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Confirmed Seats</span>
                <span className="font-bold text-slate-900">{pnrResult.seats}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold block">Boarding Platform</span>
                <span className="font-bold text-orange-700">{pnrResult.platform}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 1: IRCTC Trains Inventory List */}
        {bookingType === "TRAINS" && (
          <div className="space-y-4">
            {SAMPLE_TRAINS.map((train) => (
              <div
                key={train.id}
                className="bg-white rounded-3xl border border-slate-200 hover:border-orange-400 p-5 sm:p-6 transition-all hover:shadow-xl group shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Train Header Info */}
                  <div className="flex items-start space-x-4 min-w-[240px]">
                    <div className="w-12 h-12 rounded-2xl bg-orange-100 border border-orange-200 flex items-center justify-center text-2xl flex-shrink-0">
                      🚆
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-black text-orange-700 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                          {train.trainNumber}
                        </span>
                        <h4 className="font-black text-slate-900 text-base">{train.trainName}</h4>
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                        {train.type} • Runs: {train.runningDays}
                      </span>
                      {train.featuredBadge && (
                        <span className="inline-block mt-1 text-[11px] font-bold text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-md border border-orange-200">
                          ★ {train.featuredBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Schedule Timeline */}
                  <div className="flex-1 flex items-center justify-between max-w-lg">
                    <div>
                      <div className="text-xl sm:text-2xl font-black text-slate-900">{train.fromTime}</div>
                      <div className="text-xs text-slate-500 font-bold">{train.fromCode} ({train.fromStation})</div>
                    </div>

                    <div className="flex flex-col items-center px-4">
                      <span className="text-[11px] font-bold text-slate-500">{train.duration}</span>
                      <div className="w-24 sm:w-36 h-0.5 bg-slate-200 relative my-1 group-hover:bg-orange-500 transition-colors">
                        <Train className="w-3.5 h-3.5 text-orange-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:translate-x-3 transition-transform" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600">Free Onboard Catering</span>
                    </div>

                    <div className="text-right">
                      <div className="text-xl sm:text-2xl font-black text-slate-900">{train.toTime}</div>
                      <div className="text-xs text-slate-500 font-bold">{train.toCode} ({train.toStation})</div>
                    </div>
                  </div>

                  {/* Catering Perk */}
                  <div className="hidden xl:flex flex-col text-xs text-slate-600 space-y-1 border-l border-slate-200 pl-5 min-w-[170px]">
                    <div className="flex items-center space-x-1.5 font-medium">
                      <Coffee className="w-3.5 h-3.5 text-orange-600 flex-shrink-0" />
                      <span className="line-clamp-2 text-[11px]">{train.catering}</span>
                    </div>
                  </div>

                  {/* Class Selection & Instant Booking Action */}
                  <div className="flex flex-col gap-2 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100 min-w-[220px]">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Available Classes (IRCTC Quota):</span>
                    <div className="flex flex-wrap gap-2">
                      {train.classes.map((cls, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleBookTrain(train, cls)}
                          className="flex-1 min-w-[100px] p-2 rounded-xl border border-slate-200 hover:border-orange-500 bg-slate-50 hover:bg-orange-50/50 text-left transition-all group/btn"
                        >
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-slate-900 group-hover/btn:text-orange-700">{cls.code}</span>
                            <span className="text-emerald-700 font-black">₹{cls.price}</span>
                          </div>
                          <span className="text-[10px] text-emerald-600 font-semibold block">{cls.availability}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Flights & IRCTC Air Inventory List */}
        {bookingType === "FLIGHTS" && (
          <div className="space-y-4">
            {SAMPLE_FLIGHTS.map((flight) => (
              <div
                key={flight.id}
                className="bg-white rounded-3xl border border-slate-200 hover:border-sky-400 p-5 sm:p-6 transition-all hover:shadow-xl group shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Airline & Tag */}
                  <div className="flex items-start space-x-4 min-w-[240px]">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-xl flex-shrink-0">
                      {flight.logo}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-slate-900 text-base">{flight.airline}</h4>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-slate-100 text-slate-600">
                          {flight.flightNumber}
                        </span>
                      </div>
                      {flight.isIrctcAir && (
                        <span className="inline-flex items-center space-x-1 mt-1 text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                          <ShieldCheck className="w-3 h-3 text-sky-600" />
                          <span>IRCTC Air Partner • Zero Conv. Fee</span>
                        </span>
                      )}
                      {flight.featuredBadge && (
                        <span className="block mt-1 text-[11px] font-bold text-slate-700">
                          ★ {flight.featuredBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Flight Schedule Bar */}
                  <div className="flex-1 flex items-center justify-between max-w-lg">
                    <div>
                      <div className="text-xl sm:text-2xl font-black text-slate-900">{flight.fromTime}</div>
                      <div className="text-xs text-slate-500 font-semibold">{flight.from}</div>
                    </div>

                    <div className="flex flex-col items-center px-4">
                      <span className="text-[11px] font-bold text-slate-500">{flight.duration}</span>
                      <div className="w-24 sm:w-36 h-0.5 bg-slate-200 relative my-1 group-hover:bg-sky-500 transition-colors">
                        <Plane className="w-3.5 h-3.5 text-sky-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 group-hover:translate-x-3 transition-transform" />
                      </div>
                      <span className="text-[10px] font-bold text-emerald-600">{flight.stops}</span>
                    </div>

                    <div className="text-right">
                      <div className="text-xl sm:text-2xl font-black text-slate-900">{flight.toTime}</div>
                      <div className="text-xs text-slate-500 font-semibold">{flight.to}</div>
                    </div>
                  </div>

                  {/* Perks & Baggage */}
                  <div className="hidden xl:flex flex-col text-xs text-slate-600 space-y-1 border-l border-slate-200 pl-6">
                    <div className="flex items-center space-x-1.5 font-medium">
                      <Luggage className="w-3.5 h-3.5 text-slate-400" />
                      <span>{flight.baggage}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 font-medium">
                      <Coffee className="w-3.5 h-3.5 text-slate-400" />
                      <span>{flight.meal}</span>
                    </div>
                  </div>

                  {/* Price & Book Action */}
                  <div className="flex items-center justify-between lg:flex-col lg:items-end gap-2 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-100">
                    <div className="text-left lg:text-right">
                      <span className="text-2xl font-black text-slate-900">
                        ₹{flight.price.toLocaleString("en-IN")}
                      </span>
                      <span className="block text-[11px] text-slate-500 font-medium">per traveller</span>
                    </div>

                    <button
                      onClick={() => handleBookFlight(flight)}
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 hover:scale-105 active:scale-95 transition-all text-xs sm:text-sm"
                    >
                      <span>Book Instant Ticket</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Stays & Villas Grid */}
        {bookingType === "STAYS" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAMPLE_STAYS.map((stay) => (
              <div
                key={stay.id}
                className="bg-white rounded-3xl border border-slate-200 hover:border-emerald-400 overflow-hidden transition-all hover:shadow-2xl group flex flex-col shadow-sm"
              >
                {/* Image */}
                <div className="relative h-60 w-full overflow-hidden">
                  <Image
                    src={stay.imageUrl}
                    alt={stay.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    {stay.badge && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-md">
                        {stay.badge}
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 text-amber-600 backdrop-blur-md shadow-sm">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{stay.rating}</span>
                      <span className="text-slate-500 text-[10px]">({stay.reviews})</span>
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-semibold text-white drop-shadow flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{stay.location}</span>
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                      {stay.type}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      {stay.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {stay.description}
                    </p>

                    {/* Amenities Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {stay.amenities.map((amenity, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-700"
                        >
                          ✓ {amenity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Booking CTA */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-500 font-semibold">Squad Rate</span>
                      <div className="text-xl font-black text-slate-900">
                        ₹{stay.pricePerNight.toLocaleString("en-IN")}
                        <span className="text-xs text-slate-500 font-normal"> / night</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookStay(stay)}
                      className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-white bg-emerald-500 hover:bg-emerald-600 shadow-md shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all text-xs sm:text-sm"
                    >
                      <span>Reserve Stay</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmed E-Ticket Modal */}
      <ETicketModal
        isOpen={isModalOpen}
        ticket={selectedTicket}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
