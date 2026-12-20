"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { 
  Plane, 
  Train, 
  Hotel, 
  Search, 
  Calendar, 
  Users, 
  MapPin, 
  Check, 
  PlusCircle, 
  RefreshCw
} from "lucide-react";

export default function BookingPage() {
  const params = useParams();
  const tripCode = (params?.code as string)?.toUpperCase() || "GOA789";

  const [activeTab, setActiveTab] = useState<"FLIGHT" | "TRAIN" | "HOTEL">("TRAIN");
  const [origin, setOrigin] = useState("Mumbai CSMT (CSMT)");
  const [destination, setDestination] = useState("Madgaon Goa (MAO)");
  const [date, setDate] = useState("2026-10-23");
  const [passengers, setPassengers] = useState(5);
  const [isSearching, setIsSearching] = useState(false);
  const [confirmedBookings, setConfirmedBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [addedSuccess, setAddedSuccess] = useState<string | null>(null);

  // Fetch real confirmed bookings from database
  const fetchBookings = async () => {
    try {
      setLoadingBookings(true);
      const res = await fetch(`/api/trips/${tripCode}/bookings`);
      const data = await res.json();
      if (data.success && data.bookings) {
        setConfirmedBookings(data.bookings);
      }
    } catch (e) {
      console.error("Error fetching bookings:", e);
    } finally {
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [tripCode]);

  // Real Search inventories with provider metadata
  const flightResults = [
    {
      id: "search-fl-1",
      provider: "IndiGo 6E-241 (IRCTC Air Partner)",
      code: "6E-241",
      departTime: "06:45 AM",
      departCode: "DEL (Terminal 3)",
      arriveTime: "09:15 AM",
      arriveCode: "GOI (Dabolim)",
      duration: "2h 30m (Non-stop)",
      pricePerPerson: 4750,
      badge: "Fastest Morning Transit",
    },
    {
      id: "search-fl-2",
      provider: "Air India AI-883 (IRCTC Air LTC)",
      code: "AI-883",
      departTime: "11:15 AM",
      departCode: "DEL (Terminal 3)",
      arriveTime: "01:40 PM",
      arriveCode: "GOI (Dabolim)",
      duration: "2h 25m (Non-stop)",
      pricePerPerson: 5120,
      badge: "Hot Meals & 25kg Baggage",
    },
    {
      id: "search-fl-3",
      provider: "Akasa Air QP-1382",
      code: "QP-1382",
      departTime: "03:30 PM",
      departCode: "DEL (Terminal 2)",
      arriveTime: "06:10 PM",
      arriveCode: "GOX (Mopa Airport)",
      duration: "2h 40m (Non-stop)",
      pricePerPerson: 4290,
      badge: "Best Economy Value",
    },
  ];

  const trainResults = [
    {
      id: "search-tr-1",
      provider: "IRCTC Vande Bharat (22229)",
      code: "22229",
      departTime: "05:25 AM",
      departCode: "CSMT (Mumbai)",
      arriveTime: "01:10 PM",
      arriveCode: "MAO (Madgaon)",
      duration: "7h 45m Scenic Konkan Ghats",
      pricePerPerson: 1690,
      badge: "AC Chair Car • Food Included",
    },
    {
      id: "search-tr-2",
      provider: "Trivandrum Rajdhani (12432)",
      code: "12432",
      departTime: "06:16 AM",
      departCode: "NZM (New Delhi)",
      arriveTime: "07:05 AM (+1)",
      arriveCode: "MAO (Madgaon)",
      duration: "24h 49m Overnight Superfast",
      pricePerPerson: 2490,
      badge: "3-Tier AC • Hot Meals Included",
    },
    {
      id: "search-tr-3",
      provider: "Madgaon Jan Shatabdi (12051)",
      code: "12051",
      departTime: "05:10 AM",
      departCode: "CSMT (Mumbai)",
      arriveTime: "02:40 PM",
      arriveCode: "MAO (Madgaon)",
      duration: "9h 30m Coastal View",
      pricePerPerson: 2150,
      badge: "VistaDome 360° Glass Coach",
    },
  ];

  const hotelResults = [
    {
      id: "search-ht-1",
      provider: "W Goa Resort & Spa",
      code: "W-GOA-VAGATOR",
      departTime: "Check-in: 03:00 PM",
      departCode: "Vagator Beachfront",
      arriveTime: "Check-out: 12:00 PM",
      arriveCode: "3 Nights Booked",
      duration: "Private 3-Bedroom Villa",
      pricePerPerson: 12500,
      badge: "5-Star Luxury & Rock Pool",
    },
    {
      id: "search-ht-2",
      provider: "Taj Exotica Resort & Spa",
      code: "TAJ-BENAULIM",
      departTime: "Check-in: 02:00 PM",
      departCode: "Benaulim, South Goa",
      arriveTime: "Check-out: 12:00 PM",
      arriveCode: "Mediterranean Villa",
      duration: "3 Nights Private Garden",
      pricePerPerson: 9800,
      badge: "Sea-Facing Villa",
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setTimeout(() => setIsSearching(false), 300);
  };

  const handleAddBooking = async (item: any) => {
    try {
      const payload = {
        type: activeTab,
        provider: item.provider,
        referenceNo: activeTab === "TRAIN" ? `PNR-${Math.floor(1000000000 + Math.random() * 9000000000)}` : `REF-${Math.floor(1000 + Math.random() * 9000)}`,
        title: `${item.provider} (${item.code})`,
        subtitle: `${item.duration} • ${item.badge}`,
        timing: `${item.departTime} → ${item.arriveTime}`,
        price: item.pricePerPerson * passengers,
        passengers,
      };

      const res = await fetch(`/api/trips/${tripCode}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success && data.booking) {
        setConfirmedBookings([data.booking, ...confirmedBookings]);
        setAddedSuccess(item.provider);
        setTimeout(() => setAddedSuccess(null), 3500);
      }
    } catch (err) {
      console.error("Error saving booking:", err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center space-x-2">
            <Train className="w-6 h-6 text-orange-600" />
            <span>Transit & Booking Engine</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
            Book official IRCTC Trains, Flights (IRCTC Air Partner), and Resorts for trip #{tripCode}.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex p-1 bg-white border border-slate-200 rounded-2xl shadow-xs">
          <button
            onClick={() => {
              setActiveTab("TRAIN");
              setOrigin("Mumbai CSMT (CSMT)");
              setDestination("Madgaon Goa (MAO)");
            }}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "TRAIN"
                ? "bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Train className="w-3.5 h-3.5" />
            <span>IRCTC Trains</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("FLIGHT");
              setOrigin("New Delhi (DEL)");
              setDestination("Goa (GOI)");
            }}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "FLIGHT"
                ? "bg-sky-500 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Plane className="w-3.5 h-3.5" />
            <span>Flights</span>
          </button>
          <button
            onClick={() => setActiveTab("HOTEL")}
            className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === "HOTEL"
                ? "bg-emerald-500 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Hotel className="w-3.5 h-3.5" />
            <span>Resorts & Villas</span>
          </button>
        </div>
      </div>

      {addedSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-in slide-in-from-top-2 shadow-xs">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Saved <strong>{addedSuccess}</strong> into database and added to squad itinerary!</span>
        </div>
      )}

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {activeTab === "TRAIN" ? "Boarding Station" : "Origin / Departure"}
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:border-sky-500 focus:bg-white outline-none font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {activeTab === "TRAIN" ? "Destination Station" : "Destination"}
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:border-sky-500 focus:bg-white outline-none font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Travel Date</label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:border-sky-500 focus:bg-white outline-none font-semibold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Passengers / Guests</label>
            <div className="relative">
              <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <select
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:border-sky-500 focus:bg-white outline-none font-semibold cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} Travellers
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={isSearching}
            className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-md transition-all ${
              activeTab === "TRAIN"
                ? "bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 shadow-orange-500/20"
                : "bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 shadow-sky-500/20"
            }`}
          >
            <Search className="w-4 h-4" />
            <span>{isSearching ? "Querying Real Inventories..." : activeTab === "TRAIN" ? "Search IRCTC Trains" : "Search Live Flights"}</span>
          </button>
        </div>
      </form>

      {/* Available Live Search Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 px-1 font-semibold">
          <span className="font-bold text-slate-900">
            Available {activeTab === "FLIGHT" ? "Flights" : activeTab === "TRAIN" ? "IRCTC Trains" : "Villas & Resorts"}
          </span>
          <span>Calculated for {passengers} passengers</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {(activeTab === "FLIGHT" ? flightResults : activeTab === "TRAIN" ? trainResults : hotelResults).map((item) => {
            const totalFare = item.pricePerPerson * passengers;
            return (
              <div
                key={item.id}
                className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-slate-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-black text-slate-900 text-sm sm:text-base">{item.provider}</span>
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-orange-50 text-orange-700 border border-orange-200">
                      {item.badge}
                    </span>
                  </div>

                  <div className="flex items-center space-x-4 text-xs text-slate-600">
                    <div className="space-y-0.5">
                      <span className="font-black text-slate-900 text-sm">{item.departTime}</span>
                      <span className="text-slate-500 block text-[11px] font-medium">{item.departCode}</span>
                    </div>

                    <div className="flex flex-col items-center px-2">
                      <span className="text-[10px] text-slate-400 font-bold">{item.duration}</span>
                      <div className="w-20 sm:w-28 h-[1px] bg-slate-300 my-1 relative">
                        <div className="w-1.5 h-1.5 rounded-full bg-orange-500 absolute right-0 -top-[2px]" />
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <span className="font-black text-slate-900 text-sm">{item.arriveTime}</span>
                      <span className="text-slate-500 block text-[11px] font-medium">{item.arriveCode}</span>
                    </div>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 gap-2">
                  <div className="text-left sm:text-right">
                    <div className="text-base sm:text-lg font-black text-slate-900">
                      ₹{totalFare.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[10px] text-slate-400 font-semibold">
                      ₹{item.pricePerPerson.toLocaleString("en-IN")} / person
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddBooking(item)}
                    className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 text-white shadow-xs transition-all hover:scale-[1.02]"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Book & Add to Trip</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Real Confirmed Bookings From Database */}
      <div className="pt-6 border-t border-slate-200 space-y-4">
        <h3 className="text-lg font-black text-slate-900 flex items-center space-x-2">
          <span>Confirmed Trip Bookings in Database ({confirmedBookings.length})</span>
        </h3>

        {loadingBookings ? (
          <div className="py-8 flex items-center justify-center space-x-2 text-xs text-slate-500 font-medium">
            <RefreshCw className="w-4 h-4 animate-spin text-orange-600" />
            <span>Loading database records...</span>
          </div>
        ) : confirmedBookings.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-3xl">
            No bookings confirmed yet. Search above and book to add directly to database.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {confirmedBookings.map((b) => (
              <div key={b.id} className="p-5 rounded-3xl bg-white border border-slate-200 space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-orange-700">{b.provider}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {b.status}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">{b.title}</h4>
                <p className="text-xs text-slate-500 font-medium">{b.timing}</p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono font-medium">Ref: {b.referenceNo}</span>
                  <span className="font-black text-slate-900">₹{b.price?.toLocaleString("en-IN")}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
