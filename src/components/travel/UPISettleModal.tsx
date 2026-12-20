"use client";

import { useState } from "react";
import { 
  X, 
  Copy, 
  Check, 
  CreditCard
} from "lucide-react";

interface UPISettleModalProps {
  isOpen: boolean;
  fromName: string;
  toName: string;
  amount: number;
  upiId: string;
  onClose: () => void;
  onSettled?: () => void;
}

export default function UPISettleModal({
  isOpen,
  fromName,
  toName,
  amount,
  upiId,
  onClose,
  onSettled,
}: UPISettleModalProps) {
  const [copied, setCopied] = useState(false);
  const [settled, setSettled] = useState(false);

  if (!isOpen) return null;

  const copyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmSettlement = () => {
    setSettled(true);
    import("canvas-confetti").then((module) => {
      const confetti = module.default;
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#10b981", "#38bdf8", "#f59e0b"],
      });
    }).catch(() => {});

    setTimeout(() => {
      if (onSettled) onSettled();
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden p-6 text-center text-slate-800">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {settled ? (
          <div className="py-8 space-y-3 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-sm">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Debt Marked as Settled!</h3>
            <p className="text-xs text-slate-500 font-medium">
              {fromName} paid ₹{amount.toLocaleString("en-IN")} to {toName}. Squad ledger updated.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Header */}
            <div>
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Zero-Fee Direct UPI Settlement</span>
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">
                Pay ₹{amount.toLocaleString("en-IN")} to {toName}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Scan with Google Pay, PhonePe, Paytm, or BHIM.
              </p>
            </div>

            {/* Simulated Interactive QR Code Card */}
            <div className="relative mx-auto w-48 h-48 bg-white p-3 rounded-2xl shadow-xl flex flex-col items-center justify-center border-4 border-emerald-400 group">
              {/* Simulated QR Pattern */}
              <div className="w-full h-full bg-slate-900 rounded-xl p-2.5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 border-4 border-emerald-400 rounded-md p-1">
                    <div className="w-full h-full bg-emerald-400 rounded-sm" />
                  </div>
                  <div className="w-10 h-10 border-4 border-emerald-400 rounded-md p-1">
                    <div className="w-full h-full bg-emerald-400 rounded-sm" />
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-[10px] font-black tracking-widest text-emerald-300 font-mono">
                    UPI: ₹{amount}
                  </span>
                </div>

                <div className="flex justify-between items-end">
                  <div className="w-10 h-10 border-4 border-emerald-400 rounded-md p-1">
                    <div className="w-full h-full bg-emerald-400 rounded-sm" />
                  </div>
                  <div className="w-6 h-6 bg-emerald-400/30 rounded flex items-center justify-center text-[10px] text-white font-bold">
                    🇮🇳
                  </div>
                </div>
              </div>

              {/* Verified badge floating */}
              <div className="absolute -bottom-2 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                VERIFIED UPI MERCHANT
              </div>
            </div>

            {/* UPI ID Details */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
              <div className="text-left">
                <span className="text-[10px] text-slate-500 uppercase font-bold">Recipient UPI ID</span>
                <p className="text-xs font-mono font-bold text-slate-900">{upiId}</p>
              </div>

              <button
                onClick={copyUpi}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-xs text-sky-600 font-bold border border-slate-200 shadow-xs transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={handleConfirmSettlement}
                className="w-full py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-md shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 text-xs sm:text-sm"
              >
                I Have Completed This Transfer
              </button>

              <p className="text-[11px] text-slate-400 font-medium">
                Instant peer-to-peer bank transfer. No platform commission or hold period.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
