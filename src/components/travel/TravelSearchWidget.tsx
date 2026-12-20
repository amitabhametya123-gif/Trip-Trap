"use client";

import { useState } from "react";
import { 
  Plane, 
  Hotel, 
  Train, 
  CalendarDays, 
  Users, 
  Search, 
  MapPin, 
  ArrowRightLeft, 
  KeyRound, 
  Compass, 
  Sparkles, 
  Calendar,
  ShieldCheck
} from "lucide-react";

interface TravelSearchWidgetProps {
  onSearchFlights?: (params: { origin: string; destination: string; date: string; passengers: number }) => void;
  onSearchTrains?: (params: { fromStation: string; toStation: string; date: string; quota: string; trainClass: string }) => void;
  onSearchHotels?: (params: { location: string; checkIn: string; checkOut: string; guests: number }) => void;
  onEnterTripCode?: (code: string) => void;
  onOpenCreateTrip?: () => void;
}

export default function TravelSearchWidget({
  onSearchFlights,
  onSearchTrains,
  onSearchHotels,
  onEnterTripCode,
  onOpenCreateTrip,
}: TravelSearchWidgetProps) {
  const [activeTab, setActiveTab] = useState<"TRAINS" | "FLIGHTS" | "STAYS" | "ITINERARIES" | "TRIP_CODE">("TRAINS");

  // Train search states
  const [trainFrom, setTrainFrom] = useState("CSMT - Mumbai CSMT");
  const [trainTo, setTrainTo] = useState("MAO - Madgaon Junction (Goa)");
  const [trainDate, setTrainDate] = useState("2026-10-23");
  const [trainQuota, setTrainQuota] = useState("GN - General");
  const [trainClass, setTrainClass] = useState("ALL - All Classes");

  // Flight search states
  const [flightOrigin, setFlightOrigin] = useState("New Delhi (DEL)");
  const [flightDestination, setFlightDestination] = useState("Goa (GOI)");
  const [flightDate, setFlightDate] = useState("2026-10-23");
  const [passengers, setPassengers] = useState(5);

  // Hotel search states
  const [hotelLocation, setHotelLocation] = useState("Goa, India");
  const [checkIn, setCheckIn] = useState("2026-10-23");
  const [checkOut, setCheckOut] = useState("2026-10-27");
  const [guests, setGuests] = useState(5);

  // Trip code state
  const [tripCodeInput, setTripCodeInput] = useState("");

  const swapTrainStations = () => {
    const temp = trainFrom;
    setTrainFrom(trainTo);
    setTrainTo(temp);
  };

  const swapFlightAirports = () => {
    const temp = flightOrigin;
    setFlightOrigin(flightDestination);
    setFlightDestination(temp);
  };

  const handleTrainSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchTrains) {
      onSearchTrains({
        fromStation: trainFrom,
        toStation: trainTo,
        date: trainDate,
        quota: trainQuota,
        trainClass,
      });
    }
    const element = document.getElementById("booking-engine-section");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleFlightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchFlights) {
      onSearchFlights({
        origin: flightOrigin,
        destination: flightDestination,
        date: flightDate,
        passengers,
      });
    }
    const element = document.getElementById("booking-engine-section");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleHotelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchHotels) {
      onSearchHotels({
        location: hotelLocation,
        checkIn,
        checkOut,
        guests,
      });
    }
    const element = document.getElementById("booking-engine-section");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = tripCodeInput.trim().toUpperCase() || "GOA789";
    if (onEnterTripCode) {
      onEnterTripCode(clean);
    } else {
      window.location.href = `/trip/${clean}`;
    }
  };

  return (
    <div className="relative -mt-14 sm:-mt-16 z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Widget Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-5 sm:p-7 transition-all text-slate-800">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto pb-3 mb-5 border-b border-slate-100 no-scrollbar">
          <button
            onClick={() => setActiveTab("TRAINS")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "TRAINS"
                ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md shadow-orange-500/20"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Train className="w-4 h-4" />
            <span>IRCTC Trains</span>
          </button>

          <button
            onClick={() => setActiveTab("FLIGHTS")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "FLIGHTS"
                ? "bg-sky-500 text-white shadow-md shadow-sky-500/20"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Plane className="w-4 h-4" />
            <span>Flights & IRCTC Air</span>
          </button>

          <button
            onClick={() => setActiveTab("STAYS")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "STAYS"
                ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <Hotel className="w-4 h-4" />
            <span>Hotels & Villas</span>
          </button>

          <button
            onClick={() => setActiveTab("ITINERARIES")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "ITINERARIES"
                ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/20"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span>Squad Itineraries</span>
          </button>

          <button
            onClick={() => setActiveTab("TRIP_CODE")}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === "TRIP_CODE"
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/20"
                : "text-amber-600 hover:text-amber-700 hover:bg-amber-50"
            }`}
          >
            <KeyRound className="w-4 h-4" />
            <span>6-Digit Trip Space</span>
          </button>
        </div>

        {/* Tab 1: IRCTC Trains Form */}
        {activeTab === "TRAINS" && (
          <form onSubmit={handleTrainSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Origin Station */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-orange-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  From Station
                </label>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-orange-600 flex-shrink-0" />
                  <input
                    type="text"
                    value={trainFrom}
                    onChange={(e) => setTrainFrom(e.target.value)}
                    placeholder="Station Name / Code (e.g. CSMT)"
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Destination Station with swap */}
              <div className="relative p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-orange-500 focus-within:bg-white transition-all">
                <button
                  type="button"
                  onClick={swapTrainStations}
                  title="Swap Stations"
                  className="absolute -left-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white hover:bg-orange-500 border border-slate-300 text-slate-600 hover:text-white flex items-center justify-center transition-all shadow-md hidden sm:flex"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                </button>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  To Station
                </label>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <input
                    type="text"
                    value={trainTo}
                    onChange={(e) => setTrainTo(e.target.value)}
                    placeholder="Station (e.g. MAO, NDLS)"
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Journey Date */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-orange-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Journey Date
                </label>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-orange-600 flex-shrink-0" />
                  <input
                    type="date"
                    value={trainDate}
                    onChange={(e) => setTrainDate(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Quota & Class */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-orange-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Class & Quota
                </label>
                <div className="flex items-center space-x-2">
                  <Train className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                  <select
                    value={trainQuota}
                    onChange={(e) => setTrainQuota(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value="GN - General">General Quota (GN)</option>
                    <option value="TQ - Tatkal">Tatkal Quota (TQ)</option>
                    <option value="PT - Premium Tatkal">Premium Tatkal (PT)</option>
                    <option value="LD - Ladies">Ladies Quota (LD)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Quick Station Chips + Search Button */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar w-full sm:w-auto text-xs text-slate-500">
                <span className="font-bold text-slate-700">Popular Routes:</span>
                {[
                  { name: "Vande Bharat (CSMT → MAO)", from: "CSMT - Mumbai", to: "MAO - Madgaon (Goa)" },
                  { name: "Rajdhani (NZM → MAO)", from: "NZM - Delhi", to: "MAO - Madgaon (Goa)" },
                  { name: "VistaDome (CSMT → MAO)", from: "CSMT - Mumbai", to: "MAO - Madgaon (Goa)" },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setTrainFrom(item.from);
                      setTrainTo(item.to);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-800 font-medium transition-colors whitespace-nowrap border border-orange-200/60"
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 shadow-md shadow-orange-500/20 transition-all hover:scale-105 active:scale-95 text-sm"
              >
                <Train className="w-4 h-4" />
                <span>Search IRCTC Trains</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 2: Flights & IRCTC Air Form */}
        {activeTab === "FLIGHTS" && (
          <form onSubmit={handleFlightSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Origin */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Flying From
                </label>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  <input
                    type="text"
                    value={flightOrigin}
                    onChange={(e) => setFlightOrigin(e.target.value)}
                    placeholder="Origin City / Airport"
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Destination with swap button */}
              <div className="relative p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <button
                  type="button"
                  onClick={swapFlightAirports}
                  title="Swap Origin & Destination"
                  className="absolute -left-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-white hover:bg-sky-500 border border-slate-300 text-slate-600 hover:text-white flex items-center justify-center transition-all shadow-md hidden sm:flex"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                </button>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Flying To
                </label>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <input
                    type="text"
                    value={flightDestination}
                    onChange={(e) => setFlightDestination(e.target.value)}
                    placeholder="Destination (e.g. Goa, Bali)"
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Departure Date
                </label>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                  <input
                    type="date"
                    value={flightDate}
                    onChange={(e) => setFlightDate(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Passengers */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Travellers & Class
                </label>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value={1}>1 Traveller (Solo)</option>
                    <option value={2}>2 Travellers (Couple)</option>
                    <option value={4}>4 Travellers (Quad)</option>
                    <option value={5}>5 Travellers (Squad)</option>
                    <option value={8}>8+ Travellers (Group)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Quick Popular Picks + Submit */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar w-full sm:w-auto text-xs text-slate-500">
                <span className="font-bold text-slate-700">Trending:</span>
                {[
                  { name: "Goa (GOI)", dest: "Goa (GOI)" },
                  { name: "Bali (DPS)", dest: "Bali (DPS)" },
                  { name: "Dubai (DXB)", dest: "Dubai (DXB)" },
                  { name: "Kyoto (KIX)", dest: "Kyoto (KIX)" },
                ].map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setFlightDestination(item.dest)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-colors whitespace-nowrap"
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 transition-all hover:scale-105 active:scale-95 text-sm"
              >
                <Search className="w-4 h-4" />
                <span>Search Live Flights</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 3: Hotels Form */}
        {activeTab === "STAYS" && (
          <form onSubmit={handleHotelSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Destination / Property
                </label>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-sky-500 flex-shrink-0" />
                  <input
                    type="text"
                    value={hotelLocation}
                    onChange={(e) => setHotelLocation(e.target.value)}
                    placeholder="Where to stay?"
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Check-In
                </label>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Check-Out
                </label>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-rose-500 flex-shrink-0" />
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 focus-within:border-sky-500 focus-within:bg-white transition-all">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Guests & Rooms
                </label>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-amber-500 flex-shrink-0" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-transparent text-sm text-slate-900 font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value={2}>2 Guests • 1 Room</option>
                    <option value={4}>4 Guests • 2 Rooms</option>
                    <option value={5}>5 Guests • Private Villa</option>
                    <option value={8}>8+ Guests • Estate Stay</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="flex items-center space-x-2 text-xs text-slate-500">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Squad villa discounts automatically applied for 4+ travellers</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-md shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 text-sm"
              >
                <Search className="w-4 h-4" />
                <span>Search Resorts & Villas</span>
              </button>
            </div>
          </form>
        )}

        {/* Tab 4: Curated Itineraries */}
        {activeTab === "ITINERARIES" && (
          <div className="py-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                onClick={() => {
                  window.location.href = "/trip/GOA789";
                }}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-sky-500 hover:bg-sky-50/50 cursor-pointer transition-all hover:scale-[1.02] group shadow-xs"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-sky-600 font-mono">GOA789</span>
                  <span className="text-emerald-600 text-[10px] font-bold">4 Days Planned</span>
                </div>
                <h4 className="text-slate-900 font-bold text-sm group-hover:text-sky-600">Goa Monsoon Odyssey</h4>
                <p className="text-slate-600 text-xs mt-1">Fort Aguada, sunset catamaran, Curlies beach shack, scuba diving.</p>
              </div>

              <div
                onClick={() => {
                  window.location.href = "/trip/GOA789";
                }}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-500 hover:bg-amber-50/50 cursor-pointer transition-all hover:scale-[1.02] group shadow-xs"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-amber-600 font-mono">BALI88</span>
                  <span className="text-emerald-600 text-[10px] font-bold">6 Days Planned</span>
                </div>
                <h4 className="text-slate-900 font-bold text-sm group-hover:text-amber-600">Bali Tropical Haven</h4>
                <p className="text-slate-600 text-xs mt-1">Uluwatu ocean villas, Mount Batur sunrise trek, coral snorkeling.</p>
              </div>

              <div
                onClick={() => {
                  window.location.href = "/trip/GOA789";
                }}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 cursor-pointer transition-all hover:scale-[1.02] group shadow-xs"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-indigo-600 font-mono">ALPS01</span>
                  <span className="text-emerald-600 text-[10px] font-bold">7 Days Planned</span>
                </div>
                <h4 className="text-slate-900 font-bold text-sm group-hover:text-indigo-600">Swiss Alpine Escape</h4>
                <p className="text-slate-600 text-xs mt-1">Matterhorn Glacier 3883m, luxury ski chalets, panoramic train.</p>
              </div>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("itinerary-planner-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-xs text-sky-600 hover:text-sky-700 font-bold inline-flex items-center space-x-1"
              >
                <span>Jump to Interactive Squad Itinerary Builder</span>
                <span>→</span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 5: 6-Digit Trip Code Fast Access */}
        {activeTab === "TRIP_CODE" && (
          <form onSubmit={handleCodeSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <KeyRound className="w-5 h-5 text-amber-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  maxLength={6}
                  value={tripCodeInput}
                  onChange={(e) => setTripCodeInput(e.target.value.toUpperCase())}
                  placeholder="ENTER 6-DIGIT SQUAD CODE (e.g. GOA789)"
                  className="w-full py-3.5 pl-12 pr-4 bg-slate-50 border border-slate-200 focus:border-amber-500 focus:bg-white rounded-2xl text-base font-mono font-bold tracking-widest text-slate-900 placeholder:text-slate-400 placeholder:font-sans placeholder:tracking-normal outline-none shadow-inner"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-md shadow-amber-500/20 transition-all text-sm whitespace-nowrap"
              >
                <span>Enter Squad Space</span>
                <Compass className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onOpenCreateTrip) onOpenCreateTrip();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-2xl font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all text-sm whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-sky-500" />
                <span>Create New Trip</span>
              </button>
            </div>

            <p className="text-xs text-slate-500">
              💡 Already have a squad invite? Enter the code above. No registration or password required for squad members.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
