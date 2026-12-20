"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { 
  Compass, 
  Copy, 
  Check, 
  Plane, 
  CalendarDays, 
  Camera, 
  CreditCard, 
  MessageSquare, 
  Users, 
  MapPin, 
  ArrowLeft,
  LayoutDashboard,
  Share2
} from "lucide-react";
import { INITIAL_MEMBERS } from "@/lib/mock-data";

export default function TripLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const params = useParams();
  const pathname = usePathname();
  const rawCode = params?.code as string;
  const tripCode = rawCode ? rawCode.toUpperCase() : "GOA789";

  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(tripCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { name: "Overview", href: `/trip/${tripCode}`, icon: LayoutDashboard },
    { name: "Booking Hub", href: `/trip/${tripCode}/booking`, icon: Plane },
    { name: "Itinerary & Maps", href: `/trip/${tripCode}/itinerary`, icon: CalendarDays },
    { name: "Media Vault", href: `/trip/${tripCode}/vault`, icon: Camera },
    { name: "Split & Settle", href: `/trip/${tripCode}/expenses`, icon: CreditCard },
    { name: "Squad Chat", href: `/trip/${tripCode}/chat`, icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Trip Banner Header */}
      <div className="bg-white/95 border-b border-slate-200 sticky top-16 z-40 backdrop-blur-md shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Left: Back Link & Trip Title */}
            <div className="flex items-center space-x-3">
              <Link
                href="/"
                className="p-1.5 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="Back to Landing Page"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>

              <div>
                <div className="flex items-center space-x-2.5">
                  <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                    {tripCode === "GOA789" ? "Goa Monsoon Odyssey" : `Trip Space #${tripCode}`}
                  </h1>

                  {/* 6-Digit Code Badge */}
                  <button
                    onClick={copyCode}
                    className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100 transition-colors shadow-xs"
                    title="Click to copy 6-digit invite code"
                  >
                    <span>{tripCode}</span>
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center space-x-2 text-xs text-slate-500 mt-0.5">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{tripCode === "GOA789" ? "Goa, India" : "Custom Destination"}</span>
                  </span>
                  <span>•</span>
                  <span>Oct 23 - 26, 2026</span>
                </div>
              </div>
            </div>

            {/* Right: Squad Members & Invite Button */}
            <div className="flex items-center space-x-3 self-end md:self-auto">
              <div className="flex -space-x-2 overflow-hidden items-center">
                {INITIAL_MEMBERS.slice(0, 4).map((member) => (
                  <div
                    key={member.id}
                    title={member.name}
                    className="w-7 h-7 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-sky-700 shadow-xs"
                  >
                    {member.avatar}
                  </div>
                ))}
                {INITIAL_MEMBERS.length > 4 && (
                  <div className="w-7 h-7 rounded-full bg-sky-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-sky-700">
                    +{INITIAL_MEMBERS.length - 4}
                  </div>
                )}
              </div>

              <button
                onClick={copyCode}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-500 hover:bg-sky-600 text-white shadow-xs transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copied ? "Code Copied!" : "Invite Squad"}</span>
              </button>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto pt-3 mt-2 border-t border-slate-100 no-scrollbar">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = pathname === tab.href;
              return (
                <Link
                  key={tab.name}
                  href={tab.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-sky-50 text-sky-700 border border-sky-200 shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Page Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </div>
    </div>
  );
}
