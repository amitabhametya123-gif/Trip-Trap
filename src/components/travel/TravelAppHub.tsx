"use client";

import { useState } from "react";
import HeroPhotoSlider, { TravelDestinationSlide } from "./HeroPhotoSlider";
import TravelSearchWidget from "./TravelSearchWidget";
import BookingEngine from "./BookingEngine";
import ItineraryPlanner from "./ItineraryPlanner";
import ExpenseSettler from "./ExpenseSettler";
import PackingChecklist from "./PackingChecklist";
import PhotoVaultGallery from "./PhotoVaultGallery";
import CuratedPackages from "./CuratedPackages";
import GroupCodeModal from "@/components/landing/GroupCodeModal";
import { 
  Plane, 
  Train,
  CalendarDays, 
  CreditCard, 
  Luggage, 
  Camera, 
  Compass, 
  Sparkles
} from "lucide-react";

export default function TravelAppHub() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"join" | "create">("create");

  const openCreateModal = () => {
    setModalMode("create");
    setModalOpen(true);
  };

  const openJoinModal = () => {
    setModalMode("join");
    setModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900">
      {/* 1. Real Sliding Photos Hero Carousel */}
      <HeroPhotoSlider
        onSelectDestination={(dest) => {
          scrollToSection("booking-engine-section");
        }}
        onOpenCreateModal={openCreateModal}
      />

      {/* 2. Interactive All-in-One Travel Search Bar */}
      <TravelSearchWidget
        onSearchFlights={(params) => {
          scrollToSection("booking-engine-section");
        }}
        onSearchHotels={(params) => {
          scrollToSection("booking-engine-section");
        }}
        onEnterTripCode={(code) => {
          window.location.href = `/trip/${code}`;
        }}
        onOpenCreateTrip={openCreateModal}
      />

      {/* Quick Travel Feature Jump Bar */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-y border-slate-200 py-3 mt-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
            <span className="text-slate-400 uppercase tracking-wider text-[10px] hidden md:inline">
              Super-App Functions:
            </span>

            <button
              onClick={() => scrollToSection("booking-engine-section")}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 transition-all whitespace-nowrap font-bold"
            >
              <Train className="w-3.5 h-3.5 text-orange-600" />
              <span>IRCTC Trains & Flights</span>
            </button>

            <button
              onClick={() => scrollToSection("itinerary-planner-section")}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 border border-slate-200 transition-all whitespace-nowrap font-medium"
            >
              <CalendarDays className="w-3.5 h-3.5 text-indigo-500" />
              <span>Itinerary & Voting</span>
            </button>

            <button
              onClick={() => scrollToSection("fintech-section")}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-600 border border-slate-200 transition-all whitespace-nowrap font-medium"
            >
              <CreditCard className="w-3.5 h-3.5 text-emerald-500" />
              <span>Split Bills & UPI</span>
            </button>

            <button
              onClick={() => scrollToSection("packing-section")}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-600 border border-slate-200 transition-all whitespace-nowrap font-medium"
            >
              <Luggage className="w-3.5 h-3.5 text-amber-500" />
              <span>Packing Checklist</span>
            </button>

            <button
              onClick={() => scrollToSection("vault-section")}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-600 border border-slate-200 transition-all whitespace-nowrap font-medium"
            >
              <Camera className="w-3.5 h-3.5 text-rose-500" />
              <span>Photo Vault</span>
            </button>
          </div>

          <button
            onClick={openCreateModal}
            className="flex-shrink-0 inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>New Squad Trip</span>
          </button>
        </div>
      </div>

      {/* 3. Live Booking Engine (Flights & Stays with E-Ticket generation) */}
      <BookingEngine />

      {/* 4. Day-by-Day Interactive Itinerary Planner with Voting & Weather */}
      <ItineraryPlanner />

      {/* 5. Smart Travel Split & UPI Instant Settler */}
      <ExpenseSettler />

      {/* 6. Squad Packing Checklist */}
      <div id="packing-section">
        <PackingChecklist />
      </div>

      {/* 7. Auto-Organized EXIF Photo Stream & Lightbox Carousel */}
      <PhotoVaultGallery />

      {/* 8. Curated Squad Travel Packages */}
      <CuratedPackages />

      {/* Trip Modal */}
      <GroupCodeModal
        isOpen={modalOpen}
        mode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
