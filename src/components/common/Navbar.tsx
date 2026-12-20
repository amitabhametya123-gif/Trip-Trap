"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { 
  Compass, 
  Menu, 
  X, 
  PlusCircle, 
  KeyRound, 
  Train,
  CalendarDays, 
  CreditCard, 
  Luggage, 
  Camera,
  LogIn,
  LogOut
} from "lucide-react";
import GroupCodeModal from "@/components/landing/GroupCodeModal";
import LoginModal, { AuthUser } from "@/components/auth/LoginModal";

const AUTH_STORAGE_KEY = "triptrap_user";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"join" | "create">("join");
  const [currency, setCurrency] = useState<"INR" | "USD" | "EUR">("INR");

  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Restore saved user and trigger login popup after a few seconds when entering the website
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        setAuthUser(JSON.parse(saved));
        return;
      }
    } catch {
      // ignore storage errors
    }

    timer = setTimeout(() => {
      setIsLoginModalOpen(true);
    }, 3000);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  const handleLoginSuccess = (user: AuthUser) => {
    setAuthUser(user);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // ignore storage errors
    }
    setIsLoginModalOpen(false);
  };

  const handleSignOut = () => {
    setAuthUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setMobileMenuOpen(false);
  };

  const openModal = (mode: "join" | "create") => {
    setModalMode(mode);
    setIsCodeModalOpen(true);
    setMobileMenuOpen(false);
  };

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/95 border-b border-slate-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform duration-200">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-slate-900">
                  TripTrap
                </span>
                <span className="text-[9px] uppercase tracking-widest text-sky-600 font-bold -mt-1">
                  Travel Super-App
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 text-xs sm:text-sm font-semibold text-slate-700">
              <button
                onClick={() => scrollTo("booking-engine-section")}
                className="hover:text-orange-600 transition-colors flex items-center space-x-1.5"
              >
                <Train className="w-3.5 h-3.5 text-orange-600" />
                <span>IRCTC Trains & Flights</span>
              </button>

              <button
                onClick={() => scrollTo("itinerary-planner-section")}
                className="hover:text-sky-600 transition-colors flex items-center space-x-1.5"
              >
                <CalendarDays className="w-3.5 h-3.5 text-indigo-500" />
                <span>Itinerary</span>
              </button>

              <button
                onClick={() => scrollTo("fintech-section")}
                className="hover:text-sky-600 transition-colors flex items-center space-x-1.5"
              >
                <CreditCard className="w-3.5 h-3.5 text-emerald-500" />
                <span>Split & UPI</span>
              </button>

              <button
                onClick={() => scrollTo("packing-section")}
                className="hover:text-sky-600 transition-colors flex items-center space-x-1.5"
              >
                <Luggage className="w-3.5 h-3.5 text-amber-500" />
                <span>Packing</span>
              </button>

              <button
                onClick={() => scrollTo("vault-section")}
                className="hover:text-sky-600 transition-colors flex items-center space-x-1.5"
              >
                <Camera className="w-3.5 h-3.5 text-rose-500" />
                <span>Photo Vault</span>
              </button>
            </nav>

            {/* Currency Selector + Auth + CTA Buttons */}
            <div className="hidden md:flex items-center space-x-2.5">
              {/* Currency pill */}
              <div className="flex items-center rounded-lg bg-slate-100 border border-slate-200 p-0.5 text-xs font-semibold text-slate-600">
                <button
                  onClick={() => setCurrency("INR")}
                  className={`px-2 py-1 rounded-md transition-colors ${
                    currency === "INR" ? "bg-white text-slate-900 shadow-sm font-bold" : "hover:text-slate-900"
                  }`}
                >
                  ₹ INR
                </button>
                <button
                  onClick={() => setCurrency("USD")}
                  className={`px-2 py-1 rounded-md transition-colors ${
                    currency === "USD" ? "bg-white text-slate-900 shadow-sm font-bold" : "hover:text-slate-900"
                  }`}
                >
                  $ USD
                </button>
              </div>

              <button
                onClick={() => openModal("join")}
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all shadow-sm"
              >
                <KeyRound className="w-3.5 h-3.5 text-amber-500" />
                <span>Enter Code</span>
              </button>

              <button
                onClick={() => openModal("create")}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 transition-all hover:scale-105 active:scale-95"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Plan Trip</span>
              </button>

              {authUser ? (
                <div className="flex items-center space-x-2 pl-1">
                  <div className="inline-flex items-center space-x-2 px-2.5 py-1.5 rounded-xl bg-sky-50 border border-sky-200">
                    <span className="w-6 h-6 rounded-full bg-sky-500 text-white text-[10px] font-black flex items-center justify-center">
                      {authUser.avatarUrl}
                    </span>
                    <span className="text-xs font-bold text-slate-800 max-w-[90px] truncate">
                      {authUser.name}
                    </span>
                  </div>
                  <button
                    onClick={handleSignOut}
                    title="Sign Out"
                    aria-label="Sign Out"
                    className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-all"
                >
                  <LogIn className="w-3.5 h-3.5 text-sky-600" />
                  <span>Sign In</span>
                </button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <div className="lg:hidden flex items-center space-x-2">
              {authUser ? (
                <button
                  onClick={handleSignOut}
                  className="w-8 h-8 rounded-full bg-sky-500 text-white text-[11px] font-black flex items-center justify-center shadow-sm"
                  title={`Signed in as ${authUser.name} (tap to sign out)`}
                >
                  {authUser.avatarUrl}
                </button>
              ) : (
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="p-2 text-sky-600 bg-sky-50 rounded-lg border border-sky-200"
                  aria-label="Sign In"
                >
                  <LogIn className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => openModal("join")}
                className="p-2 text-amber-600 bg-slate-100 rounded-lg border border-slate-200 text-xs font-mono font-bold"
                aria-label="Enter Code"
              >
                <KeyRound className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-4 pt-2 pb-6 space-y-3 bg-white border-b border-slate-200 shadow-lg animate-in slide-in-from-top-4 duration-200">
            <div className="flex flex-col space-y-2 text-slate-700 font-semibold text-sm">
              <button
                onClick={() => scrollTo("booking-engine-section")}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 text-left flex items-center space-x-2"
              >
                <Train className="w-4 h-4 text-orange-600" />
                <span>IRCTC Trains & Flights Booking</span>
              </button>
              <button
                onClick={() => scrollTo("itinerary-planner-section")}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 text-left flex items-center space-x-2"
              >
                <CalendarDays className="w-4 h-4 text-indigo-500" />
                <span>Squad Itinerary & Voting</span>
              </button>
              <button
                onClick={() => scrollTo("fintech-section")}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 text-left flex items-center space-x-2"
              >
                <CreditCard className="w-4 h-4 text-emerald-500" />
                <span>Expense Splitter & UPI</span>
              </button>
              <button
                onClick={() => scrollTo("packing-section")}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 text-left flex items-center space-x-2"
              >
                <Luggage className="w-4 h-4 text-amber-500" />
                <span>Packing Checklist</span>
              </button>
              <button
                onClick={() => scrollTo("vault-section")}
                className="px-3 py-2 rounded-lg hover:bg-slate-100 text-left flex items-center space-x-2"
              >
                <Camera className="w-4 h-4 text-rose-500" />
                <span>Media Vault Stream</span>
              </button>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col space-y-2">
              {authUser ? (
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out ({authUser.name})</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsLoginModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold text-slate-900 bg-slate-100 border border-slate-300"
                >
                  <LogIn className="w-4 h-4 text-sky-600" />
                  <span>Sign In / Create Account</span>
                </button>
              )}
              <button
                onClick={() => openModal("create")}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Create New Squad Trip</span>
              </button>
              <button
                onClick={() => openModal("join")}
                className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200"
              >
                <KeyRound className="w-4 h-4 text-amber-600" />
                <span>Join with 6-Digit Code</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Group Code Modal */}
      <GroupCodeModal
        isOpen={isCodeModalOpen}
        mode={modalMode}
        onClose={() => setIsCodeModalOpen(false)}
      />

      {/* Auto-Triggered & On-Demand Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
      />
    </>
  );
}
