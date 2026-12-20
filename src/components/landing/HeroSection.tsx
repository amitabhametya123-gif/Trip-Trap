"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Sparkles, 
  ArrowRight, 
  KeyRound, 
  Compass, 
  MapPin, 
  Calendar, 
  Users, 
  CheckCircle2, 
  Plane, 
  Camera, 
  CreditCard,
  ThumbsUp
} from "lucide-react";
import GroupCodeModal from "./GroupCodeModal";

export default function HeroSection() {
  const router = useRouter();
  const [quickCode, setQuickCode] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"join" | "create">("create");

  const handleQuickJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = quickCode.trim().toUpperCase() || "GOA789";
    router.push(`/trip/${clean}`);
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-sky-500/20 via-indigo-500/20 to-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-[350px] h-[350px] bg-coral-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-400 text-xs font-semibold shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-sky-300 animate-pulse" />
            <span>Next-Gen Collaborative Travel Super-App</span>
            <span className="w-1 h-1 rounded-full bg-sky-400" />
            <span className="text-slate-300">No App Installs Required</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Turn Group Travel Chaos Into{" "}
            <span className="bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Effortless Adventures
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Aggregate flights & hotels, drag-and-drop daily itineraries with real-time voting, auto-organize photos by EXIF GPS, and settle squad debts in seconds using dynamic UPI QR codes.
          </p>

          {/* Quick Actions (Create / Fast Join) */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setModalMode("create");
                setModalOpen(true);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-xl shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Compass className="w-5 h-5" />
              <span>Start Planning a Trip</span>
            </button>

            {/* Quick 6-Digit Code Input Form */}
            <form onSubmit={handleQuickJoin} className="w-full sm:w-auto flex items-center">
              <div className="relative flex items-center w-full sm:w-64">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="text"
                  maxLength={6}
                  value={quickCode}
                  onChange={(e) => setQuickCode(e.target.value.toUpperCase())}
                  placeholder="CODE (e.g. GOA789)"
                  className="w-full py-3.5 pl-10 pr-16 bg-slate-900/90 border border-slate-700 focus:border-sky-500 rounded-xl text-sm font-mono uppercase tracking-wider text-white placeholder:text-slate-500 placeholder:font-sans placeholder:tracking-normal outline-none shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 px-3 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold transition-colors flex items-center space-x-1"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </form>
          </div>

          {/* Social Proof & Feature Highlights */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="flex items-center space-x-2 text-sky-400 mb-1">
                <Plane className="w-4 h-4" />
                <span className="text-xs font-bold text-white">Aggregator</span>
              </div>
              <p className="text-[11px] text-slate-400">Flights, IRCTC Trains & Hotels in one view</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="flex items-center space-x-2 text-emerald-400 mb-1">
                <ThumbsUp className="w-4 h-4" />
                <span className="text-xs font-bold text-white">Squad Voting</span>
              </div>
              <p className="text-[11px] text-slate-400">Upvote/downvote stops before lock-in</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="flex items-center space-x-2 text-amber-400 mb-1">
                <Camera className="w-4 h-4" />
                <span className="text-xs font-bold text-white">EXIF Vault</span>
              </div>
              <p className="text-[11px] text-slate-400">Auto-organize photos by day & GPS location</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm">
              <div className="flex items-center space-x-2 text-coral-500 mb-1">
                <CreditCard className="w-4 h-4" />
                <span className="text-xs font-bold text-white">UPI Settle Up</span>
              </div>
              <p className="text-[11px] text-slate-400">Min debt transactions + dynamic QR codes</p>
            </div>
          </div>
        </div>

        {/* Live Trip Preview Card (Interactive Mock) */}
        <div className="mt-12 max-w-4xl mx-auto rounded-2xl p-1 bg-gradient-to-b from-sky-500/30 via-slate-700/20 to-transparent shadow-2xl">
          <div className="bg-slate-900/95 rounded-[15px] p-5 sm:p-7 border border-slate-800">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-bold text-white text-lg">
                  🌴
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-white text-lg">Goa Monsoon Odyssey</h3>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-sky-950 text-sky-400 border border-sky-800">
                      CODE: GOA789
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-slate-400 mt-0.5">
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>North & South Goa</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>4 Days Planned</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Members */}
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <div className="w-8 h-8 rounded-full bg-sky-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">
                    AM
                  </div>
                  <div className="w-8 h-8 rounded-full bg-indigo-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">
                    PR
                  </div>
                  <div className="w-8 h-8 rounded-full bg-coral-500 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">
                    RO
                  </div>
                  <div className="w-8 h-8 rounded-full bg-emerald-600 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-white">
                    +4
                  </div>
                </div>
                <button
                  onClick={() => router.push("/trip/GOA789")}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 border border-sky-500/40 transition-colors"
                >
                  Enter Space
                </button>
              </div>
            </div>

            {/* Quick Live Snapshot Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5">
              {/* Day 1 Stop with live votes */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-sky-400 font-semibold uppercase tracking-wider text-[10px]">
                    Day 1 • Morning
                  </span>
                  <span className="text-emerald-400 font-medium text-[11px] flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Locked In</span>
                  </span>
                </div>
                <h4 className="text-sm font-semibold text-white">Fort Aguada Lighthouse</h4>
                <p className="text-xs text-slate-400 mt-0.5">09:30 AM • Historic coastal vantage</p>
                <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <span className="text-slate-400">Squad Votes</span>
                  <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>+6 votes</span>
                  </div>
                </div>
              </div>

              {/* Active Booking */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-indigo-400 font-semibold uppercase tracking-wider text-[10px]">
                    Confirmed Transit
                  </span>
                  <span className="text-slate-400 text-[11px]">IndiGo 6E-241</span>
                </div>
                <h4 className="text-sm font-semibold text-white">DEL → GOI Flight</h4>
                <p className="text-xs text-slate-400 mt-0.5">06:45 AM - 09:15 AM • 7 Travellers</p>
                <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <span className="text-slate-400">Total Group Fare</span>
                  <span className="font-semibold text-white">₹32,900</span>
                </div>
              </div>

              {/* Debt Settlement Summary */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-coral-500 font-semibold uppercase tracking-wider text-[10px]">
                    Expense Balance
                  </span>
                  <span className="text-slate-400 text-[11px]">3 Pending</span>
                </div>
                <h4 className="text-sm font-semibold text-white">Minimal Debt Settlements</h4>
                <p className="text-xs text-slate-400 mt-0.5">Rohan owes Amitabha ₹1,450</p>
                <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <span className="text-slate-400">Settlement Method</span>
                  <span className="text-sky-400 font-medium">Dynamic UPI QR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <GroupCodeModal
        isOpen={modalOpen}
        mode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
