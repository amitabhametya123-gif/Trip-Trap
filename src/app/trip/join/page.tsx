"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, ArrowRight } from "lucide-react";
import { validateGroupCode } from "@/lib/code-generator";

export default function JoinPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = code.trim().toUpperCase();
    if (!validateGroupCode(clean)) {
      setError("Please enter a valid 6-character alphanumeric code (e.g. GOA789)");
      return;
    }
    router.push(`/trip/${clean}`);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4 bg-slate-50">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-xl space-y-6 text-center text-slate-800">
        <div className="inline-flex p-3 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20">
          <KeyRound className="w-7 h-7" />
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Join Squad Itinerary</h2>
          <p className="text-xs text-slate-500 font-medium">
            Enter the 6-digit trip code provided by your travel organizer.
          </p>
        </div>

        <form onSubmit={handleJoin} className="space-y-4">
          <div>
            <input
              type="text"
              maxLength={6}
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase());
                setError("");
              }}
              placeholder="GOA789"
              className="w-full text-center text-3xl tracking-[0.4em] font-mono font-black uppercase py-4 px-4 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-2xl text-slate-900 outline-none transition-all placeholder:text-slate-300 placeholder:font-sans placeholder:tracking-normal placeholder:text-lg shadow-inner"
            />
            {error && <p className="text-rose-600 text-xs font-bold mt-2">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 transition-all shadow-md shadow-sky-500/20"
          >
            <span>Enter Trip Space</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="pt-2 text-xs text-slate-500 font-medium">
            <span>Want to test quickly? </span>
            <button
              type="button"
              onClick={() => router.push("/trip/GOA789")}
              className="text-sky-600 hover:text-sky-700 font-bold underline"
            >
              Enter Demo Trip (GOA789)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
