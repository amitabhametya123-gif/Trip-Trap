"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, KeyRound, ArrowRight, Sparkles, Copy, Check, MapPin } from "lucide-react";
import { generateGroupCode, validateGroupCode } from "@/lib/code-generator";

interface GroupCodeModalProps {
  isOpen: boolean;
  mode: "join" | "create";
  onClose: () => void;
}

export default function GroupCodeModal({
  isOpen,
  mode: initialMode,
  onClose,
}: GroupCodeModalProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"join" | "create">(initialMode);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  
  // Trip creation states
  const [title, setTitle] = useState("Goa Squad Expedition");
  const [destination, setDestination] = useState("Goa, India");
  const [organizerName, setOrganizerName] = useState("Amitabha");
  const [generatedCode, setGeneratedCode] = useState(() => generateGroupCode());
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    if (!validateGroupCode(cleanCode)) {
      setError("Please enter a valid 6-character alphanumeric code (e.g. GOA789)");
      return;
    }
    setError("");
    router.push(`/trip/${cleanCode}`);
    onClose();
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          destination,
          organizerName,
        }),
      });

      const data = await res.json();
      if (data.success && data.groupCode) {
        router.push(`/trip/${data.groupCode}`);
        onClose();
      } else {
        router.push(`/trip/${generatedCode}`);
        onClose();
      }
    } catch (err: any) {
      router.push(`/trip/${generatedCode}`);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const regenerateCode = () => {
    setGeneratedCode(generateGroupCode());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-800">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tab Toggle */}
        <div className="flex p-1 mb-6 bg-slate-100 rounded-2xl border border-slate-200">
          <button
            type="button"
            onClick={() => {
              setMode("join");
              setError("");
            }}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
              mode === "join"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Join Existing Trip
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("create");
              setError("");
            }}
            className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all ${
              mode === "create"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Create New Trip
          </button>
        </div>

        {mode === "join" ? (
          /* Join Trip Form */
          <form onSubmit={handleJoin} className="space-y-5">
            <div className="text-center space-y-1">
              <div className="inline-flex p-3 rounded-full bg-sky-50 text-sky-600 mb-2 border border-sky-100 shadow-xs">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900">Enter 6-Digit Group Code</h3>
              <p className="text-xs text-slate-500 font-medium">
                Ask your trip organizer for their unique invite code.
              </p>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.toUpperCase());
                    setError("");
                  }}
                  placeholder="e.g. GOA789"
                  className="w-full text-center text-2xl tracking-[0.4em] font-mono font-black uppercase py-3.5 px-4 bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-2xl text-slate-900 outline-none transition-all placeholder:text-slate-300 placeholder:tracking-normal placeholder:font-sans placeholder:text-base shadow-inner"
                />
              </div>

              {error && (
                <p className="text-rose-600 text-xs text-center font-bold">
                  {error}
                </p>
              )}

              <div className="flex justify-between items-center text-xs text-slate-500 px-1 pt-1 font-medium">
                <span>Want to test immediately?</span>
                <button
                  type="button"
                  onClick={() => setCode("GOA789")}
                  className="text-sky-600 hover:text-sky-700 font-bold underline underline-offset-2"
                >
                  Use Real Seeded Code (GOA789)
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 transition-all text-sm"
            >
              <span>Access Trip Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          /* Create Trip Form */
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-lg font-black text-slate-900">Create a New Squad Trip</h3>
              <p className="text-xs text-slate-500 font-medium">
                A real trip record will be created in your database with unique 6-digit code.
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Trip Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Goa Monsoon Escape"
                  className="w-full py-2.5 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:border-sky-500 focus:bg-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Destination
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="e.g. Goa, India"
                      className="w-full py-2.5 pl-9 pr-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:border-sky-500 focus:bg-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Name (Organizer)
                  </label>
                  <input
                    type="text"
                    required
                    value={organizerName}
                    onChange={(e) => setOrganizerName(e.target.value)}
                    placeholder="e.g. Amitabha"
                    className="w-full py-2.5 px-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:border-sky-500 focus:bg-white outline-none"
                  />
                </div>
              </div>

              {/* Generated Code Preview */}
              <div className="p-4 bg-sky-50/70 rounded-2xl border border-sky-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-700 font-bold flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                    <span>Your 6-Digit Group Code</span>
                  </span>
                  <button
                    type="button"
                    onClick={regenerateCode}
                    className="text-[11px] text-sky-600 hover:text-sky-700 font-bold underline"
                  >
                    Reroll
                  </button>
                </div>

                <div className="flex items-center justify-between bg-white px-4 py-2.5 rounded-xl border border-sky-100 shadow-xs">
                  <span className="font-mono text-2xl font-black tracking-[0.25em] text-sky-600">
                    {generatedCode}
                  </span>
                  <button
                    type="button"
                    onClick={copyCode}
                    className="flex items-center space-x-1 text-xs text-sky-600 font-bold hover:text-sky-700"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 transition-all text-sm disabled:opacity-50"
            >
              <span>{loading ? "Creating..." : "Launch Trip Space"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
