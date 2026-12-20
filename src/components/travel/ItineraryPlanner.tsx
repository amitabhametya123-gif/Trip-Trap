"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  CalendarDays, 
  MapPin, 
  Clock, 
  ThumbsUp, 
  ThumbsDown, 
  Plus, 
  CheckCircle2, 
  Sun, 
  Sparkles, 
  Navigation, 
  X
} from "lucide-react";

export interface ActivityStop {
  id: string;
  dayNumber: number;
  timeSlot: "MORNING" | "AFTERNOON" | "EVENING" | "NIGHT";
  time: string;
  title: string;
  category: "Beach" | "Culture" | "Adventure" | "Dining" | "Nightlife";
  description: string;
  location: string;
  imageUrl: string;
  estimatedCost: number;
  votes: number;
  userVote?: "UP" | "DOWN";
  isLocked: boolean;
  distanceFromPrev?: string;
}

const INITIAL_STOPS: ActivityStop[] = [
  // Day 1
  {
    id: "act-1",
    dayNumber: 1,
    timeSlot: "MORNING",
    time: "09:30 AM",
    title: "Fort Aguada Lighthouse & Ramparts",
    category: "Culture",
    description: "17th-century Portuguese fortress overlooking Sinquerim beach. Panoramic Arabian sea cliff vantage with ocean breeze.",
    location: "Candolim, Goa (15.4925° N, 73.7736° E)",
    imageUrl: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=800&auto=format&fit=crop",
    estimatedCost: 300,
    votes: 6,
    isLocked: true,
  },
  {
    id: "act-2",
    dayNumber: 1,
    timeSlot: "AFTERNOON",
    time: "01:30 PM",
    title: "Fisherman's Wharf Seafood Feast",
    category: "Dining",
    description: "Riverside Goan culinary heaven with butter garlic tiger prawns, fish curry rice, and fresh coconut feni.",
    location: "Cavelossim Riverfront",
    imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
    estimatedCost: 1200,
    votes: 5,
    isLocked: false,
    distanceFromPrev: "14 km (25 mins ride)",
  },
  {
    id: "act-3",
    dayNumber: 1,
    timeSlot: "EVENING",
    time: "05:15 PM",
    title: "Sunset Catamaran Sailing & Dolphin Spotting",
    category: "Adventure",
    description: "Private twin-hull catamaran charter along the Mandovi estuary into the open sea for golden hour drinks and dolphin watching.",
    location: "Panjim Jetty / Mandovi Bay",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    estimatedCost: 1800,
    votes: 8,
    isLocked: true,
    distanceFromPrev: "8 km (15 mins ride)",
  },
  {
    id: "act-4",
    dayNumber: 1,
    timeSlot: "NIGHT",
    time: "09:00 PM",
    title: "Curlies Beach Shack & Acoustic Fire Show",
    category: "Nightlife",
    description: "Iconic South Anjuna shorefront shack with seaside loungers, woodfired pizzas, and live beach fire dancers.",
    location: "Anjuna Beachfront",
    imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop",
    estimatedCost: 1500,
    votes: 4,
    isLocked: false,
    distanceFromPrev: "18 km (35 mins ride)",
  },

  // Day 2
  {
    id: "act-5",
    dayNumber: 2,
    timeSlot: "MORNING",
    time: "08:30 AM",
    title: "Grande Island Scuba Diving & Coral Exploration",
    category: "Adventure",
    description: "Speedboat excursion to Grande Island with PADI instructors. Dive among parrotfish, coral reefs, and WWII shipwrecks.",
    location: "Grande Island, South Goa",
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop",
    estimatedCost: 3500,
    votes: 7,
    isLocked: true,
  },
  {
    id: "act-6",
    dayNumber: 2,
    timeSlot: "AFTERNOON",
    time: "02:00 PM",
    title: "Fontainhas Latin Quarter Walking Tour",
    category: "Culture",
    description: "Wander through UNESCO-recognized heritage lanes with yellow and blue Portuguese mansions, art galleries, and bakeries.",
    location: "Fontainhas, Panjim",
    imageUrl: "https://images.unsplash.com/photo-1582650625119-3a31f841807d?q=80&w=800&auto=format&fit=crop",
    estimatedCost: 400,
    votes: 5,
    isLocked: false,
    distanceFromPrev: "22 km (40 mins ride)",
  },

  // Day 3
  {
    id: "act-7",
    dayNumber: 3,
    timeSlot: "MORNING",
    time: "09:00 AM",
    title: "Dudhsagar Waterfalls Trek & Jeep Safari",
    category: "Adventure",
    description: "4x4 jungle safari across Bhagwan Mahavir Wildlife Sanctuary to India's towering 4-tiered waterfall cascade.",
    location: "Mollem National Park",
    imageUrl: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=800&auto=format&fit=crop",
    estimatedCost: 2200,
    votes: 9,
    isLocked: true,
  },
];

export default function ItineraryPlanner() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [stops, setStops] = useState<ActivityStop[]>(INITIAL_STOPS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New activity form
  const [newTitle, setNewTitle] = useState("");
  const [newSlot, setNewSlot] = useState<"MORNING" | "AFTERNOON" | "EVENING" | "NIGHT">("AFTERNOON");
  const [newTime, setNewTime] = useState("03:30 PM");
  const [newCategory, setNewCategory] = useState<"Beach" | "Culture" | "Adventure" | "Dining" | "Nightlife">("Beach");
  const [newDesc, setNewDesc] = useState("");
  const [newLocation, setNewLocation] = useState("Vagator Beach, Goa");
  const [newCost, setNewCost] = useState("800");

  const currentDayStops = stops.filter((s) => s.dayNumber === selectedDay);

  const handleVote = (id: string, type: "UP" | "DOWN") => {
    setStops((prev) =>
      prev.map((stop) => {
        if (stop.id !== id) return stop;
        if (stop.userVote === type) {
          return {
            ...stop,
            votes: type === "UP" ? stop.votes - 1 : stop.votes + 1,
            userVote: undefined,
          };
        }
        const delta = stop.userVote ? (type === "UP" ? 2 : -2) : type === "UP" ? 1 : -1;
        const newVotes = stop.votes + delta;
        return {
          ...stop,
          votes: newVotes,
          userVote: type,
          isLocked: newVotes >= 6,
        };
      })
    );
  };

  const handleAddStop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newStop: ActivityStop = {
      id: `act-${Date.now()}`,
      dayNumber: selectedDay,
      timeSlot: newSlot,
      time: newTime,
      title: newTitle,
      category: newCategory,
      description: newDesc || "Squad planned activity with live voting.",
      location: newLocation,
      imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=800&auto=format&fit=crop",
      estimatedCost: Number(newCost) || 500,
      votes: 1,
      userVote: "UP",
      isLocked: false,
      distanceFromPrev: "Local area transit",
    };

    setStops([...stops, newStop]);
    setNewTitle("");
    setNewDesc("");
    setIsAddModalOpen(false);
  };

  return (
    <section id="itinerary-planner-section" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Live Weather Widget */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-10 gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Collaborative Squad Timeline & Democratic Voting</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Day-by-Day Interactive Itinerary
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Vote on activities, auto-lock squad favorites when they hit 6+ upvotes, and compute transit distance in real-time.
            </p>
          </div>

          {/* Live Destination Weather Card */}
          <div className="flex items-center space-x-4 p-4 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600">
              <Sun className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-slate-900">28°C</span>
                <span className="text-xs font-bold text-emerald-600">Goa Weather</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Sunny • UV Index 6 • Sunset 06:12 PM</p>
            </div>
          </div>
        </div>

        {/* Day Selector Pills & Add Stop CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
            {[1, 2, 3, 4].map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap ${
                  selectedDay === day
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20 scale-105"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200"
                }`}
              >
                <CalendarDays className="w-4 h-4" />
                <span>Day 0{day}</span>
                <span className="text-[11px] opacity-80">
                  ({stops.filter((s) => s.dayNumber === day).length} stops)
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all shadow-xs hover:scale-105 self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 text-sky-500" />
            <span>Add Custom Stop to Day {selectedDay}</span>
          </button>
        </div>

        {/* Timeline Activities List */}
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 sm:before:left-7 before:w-0.5 before:bg-slate-200 before:z-0">
          {currentDayStops.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <p className="text-slate-500 text-sm">No stops scheduled for Day {selectedDay} yet.</p>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="mt-3 text-sky-600 text-xs font-bold hover:underline"
              >
                + Add the first squad activity
              </button>
            </div>
          ) : (
            currentDayStops.map((stop, index) => (
              <div key={stop.id} className="relative z-10 pl-12 sm:pl-16 group">
                {/* Timeline node icon */}
                <div
                  className={`absolute left-2.5 sm:left-4.5 top-5 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${
                    stop.isLocked
                      ? "bg-emerald-500 text-white ring-4 ring-emerald-100"
                      : "bg-white text-slate-700 border-2 border-slate-300"
                  }`}
                >
                  {stop.isLocked ? "✓" : index + 1}
                </div>

                {/* Distance pill from previous stop if applicable */}
                {stop.distanceFromPrev && (
                  <div className="mb-3 -mt-2 inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 shadow-xs">
                    <Navigation className="w-3 h-3 text-sky-500" />
                    <span>{stop.distanceFromPrev}</span>
                  </div>
                )}

                {/* Stop Card */}
                <div className="bg-white rounded-3xl border border-slate-200 hover:border-slate-300 p-5 sm:p-6 transition-all hover:shadow-xl shadow-xs">
                  <div className="flex flex-col md:flex-row gap-5">
                    {/* Activity Real Photo */}
                    <div className="relative w-full md:w-56 h-44 rounded-2xl overflow-hidden flex-shrink-0">
                      <Image
                        src={stop.imageUrl}
                        alt={stop.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 220px"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-black/60 text-white backdrop-blur-md uppercase">
                          {stop.timeSlot}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold text-sky-600 flex items-center space-x-1">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{stop.time}</span>
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700">
                              {stop.category}
                            </span>
                          </div>

                          {stop.isLocked && (
                            <span className="inline-flex items-center space-x-1 text-emerald-700 text-xs font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Locked In by Squad</span>
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                          {stop.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                          {stop.description}
                        </p>

                        <div className="flex items-center space-x-1 text-xs text-slate-500 mt-2 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{stop.location}</span>
                        </div>
                      </div>

                      {/* Bottom Strip: Cost + Squad Voting */}
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center space-x-1.5 text-xs">
                          <span className="text-slate-500 font-medium">Est. Squad Cost:</span>
                          <span className="font-black text-emerald-600 text-sm">
                            ₹{stop.estimatedCost.toLocaleString("en-IN")}
                          </span>
                          <span className="text-slate-400 text-[11px]">/ person</span>
                        </div>

                        {/* Interactive Voting Controls */}
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-500 mr-1 hidden sm:inline font-medium">Squad Vote:</span>

                          <button
                            onClick={() => handleVote(stop.id, "UP")}
                            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                              stop.userVote === "UP"
                                ? "bg-emerald-500 text-white shadow-sm"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            <span>+{stop.votes}</span>
                          </button>

                          <button
                            onClick={() => handleVote(stop.id, "DOWN")}
                            className={`flex items-center space-x-1 p-1.5 rounded-xl text-xs font-bold transition-all ${
                              stop.userVote === "DOWN"
                                ? "bg-rose-500 text-white"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-500"
                            }`}
                          >
                            <ThumbsDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Custom Activity Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 p-6 shadow-2xl text-slate-800">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-1">Add Activity to Day 0{selectedDay}</h3>
            <p className="text-xs text-slate-500 mb-4">Suggest a spot for your squad to vote on.</p>

            <form onSubmit={handleAddStop} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Activity Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Scuba Diving at Palolem or Sunset Cafe"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                  <select
                    value={newSlot}
                    onChange={(e) => setNewSlot(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                  >
                    <option value="MORNING">Morning</option>
                    <option value="AFTERNOON">Afternoon</option>
                    <option value="EVENING">Evening</option>
                    <option value="NIGHT">Night</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Exact Time</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="e.g. 04:00 PM"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                  >
                    <option value="Beach">Beach</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Culture">Culture</option>
                    <option value="Dining">Dining</option>
                    <option value="Nightlife">Nightlife</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cost / Person (₹)</label>
                  <input
                    type="number"
                    value={newCost}
                    onChange={(e) => setNewCost(e.target.value)}
                    placeholder="800"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Location Details</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g. Vagator Beach, North Goa"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Quick Description</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="What makes this spot fun for the squad?"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 rounded-xl shadow-sm"
                >
                  Save Activity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
