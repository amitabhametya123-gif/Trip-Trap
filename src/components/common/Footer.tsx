import Link from "next/link";
import { Compass, Sparkles, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center shadow-md shadow-sky-500/20">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">TripTrap</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              The premier collaborative travel super-app. Sliding destination discovery, real-time booking, interactive voting itineraries, shared EXIF vaults, and automated UPI debt settlement.
            </p>
            <div className="flex items-center space-x-2 text-xs text-sky-600 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Built for high-velocity global travel squads</span>
            </div>
          </div>

          {/* Travel Super-App Modules */}
          <div>
            <h4 className="text-slate-900 font-bold mb-3 text-xs uppercase tracking-wider">
              Travel Modules
            </h4>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="#booking-engine-section" className="hover:text-sky-600 transition-colors">
                  ✈️ Flights & Villa Reservations
                </Link>
              </li>
              <li>
                <Link href="#itinerary-planner-section" className="hover:text-sky-600 transition-colors">
                  🗺️ Day-by-Day Timeline & Squad Voting
                </Link>
              </li>
              <li>
                <Link href="#fintech-section" className="hover:text-sky-600 transition-colors">
                  💳 Squad Split & Instant UPI QR Settler
                </Link>
              </li>
              <li>
                <Link href="#packing-section" className="hover:text-sky-600 transition-colors">
                  🎒 Smart Travel Packing Checklist
                </Link>
              </li>
              <li>
                <Link href="#vault-section" className="hover:text-sky-600 transition-colors">
                  📸 EXIF Geotagged Photo Stream
                </Link>
              </li>
            </ul>
          </div>

          {/* Curated Squad Spaces */}
          <div>
            <h4 className="text-slate-900 font-bold mb-3 text-xs uppercase tracking-wider">
              Trending Squad Spaces
            </h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <Link href="/trip/GOA789" className="hover:text-sky-600 transition-colors flex items-center space-x-1.5">
                  <span className="font-mono text-sky-600">GOA789</span>
                  <span className="text-slate-600 font-normal">• Goa Monsoon Odyssey</span>
                </Link>
              </li>
              <li>
                <Link href="/trip/GOA789" className="hover:text-amber-600 transition-colors flex items-center space-x-1.5">
                  <span className="font-mono text-amber-600">BALI88</span>
                  <span className="text-slate-600 font-normal">• Bali Island & Cliff Villas</span>
                </Link>
              </li>
              <li>
                <Link href="/trip/GOA789" className="hover:text-indigo-600 transition-colors flex items-center space-x-1.5">
                  <span className="font-mono text-indigo-600">ALPS01</span>
                  <span className="text-slate-600 font-normal">• Swiss Alps Glacier Retreat</span>
                </Link>
              </li>
              <li>
                <Link href="/trip/GOA789" className="hover:text-rose-600 transition-colors flex items-center space-x-1.5">
                  <span className="font-mono text-rose-600">KYO99</span>
                  <span className="text-slate-600 font-normal">• Kyoto Zen & Cherry Trails</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Guarantee & Trust */}
          <div className="space-y-3">
            <h4 className="text-slate-900 font-bold mb-3 text-xs uppercase tracking-wider">
              Squad Guarantee
            </h4>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-600 space-y-2 shadow-xs">
              <div className="flex items-center space-x-1.5 text-emerald-600 font-bold">
                <Shield className="w-3.5 h-3.5" />
                <span>Zero Guest Sign-Up</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                Share a 6-digit trip code with friends. They jump straight into the itinerary, photos, and expense ledger without registering.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 TripTrap Technologies. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="hover:text-slate-700 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-700 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-700 cursor-pointer">Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
