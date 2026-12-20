"use client";

import { useEffect, useState } from "react";
import { 
  X, 
  CheckCircle2, 
  Plane, 
  Hotel, 
  Train, 
  Download, 
  ArrowRight,
  ShieldCheck,
  Sparkles
} from "lucide-react";

export interface ETicketData {
  type: "FLIGHT" | "HOTEL" | "TRAIN";
  title: string;
  provider: string;
  code: string;
  passengerName: string;
  travelDate: string;
  from?: string;
  to?: string;
  seatOrRoom: string;
  departureTime?: string;
  arrivalTime?: string;
  totalPaid: string;
  pnr: string;
  squadMembersCount: number;
  trainNumber?: string;
  coach?: string;
  berthType?: string;
  quota?: string;
  irctcUser?: string;
}

interface ETicketModalProps {
  isOpen: boolean;
  ticket: ETicketData | null;
  onClose: () => void;
  onAddToTrip?: (ticket: ETicketData) => void;
}

export default function ETicketModal({
  isOpen,
  ticket,
  onClose,
  onAddToTrip,
}: ETicketModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (isOpen && ticket) {
      import("canvas-confetti").then((module) => {
        const confetti = module.default;
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#38bdf8", "#3b82f6", "#10b981", "#f59e0b", "#ec4899"],
        });
      }).catch(() => {});
    }
  }, [isOpen, ticket]);

  if (!isOpen || !ticket) return null;

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden text-slate-800">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Confirmation Header */}
        <div className={`p-6 text-white text-center relative overflow-hidden ${
          ticket.type === "TRAIN"
            ? "bg-gradient-to-r from-orange-600 via-amber-600 to-red-600"
            : ticket.type === "FLIGHT"
            ? "bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600"
            : "bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600"
        }`}>
          <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-white/10 rounded-full blur-xl" />
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md mb-2 shadow-inner">
            <CheckCircle2 className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-black tracking-tight">
            {ticket.type === "TRAIN" ? "IRCTC Electronic Reservation Slip (ERS)" : "Booking Confirmed!"}
          </h3>
          <p className="text-white/90 text-xs mt-0.5 font-medium">
            {ticket.type === "TRAIN"
              ? "Official Indian Railways ticket confirmed & synced with squad space."
              : "E-Ticket issued & synchronized with your squad travel space."}
          </p>
        </div>

        {/* The Digital Ticket */}
        <div className="p-6 space-y-5">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 shadow-xs relative overflow-hidden">
            {/* Cutout notches on sides */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-r border-slate-200" />
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-l border-slate-200" />

            {/* Provider and Type */}
            <div className="flex items-center justify-between pb-3 border-b border-dashed border-slate-300">
              <div className="flex items-center space-x-2">
                {ticket.type === "TRAIN" ? (
                  <div className="flex items-center space-x-1.5">
                    <Train className="w-5 h-5 text-orange-600" />
                    <span className="font-black text-slate-900 text-sm">IRCTC NextGen e-Ticketing</span>
                  </div>
                ) : ticket.type === "FLIGHT" ? (
                  <div className="flex items-center space-x-1.5">
                    <Plane className="w-5 h-5 text-sky-500" />
                    <span className="font-bold text-slate-900 text-sm">{ticket.provider}</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1.5">
                    <Hotel className="w-5 h-5 text-emerald-500" />
                    <span className="font-bold text-slate-900 text-sm">{ticket.provider}</span>
                  </div>
                )}
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                ticket.type === "TRAIN"
                  ? "bg-orange-100 text-orange-800 border border-orange-200"
                  : "bg-sky-100 text-sky-700 border border-sky-200"
              }`}>
                PNR: {ticket.pnr}
              </span>
            </div>

            {/* Train details */}
            {ticket.type === "TRAIN" ? (
              <div className="py-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-orange-600 uppercase tracking-wider block">
                      Train No. {ticket.trainNumber || ticket.code}
                    </span>
                    <h4 className="text-base font-black text-slate-900">{ticket.title}</h4>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                    CHART PREPARED • CNF
                  </span>
                </div>

                <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-xl font-black text-slate-900">{ticket.from?.split("-")[0]?.trim() || "CSMT"}</span>
                    <span className="block text-[11px] text-slate-500 font-medium">{ticket.from}</span>
                    <span className="text-xs font-bold text-orange-600 mt-0.5 block">{ticket.departureTime || "05:25 AM"}</span>
                  </div>

                  <div className="flex flex-col items-center px-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">7h 45m</span>
                    <div className="w-20 sm:w-28 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 my-1 relative">
                      <Train className="w-3.5 h-3.5 text-orange-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <span className="text-[10px] text-emerald-600 font-bold">Fastest Superfast</span>
                  </div>

                  <div className="text-right">
                    <span className="text-xl font-black text-slate-900">{ticket.to?.split("-")[0]?.trim() || "MAO"}</span>
                    <span className="block text-[11px] text-slate-500 font-medium">{ticket.to}</span>
                    <span className="text-xs font-bold text-emerald-600 mt-0.5 block">{ticket.arrivalTime || "01:10 PM"}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-slate-100/70 p-2.5 rounded-xl text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Coach</span>
                    <span className="font-bold text-slate-900">{ticket.coach || "C3"}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Berths / Seats</span>
                    <span className="font-bold text-slate-900">{ticket.seatOrRoom}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Class & Quota</span>
                    <span className="font-bold text-slate-900">{ticket.quota || "CC / General"}</span>
                  </div>
                </div>
              </div>
            ) : ticket.type === "FLIGHT" ? (
              <div className="py-4 flex items-center justify-between">
                <div>
                  <span className="text-2xl font-black text-slate-900">{ticket.from?.split("(")[1]?.replace(")", "") || "DEL"}</span>
                  <span className="block text-xs text-slate-500 font-medium">{ticket.from?.split("(")[0] || "New Delhi"}</span>
                  <span className="text-xs font-bold text-sky-600 mt-1 block">{ticket.departureTime || "06:45 AM"}</span>
                </div>

                <div className="flex flex-col items-center px-4">
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">2h 30m</span>
                  <div className="w-20 sm:w-28 h-0.5 bg-gradient-to-r from-sky-400 to-indigo-500 my-1 relative">
                    <Plane className="w-3.5 h-3.5 text-sky-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <span className="text-[10px] text-emerald-600 font-bold">Non-Stop</span>
                </div>

                <div className="text-right">
                  <span className="text-2xl font-black text-slate-900">{ticket.to?.split("(")[1]?.replace(")", "") || "GOI"}</span>
                  <span className="block text-xs text-slate-500 font-medium">{ticket.to?.split("(")[0] || "Goa"}</span>
                  <span className="text-xs font-bold text-emerald-600 mt-1 block">{ticket.arrivalTime || "09:15 AM"}</span>
                </div>
              </div>
            ) : (
              <div className="py-4 space-y-1">
                <span className="text-xs text-emerald-600 uppercase tracking-wider font-bold">Confirmed Luxury Stay</span>
                <h4 className="text-lg font-bold text-slate-900">{ticket.title}</h4>
                <p className="text-xs text-slate-500 font-medium">{ticket.seatOrRoom} • All Squad Amenities Included</p>
              </div>
            )}

            {/* Ticket Info Grid */}
            <div className="pt-3 border-t border-dashed border-slate-300 grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold">Traveller(s)</span>
                <p className="font-bold text-slate-900 truncate">{ticket.passengerName}</p>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold">Travel Date</span>
                <p className="font-bold text-slate-900 truncate">{ticket.travelDate}</p>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold">Total Fare</span>
                <p className="font-black text-emerald-600">{ticket.totalPaid}</p>
              </div>
            </div>

            {/* Simulated Barcode */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
              <div className="flex space-x-1 h-8 items-center opacity-75">
                {[...Array(28)].map((_, i) => (
                  <div
                    key={i}
                    className={`bg-slate-900 ${
                      i % 3 === 0 ? "w-1" : i % 2 === 0 ? "w-0.5" : "w-1.5"
                    } h-full rounded-sm`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-mono font-bold text-slate-500">
                {ticket.type === "TRAIN" ? `IRCTC-${ticket.pnr}` : `#TRIPTRAP-${ticket.code}`}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={handleDownload}
              className="w-full sm:w-1/2 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition-colors"
            >
              <Download className="w-4 h-4 text-sky-500" />
              <span>{downloaded ? "Saved to Downloads!" : "Save E-Ticket (PDF)"}</span>
            </button>

            <button
              onClick={() => {
                if (onAddToTrip) onAddToTrip(ticket);
                window.location.href = `/trip/GOA789/booking`;
              }}
              className="w-full sm:w-1/2 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white text-xs font-bold shadow-md shadow-sky-500/20 transition-all hover:scale-105"
            >
              <span>View in Squad Space</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
