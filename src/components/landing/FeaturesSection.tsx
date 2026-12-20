"use client";

import { useState } from "react";
import { 
  Plane, 
  Train, 
  Hotel, 
  CalendarDays, 
  Map, 
  ThumbsUp, 
  ThumbsDown, 
  Camera, 
  MapPin, 
  CreditCard, 
  QrCode, 
  MessageSquare, 
  Video, 
  CheckCircle, 
  Sparkles,
  Layers,
  ArrowRight
} from "lucide-react";

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState<"booking" | "itinerary" | "vault" | "fintech" | "chat">("itinerary");

  return (
    <section id="features" className="py-20 lg:py-28 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 text-sky-400 text-xs font-semibold border border-slate-800">
            <Layers className="w-3.5 h-3.5" />
            <span>Complete Travel Super-App Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Everything Your Travel Squad Needs In One Canvas
          </h2>
          <p className="text-slate-400 text-base">
            No more switching between 5 different apps, endless spreadsheets, or chaotic WhatsApp threads. TripTrap centralizes the entire journey.
          </p>
        </div>

        {/* Feature Interactive Navigation Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 gap-2 mb-10 no-scrollbar">
          <button
            onClick={() => setActiveTab("itinerary")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === "itinerary"
                ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span>Daily Itinerary & Maps</span>
          </button>

          <button
            onClick={() => setActiveTab("booking")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === "booking"
                ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Plane className="w-4 h-4" />
            <span>Booking Aggregator</span>
          </button>

          <button
            onClick={() => setActiveTab("vault")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === "vault"
                ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>EXIF Media Vault</span>
          </button>

          <button
            onClick={() => setActiveTab("fintech")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === "fintech"
                ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>Debt Engine & UPI</span>
          </button>

          <button
            onClick={() => setActiveTab("chat")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === "chat"
                ? "bg-sky-500 text-white shadow-lg shadow-sky-500/25"
                : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Real-Time Hub & Calls</span>
          </button>
        </div>

        {/* Feature Tab Content Display */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {activeTab === "itinerary" && (
            <div id="itinerary" className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-800">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Phase 3: The Collaborative Planner</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Drag & Drop Timeline with Democratic Upvoting
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Divide each day into intuitive time slots—<strong className="text-white">Morning, Afternoon, and Evening</strong>. Every friend in the group can propose stops or activities. Real-time upvoting ensures only agreed-upon destinations get locked into the official route.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>5km Radius Discovery:</strong> Automatically surface hidden gems, cafes, and viewpoints near any scheduled stop.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Route Mapping:</strong> Visual polyline maps connect your day’s chronological journey with live distance estimates.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Quorum Lock:</strong> Stops automatically lock when +3 group members vote in favor.</span>
                  </div>
                </div>
              </div>

              {/* Interactive Visual Preview */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
                  <span className="font-semibold text-white">Day 2 • Saturday, Oct 24</span>
                  <span className="text-sky-400">3 Stops Planned</span>
                </div>

                {/* Morning Slot */}
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800/90 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800">
                      MORNING • 08:30 AM
                    </span>
                    <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Locked</span>
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Anjuna Flea Market & Breakfast</h4>
                  <p className="text-xs text-slate-400">Local bohemian crafts, vintage vinyls, and organic iced lattes.</p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                    <span className="text-slate-400">Voting Result:</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-emerald-400 font-semibold flex items-center space-x-1">
                        <ThumbsUp className="w-3 h-3" />
                        <span>5</span>
                      </span>
                      <span className="text-slate-500 flex items-center space-x-1">
                        <ThumbsDown className="w-3 h-3" />
                        <span>0</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Afternoon Slot (Voting In Progress) */}
                <div className="p-3.5 rounded-xl bg-slate-900 border border-sky-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-sky-400 bg-sky-950/60 px-2 py-0.5 rounded border border-sky-800">
                      AFTERNOON • 02:00 PM
                    </span>
                    <span className="text-xs text-sky-300 font-semibold animate-pulse">
                      Voting Active
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">Scuba Diving at Grand Island</h4>
                  <p className="text-xs text-slate-400">Boat charter, gear rental, and underwater reef photography.</p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                    <span className="text-slate-400">Cast your vote:</span>
                    <div className="flex items-center space-x-2">
                      <button className="px-2.5 py-1 rounded-md bg-emerald-950 text-emerald-300 hover:bg-emerald-900 text-xs font-semibold flex items-center space-x-1">
                        <ThumbsUp className="w-3 h-3" />
                        <span>+4</span>
                      </button>
                      <button className="px-2.5 py-1 rounded-md bg-rose-950 text-rose-300 hover:bg-rose-900 text-xs font-semibold flex items-center space-x-1">
                        <ThumbsDown className="w-3 h-3" />
                        <span>-1</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "booking" && (
            <div id="booking" className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-sky-950 text-sky-400 text-xs font-semibold border border-sky-800">
                  <Plane className="w-3.5 h-3.5" />
                  <span>Phase 2: Booking Aggregator</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Multi-Modal Transit & Stays Aggregator
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Search Flights, IRCTC Trains, and Hotels simultaneously with our unified search interface. Add confirmed tickets directly to the group timeline with automatic passenger sync.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>Flight Search:</strong> Compares IndiGo, Air India, and Akasa with seat class and baggage options.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>IRCTC Railway Integration:</strong> Real-time seat availability for Vande Bharat, Rajdhani, and express lines.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                    <span><strong>Hotel & Villa Aggregator:</strong> Split booking confirmations and pool stay deposits instantly.</span>
                  </div>
                </div>
              </div>

              {/* Booking Card UI Mock */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
                  <span className="font-semibold text-white">Flight Search: DEL → GOI</span>
                  <span className="text-sky-400 font-mono">Fri, 23 Oct • 6 Travellers</span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 rounded bg-indigo-600/30 text-indigo-400 flex items-center justify-center font-bold text-xs">
                        6E
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">IndiGo 6E-241</h4>
                        <p className="text-[11px] text-slate-400">Non-stop • 2h 30m</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-bold text-white">₹4,750</span>
                      <p className="text-[10px] text-slate-400">per person</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
                    <span className="text-slate-300 font-medium">06:45 AM (DEL) → 09:15 AM (GOI)</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-medium text-[10px]">
                      Best Price
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-7 h-7 rounded bg-rose-600/30 text-rose-400 flex items-center justify-center font-bold text-xs">
                        AI
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Air India AI-883</h4>
                        <p className="text-[11px] text-slate-400">Non-stop • 2h 25m</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-bold text-white">₹5,120</span>
                      <p className="text-[10px] text-slate-400">per person</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
                    <span className="text-slate-300 font-medium">11:15 AM (DEL) → 01:40 PM (GOI)</span>
                    <span className="text-slate-400 text-[10px]">Meals Included</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "vault" && (
            <div id="vault" className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-amber-950 text-amber-400 text-xs font-semibold border border-amber-800">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Phase 4: Shared Media Vault</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Intelligent EXIF Masonry Gallery
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Never beg friends for high-res trip photos again. Uploads are compressed directly inside the browser using client-side compression before transmission, saving bandwidth and cloud storage costs.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>Zero Latency Client Compression:</strong> Compresses 12MB phone camera raw files to ~800KB before uploading.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>EXIF GPS & Timestamp Extraction:</strong> Automatically extracts geo-coordinates and matches photos to the specific Day and Location stop on the itinerary.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span><strong>6-Digit Access Gating:</strong> Vault is cryptographically scoped to the trip’s group code members only.</span>
                  </div>
                </div>
              </div>

              {/* Photo Card Preview */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
                  <span className="font-semibold text-white">Vault Stream (142 Photos)</span>
                  <span className="text-amber-400 font-mono">Auto-Organized by EXIF</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative group">
                    <div className="h-32 bg-gradient-to-tr from-sky-800 to-indigo-900 flex items-center justify-center text-3xl">
                      🌊
                    </div>
                    <div className="p-2.5">
                      <span className="text-[10px] font-bold text-sky-400 bg-sky-950 px-1.5 py-0.5 rounded">
                        Day 1 • 15.4989° N, 73.7732° E
                      </span>
                      <p className="text-xs font-semibold text-white mt-1">Aguada Cliff Sunset</p>
                      <p className="text-[10px] text-slate-400">Compressed: 11.2MB → 640KB</p>
                    </div>
                  </div>

                  <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative group">
                    <div className="h-32 bg-gradient-to-tr from-amber-700 to-rose-900 flex items-center justify-center text-3xl">
                      🍹
                    </div>
                    <div className="p-2.5">
                      <span className="text-[10px] font-bold text-amber-400 bg-amber-950 px-1.5 py-0.5 rounded">
                        Day 2 • 15.5818° N, 73.7437° E
                      </span>
                      <p className="text-xs font-semibold text-white mt-1">Anjuna Beach Shack</p>
                      <p className="text-[10px] text-slate-400">Compressed: 9.8MB → 512KB</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "fintech" && (
            <div id="fintech" className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-coral-950 text-coral-400 text-xs font-semibold border border-coral-800">
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Phase 5: Fintech & Debt Simplifier</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Greedy Debt Minimization & Dynamic UPI QR
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Log group dinners, rental cabs, and fuel in seconds. Our algorithm simplifies complicated webs of who-owes-who into the minimal number of direct settlements.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-coral-400 shrink-0 mt-0.5" />
                    <span><strong>Graph Simplification:</strong> Reduces 20 criss-cross debts between 6 people into just 3 clean settlements.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-coral-400 shrink-0 mt-0.5" />
                    <span><strong>Instant Dynamic UPI QR:</strong> Pay directly via Google Pay, PhonePe, or Paytm with pre-filled amounts and VPA.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-coral-400 shrink-0 mt-0.5" />
                    <span><strong>Razorpay Mock Integration:</strong> Test instant payment callbacks and mark splits as paid in real-time.</span>
                  </div>
                </div>
              </div>

              {/* Settlement Preview */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
                  <span className="font-semibold text-white">Suggested Minimal Settlements</span>
                  <span className="text-emerald-400 font-semibold">Saved 7 Transactions</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-sm font-semibold text-white">
                      <span>Rohan</span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                      <span>Amitabha</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">Seafood Dinner + Scuba Split</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-emerald-400">₹1,450</span>
                    <button className="mt-1 block text-[11px] px-2.5 py-1 rounded bg-sky-500 hover:bg-sky-400 text-white font-medium">
                      Scan UPI QR
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-sm font-semibold text-white">
                      <span>Priya</span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                      <span>Amitabha</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">Airport Taxi split</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold text-emerald-400">₹620</span>
                    <button className="mt-1 block text-[11px] px-2.5 py-1 rounded bg-sky-500 hover:bg-sky-400 text-white font-medium">
                      Scan UPI QR
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "chat" && (
            <div id="chat" className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-purple-950 text-purple-400 text-xs font-semibold border border-purple-800">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Phase 6: Real-Time Hub & Calls</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  Real-Time Socket Hub & Floating Group Calls
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Stay connected without leaving the trip workspace. Text your group, receive instant system alerts when stops are upvoted or expenses are settled, and launch floating video calls.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Live System Alerts:</strong> Automated notices when someone adds an itinerary stop or settles a bill.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Floating Video PiP:</strong> Browse the itinerary, voting cards, or maps while on a group call with WebRTC.</span>
                  </div>
                  <div className="flex items-start space-x-3 text-sm text-slate-300">
                    <CheckCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <span><strong>Group Code Scoped:</strong> Private WebSocket rooms isolated to members holding the 6-digit key.</span>
                  </div>
                </div>
              </div>

              {/* Chat & Floating Video Mock */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-400">
                  <span className="font-semibold text-white">Squad Chat (Room #GOA789)</span>
                  <span className="flex items-center space-x-1.5 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>5 Online</span>
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  {/* System Alert */}
                  <div className="p-2 rounded-lg bg-sky-950/60 border border-sky-800/60 text-sky-300 text-center text-[11px]">
                    ⚡ System: <strong>Aarav</strong> upvoted <strong>Fort Aguada Lighthouse</strong> (+6 votes, locked in)
                  </div>

                  {/* User message */}
                  <div className="flex items-start space-x-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-[10px]">
                      PR
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200">
                      <span className="font-semibold text-white text-[11px] block">Priya</span>
                      I just booked our morning flight on IndiGo! Added the reference code to the transit tab.
                    </div>
                  </div>

                  {/* Floating Video Call Pill */}
                  <div className="p-3 rounded-xl bg-gradient-to-r from-purple-900/60 to-indigo-900/60 border border-purple-700/60 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Video className="w-4 h-4 text-purple-300" />
                      <span className="text-xs font-semibold text-white">Active Squad Call (3 participants)</span>
                    </div>
                    <button className="px-3 py-1 rounded bg-purple-500 hover:bg-purple-400 text-white font-semibold text-xs transition-colors">
                      Join Call
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
