"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { 
  Plane, 
  CalendarDays, 
  Camera, 
  CreditCard, 
  Sparkles, 
  MapPin, 
  ThumbsUp, 
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  Users
} from "lucide-react";

export default function TripOverviewPage() {
  const params = useParams();
  const rawCode = params?.code as string;
  const tripCode = rawCode ? rawCode.toUpperCase() : "GOA789";

  const [trip, setTrip] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchTripData = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/trips/${tripCode}`);
      const data = await res.json();
      if (data.success && data.trip) {
        setTrip(data.trip);
      }
    } catch (e) {
      console.error("Error loading trip data", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTripData();
  }, [tripCode]);

  if (loading && !trip) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-4">
        <RefreshCw className="w-8 h-8 text-sky-500 animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Loading real trip data for #{tripCode}...</p>
      </div>
    );
  }

  const allStops = trip?.itineraries?.flatMap((i: any) => i.stops) || [];
  const lockedStops = allStops.filter((s: any) => s.isLocked);
  const bookings = trip?.bookings || [];
  const expenses = trip?.expenses || [];
  const media = trip?.media || [];
  const members = trip?.members || [];
  const totalSpend = expenses.reduce((sum: number, e: any) => sum + e.amount, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-300 text-slate-900">
      {/* Top Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-sky-50 via-indigo-50 to-white border border-sky-100 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-bold border border-sky-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Database Connected • Code: {tripCode}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {trip?.title || `Trip Space #${tripCode}`}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            {trip?.description || "Real database-backed collaborative travel space. Add itinerary stops, book flights/hotels, store compressed media, and settle group expenses."}
          </p>
        </div>
      </div>

      {/* Real Stats Counter Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1 font-semibold">
            <span>Stops Scheduled</span>
            <CalendarDays className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">
            {allStops.length} <span className="text-xs text-emerald-600 font-bold">({lockedStops.length} locked)</span>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1 font-semibold">
            <span>Group Bookings</span>
            <Plane className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">
            {bookings.length} <span className="text-xs text-sky-600 font-bold">confirmed</span>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1 font-semibold">
            <span>Total Group Spend</span>
            <CreditCard className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">
            ₹{totalSpend.toLocaleString("en-IN")}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs mb-1 font-semibold">
            <span>Vault Media</span>
            <Camera className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">
            {media.length} <span className="text-xs text-slate-400 font-normal">photos</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Itinerary & Bookings (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Day 1 Stops */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <h3 className="text-base font-bold text-slate-900">Scheduled Stops Timeline</h3>
              </div>
              <Link
                href={`/trip/${tripCode}/itinerary`}
                className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center space-x-1"
              >
                <span>View Full Itinerary</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {allStops.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                No stops added yet. Propose your first stop in the Itinerary Planner!
              </div>
            ) : (
              <div className="space-y-3">
                {allStops.slice(0, 3).map((item: any) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-md border border-sky-200">
                          {item.timeSlot} • {item.startTime || "10:00 AM"}
                        </span>
                        {item.isLocked ? (
                          <span className="text-[10px] text-emerald-700 font-bold flex items-center space-x-1 bg-emerald-50 px-2 py-0.5 rounded-md">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Locked</span>
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                            Voting Active
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-medium">{item.locationName}</p>
                    </div>

                    <div className="flex items-center space-x-3 self-end sm:self-auto">
                      <div className="text-right">
                        <span className="text-xs text-slate-400 block font-medium">Est. Cost</span>
                        <span className="text-xs font-bold text-slate-900">₹{item.estimatedCost}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-xl bg-white border border-slate-200 text-xs text-emerald-600 font-bold shadow-xs">
                        <ThumbsUp className="w-3 h-3" />
                        <span>+{item.votes?.length || 0}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bookings */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <Plane className="w-4 h-4 text-sky-500" />
                <h3 className="text-base font-bold text-slate-900">Confirmed Travel Bookings</h3>
              </div>
              <Link
                href={`/trip/${tripCode}/booking`}
                className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center space-x-1"
              >
                <span>Add More Bookings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {bookings.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                No flights or hotels booked yet. Search real routes in the Booking Hub!
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {bookings.map((booking: any) => (
                  <div
                    key={booking.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 shadow-xs"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-sky-600">{booking.provider}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                        {booking.status}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{booking.title}</h4>
                    <p className="text-xs text-slate-500 font-medium">{booking.timing}</p>
                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">PNR: {booking.referenceNo}</span>
                      <span className="font-black text-slate-900">₹{booking.price.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Settle Up & Squad Members (1 col) */}
        <div className="space-y-6">
          {/* Settle Up Balances */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-emerald-500" />
                <h3 className="text-base font-bold text-slate-900">Group Expenses</h3>
              </div>
              <Link
                href={`/trip/${tripCode}/expenses`}
                className="text-xs font-bold text-sky-600 hover:text-sky-700"
              >
                View Debt Ledger
              </Link>
            </div>

            {expenses.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                No expenses recorded yet.
              </div>
            ) : (
              <div className="space-y-2.5">
                {expenses.slice(0, 3).map((exp: any) => (
                  <div key={exp.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-900 block">{exp.title}</span>
                      <span className="text-slate-500 text-[11px] font-medium">Paid by {exp.payerName}</span>
                    </div>
                    <span className="font-black text-emerald-600">₹{exp.amount.toLocaleString("en-IN")}</span>
                  </div>
                ))}

                <Link
                  href={`/trip/${tripCode}/expenses`}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 transition-all shadow-sm mt-2"
                >
                  <span>Settle Up via Dynamic UPI QR</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Squad Members */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 text-xs">
              <span className="font-bold text-slate-900 flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5 text-sky-500" />
                <span>Trip Squad ({members.length})</span>
              </span>
              <span className="text-[10px] text-sky-700 font-mono font-bold bg-sky-50 px-2 py-0.5 rounded border border-sky-200">#{tripCode}</span>
            </div>

            <div className="space-y-2">
              {members.map((m: any) => (
                <div key={m.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-700 border border-sky-200 flex items-center justify-center text-xs font-bold">
                      {m.user?.avatarUrl || m.user?.name?.slice(0, 2) || "U"}
                    </div>
                    <span className="text-xs font-bold text-slate-800">{m.user?.name || "Member"}</span>
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-md bg-white text-slate-600 border border-slate-200 font-bold">
                    {m.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
