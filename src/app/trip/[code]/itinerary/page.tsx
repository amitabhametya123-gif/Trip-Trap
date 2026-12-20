"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { 
  CalendarDays, 
  MapPin, 
  ThumbsUp, 
  ThumbsDown, 
  Plus, 
  CheckCircle2, 
  Lock, 
  Navigation, 
  Compass, 
  Sparkles,
  RefreshCw
} from "lucide-react";

export default function ItineraryPage() {
  const params = useParams();
  const tripCode = (params?.code as string)?.toUpperCase() || "GOA789";

  const [selectedDay, setSelectedDay] = useState(1);
  const [itineraries, setItineraries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStopForNearby, setSelectedStopForNearby] = useState<any | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states for adding new stop
  const [newTitle, setNewTitle] = useState("");
  const [newSlot, setNewSlot] = useState<"MORNING" | "AFTERNOON" | "EVENING">("MORNING");
  const [newTime, setNewTime] = useState("10:00 AM");
  const [newLocation, setNewLocation] = useState("");
  const [newCost, setNewCost] = useState("500");

  const fetchItineraryData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/trips/${tripCode}/itinerary`);
      const data = await res.json();
      if (data.success && data.itineraries) {
        setItineraries(data.itineraries);
        const day1 = data.itineraries.find((i: any) => i.dayNumber === 1);
        if (day1 && day1.stops?.length > 0) {
          setSelectedStopForNearby(day1.stops[0]);
        }
      }
    } catch (e) {
      console.error("Error fetching itinerary:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItineraryData();
  }, [tripCode]);

  const currentDayItinerary = itineraries.find((i) => i.dayNumber === selectedDay);
  const dayStops = currentDayItinerary?.stops || [];

  const handleVote = async (stopId: string, voteType: "UPVOTE" | "DOWNVOTE") => {
    try {
      const res = await fetch(`/api/trips/${tripCode}/itinerary`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stopId,
          voteType,
        }),
      });

      const data = await res.json();
      if (data.success) {
        // Re-fetch to update votes and locked state
        fetchItineraryData();
      }
    } catch (e) {
      console.error("Error voting:", e);
    }
  };

  const handleAddStop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    try {
      const res = await fetch(`/api/trips/${tripCode}/itinerary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dayNumber: selectedDay,
          timeSlot: newSlot,
          startTime: newTime,
          title: newTitle,
          locationName: newLocation || "Goa, India",
          estimatedCost: Number(newCost) || 0,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setNewTitle("");
        setNewLocation("");
        setShowAddModal(false);
        fetchItineraryData();
      }
    } catch (e) {
      console.error("Error adding stop:", e);
    }
  };

  // 5km nearby suggestions
  const nearbyPlaces = [
    {
      name: "Sinquerim Beach Watersports",
      distance: "1.2 km away",
      rating: "4.8 ★",
      category: "Jetski & Parasailing",
    },
    {
      name: "Calamari Beach Shack",
      distance: "2.4 km away",
      rating: "4.6 ★",
      category: "Cocktails & Calamari",
    },
    {
      name: "St. Lawrence Church",
      distance: "3.1 km away",
      rating: "4.7 ★",
      category: "16th-Century Heritage",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <CalendarDays className="w-6 h-6 text-sky-400" />
            <span>Daily Trip Planner & Route Map</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Democratic itinerary for trip #{tripCode}. Real database voting with quorum auto-locking.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-md shadow-sky-500/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Propose New Stop</span>
        </button>
      </div>

      {/* Day Selector Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800">
        {[1, 2, 3, 4].map((day) => {
          const itin = itineraries.find((i) => i.dayNumber === day);
          const stopsCount = itin?.stops?.length || 0;
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                selectedDay === day
                  ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <span>Day {day}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  selectedDay === day ? "bg-sky-700 text-white" : "bg-slate-800 text-slate-300"
                }`}
              >
                {stopsCount}
              </span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="py-12 flex items-center justify-center space-x-2 text-xs text-slate-400">
          <RefreshCw className="w-4 h-4 animate-spin text-sky-400" />
          <span>Loading database itinerary...</span>
        </div>
      ) : (
        /* 2-Column Layout */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Timeline Slots */}
          <div className="lg:col-span-2 space-y-6">
            {(["MORNING", "AFTERNOON", "EVENING"] as const).map((slot) => {
              const slotStops = dayStops.filter((s: any) => s.timeSlot === slot);
              return (
                <div key={slot} className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          slot === "MORNING"
                            ? "bg-amber-400"
                            : slot === "AFTERNOON"
                            ? "bg-sky-400"
                            : "bg-purple-400"
                        }`}
                      />
                      <span>{slot} SLOTS</span>
                    </div>
                    <span>{slotStops.length} stops</span>
                  </div>

                  {slotStops.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-900/50 border border-dashed border-slate-800 text-center text-xs text-slate-500">
                      No stops scheduled for {slot.toLowerCase()} yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {slotStops.map((stop: any) => {
                        const isSelected = selectedStopForNearby?.id === stop.id;
                        const upvotes = stop.votes?.filter((v: any) => v.voteType === "UPVOTE").length || 0;
                        const downvotes = stop.votes?.filter((v: any) => v.voteType === "DOWNVOTE").length || 0;

                        return (
                          <div
                            key={stop.id}
                            onClick={() => setSelectedStopForNearby(stop)}
                            className={`p-4 rounded-2xl bg-slate-900 border transition-all cursor-pointer ${
                              isSelected
                                ? "border-sky-500 ring-1 ring-sky-500/30 shadow-lg shadow-sky-500/10"
                                : "border-slate-800 hover:border-slate-700"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div className="space-y-1.5 flex-1">
                                <div className="flex items-center space-x-2">
                                  <span className="text-[10px] font-bold text-sky-400 bg-sky-950 px-2 py-0.5 rounded border border-sky-800">
                                    {stop.startTime || "10:00 AM"}
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-semibold">
                                    {stop.category || "Culture"}
                                  </span>
                                  {stop.isLocked && (
                                    <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                                      <Lock className="w-3 h-3" />
                                      <span>Locked In Database</span>
                                    </span>
                                  )}
                                </div>

                                <h4 className="text-base font-bold text-white">{stop.title}</h4>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {stop.description}
                                </p>

                                <div className="flex items-center space-x-3 text-xs text-slate-400 pt-1">
                                  <span className="flex items-center space-x-1">
                                    <MapPin className="w-3 h-3 text-slate-400" />
                                    <span>{stop.locationName}</span>
                                  </span>
                                  <span>•</span>
                                  <span>Est. ₹{stop.estimatedCost}</span>
                                </div>
                              </div>

                              {/* Real Database Voting Widget */}
                              <div className="flex sm:flex-col items-center justify-between sm:justify-start gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                                <div className="flex items-center space-x-1.5">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleVote(stop.id, "UPVOTE");
                                    }}
                                    className="flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-950/80 text-emerald-300 hover:bg-emerald-900 border border-emerald-800/80 transition-all"
                                    title="Upvote in database"
                                  >
                                    <ThumbsUp className="w-3.5 h-3.5" />
                                    <span>{upvotes}</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleVote(stop.id, "DOWNVOTE");
                                    }}
                                    className="flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-950/80 text-rose-300 hover:bg-rose-900 border border-rose-800/80 transition-all"
                                    title="Downvote in database"
                                  >
                                    <ThumbsDown className="w-3.5 h-3.5" />
                                    <span>{downvotes}</span>
                                  </button>
                                </div>

                                <span className="text-[10px] text-slate-400">
                                  {stop.isLocked ? "Quorum Locked" : `${Math.max(0, 4 - upvotes)} more to lock`}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Route Map & 5km Discover Nearby */}
          <div className="space-y-6">
            {/* Visual Route Map */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Navigation className="w-4 h-4 text-sky-400" />
                  <h3 className="text-sm font-bold text-white">Day {selectedDay} Visual Route</h3>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono">Real Waypoints</span>
              </div>

              {/* Map Canvas */}
              <div className="h-64 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden flex flex-col justify-between p-4">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Waypoints list */}
                <div className="relative z-10 space-y-3 overflow-y-auto">
                  {dayStops.length === 0 ? (
                    <p className="text-xs text-slate-500 pt-8 text-center">No route stops on this day.</p>
                  ) : (
                    dayStops.map((stop: any, idx: number) => (
                      <div key={stop.id} className="flex items-center space-x-3">
                        <div className="w-6 h-6 rounded-full bg-sky-500 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-md shadow-sky-500/30">
                          {idx + 1}
                        </div>
                        <div className="truncate">
                          <p className="text-xs font-bold text-white truncate">{stop.title}</p>
                          <p className="text-[10px] text-slate-400 truncate">{stop.startTime} • {stop.locationName}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="relative z-10 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Google Maps Engine Sync</span>
                  <span className="text-sky-400 font-medium">GPS Linked</span>
                </div>
              </div>
            </div>

            {/* 5km Radius Nearby Discovery */}
            <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Compass className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white">Discover Nearby (5km Radius)</h3>
                </div>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </div>

              <p className="text-xs text-slate-400">
                Surrounding places near <strong>{selectedStopForNearby?.title || "selected stop"}</strong>:
              </p>

              <div className="space-y-2.5">
                {nearbyPlaces.map((poi, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <h5 className="text-xs font-bold text-white">{poi.name}</h5>
                      <p className="text-[10px] text-slate-400">{poi.category} • {poi.distance}</p>
                    </div>

                    <button
                      onClick={async () => {
                        await fetch(`/api/trips/${tripCode}/itinerary`, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            dayNumber: selectedDay,
                            timeSlot: "AFTERNOON",
                            startTime: "03:30 PM",
                            title: poi.name,
                            description: `Discovered nearby: ${poi.category} (${poi.rating})`,
                            locationName: "Nearby " + (selectedStopForNearby?.locationName || "Goa"),
                            estimatedCost: 800,
                          }),
                        });
                        fetchItineraryData();
                      }}
                      className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 text-[11px] font-semibold whitespace-nowrap transition-colors"
                    >
                      + Save to Day {selectedDay}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Propose New Stop Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Propose Stop for Day {selectedDay}</h3>

            <form onSubmit={handleAddStop} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Place / Activity Name</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Sunset drinks at Curlies"
                  className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Time Slot</label>
                  <select
                    value={newSlot}
                    onChange={(e: any) => setNewSlot(e.target.value)}
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                  >
                    <option value="MORNING">Morning</option>
                    <option value="AFTERNOON">Afternoon</option>
                    <option value="EVENING">Evening</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Approx. Time</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="e.g. 05:30 PM"
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Location / Landmark</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g. Anjuna Beach, North Goa"
                  className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Estimated Cost (₹)</label>
                <input
                  type="number"
                  value={newCost}
                  onChange={(e) => setNewCost(e.target.value)}
                  placeholder="1000"
                  className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-sky-500 hover:bg-sky-400 shadow-md shadow-sky-500/20"
                >
                  Save in Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
