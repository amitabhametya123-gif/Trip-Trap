"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  Star, 
  MapPin, 
  ArrowRight, 
  Compass
} from "lucide-react";

interface PackageTrip {
  code: string;
  title: string;
  destination: string;
  imageUrl: string;
  duration: string;
  rating: number;
  reviews: number;
  pricePerPerson: number;
  tag: string;
  features: string[];
}

const PACKAGES: PackageTrip[] = [
  {
    code: "GOA789",
    title: "Goa Coastal Monsoon Odyssey",
    destination: "Goa, India",
    imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop",
    duration: "4 Days / 3 Nights",
    rating: 4.92,
    reviews: 3410,
    pricePerPerson: 14200,
    tag: "Trending Squad Trip",
    features: ["IndiGo Flights Included", "Private North Goa Villa", "Sunset Catamaran Charter", "Scuba Pass"],
  },
  {
    code: "BALI88",
    title: "Bali Tropical Villa & Sunset Safari",
    destination: "Uluwatu & Ubud, Indonesia",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop",
    duration: "6 Days / 5 Nights",
    rating: 4.96,
    reviews: 1840,
    pricePerPerson: 28500,
    tag: "Island & Surfing",
    features: ["Infinity Pool Villa", "Mount Batur Sunrise Trek", "Reef Snorkel & Speedboat", "Floating Breakfast"],
  },
  {
    code: "ALPS01",
    title: "Swiss Alps & Matterhorn Glacier Trail",
    destination: "Zermatt & Interlaken, Switzerland",
    imageUrl: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1000&auto=format&fit=crop",
    duration: "7 Days / 6 Nights",
    rating: 4.98,
    reviews: 2150,
    pricePerPerson: 84900,
    tag: "Snow & Alpine Luxury",
    features: ["Matterhorn 3883m Glacier Pass", "Glacier Express Panorama Train", "Luxury Ski Chalet", "Swiss Fondue Night"],
  },
  {
    code: "KYO99",
    title: "Kyoto Heritage & Zen Bamboo Trails",
    destination: "Kyoto & Nara, Japan",
    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop",
    duration: "5 Days / 4 Nights",
    rating: 4.97,
    reviews: 1620,
    pricePerPerson: 68000,
    tag: "Culture & Zen",
    features: ["Shinkansen Bullet Train", "Traditional Machiya Stay", "Gion Geisha Tour", "Matcha Ceremony"],
  },
];

export default function CuratedPackages() {
  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200">
            <Compass className="w-3.5 h-3.5" />
            <span>Curated Squad Itineraries with 1-Click Launch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Trending Squad Escapes
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Pre-assembled multi-day trips with verified flights, vetted squad villas, daily schedules, and shared budgeting ready to explore.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.code}
              className="bg-white rounded-3xl border border-slate-200 hover:border-sky-400 overflow-hidden flex flex-col justify-between transition-all hover:shadow-2xl group shadow-sm"
            >
              {/* Photo */}
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={pkg.imageUrl}
                  alt={pkg.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500 text-white shadow-sm">
                    {pkg.tag}
                  </span>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/90 text-amber-600 backdrop-blur-md shadow-xs">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span>{pkg.rating}</span>
                  </span>
                </div>

                <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-xs text-white font-medium">
                  <span className="flex items-center space-x-1 drop-shadow">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    <span>{pkg.destination}</span>
                  </span>
                  <span className="text-emerald-300 font-bold drop-shadow">{pkg.duration}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-200">
                      CODE: {pkg.code}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">({pkg.reviews} reviews)</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base group-hover:text-sky-600 transition-colors">
                    {pkg.title}
                  </h3>

                  <div className="space-y-1 pt-1 text-xs text-slate-600">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 truncate">
                        <span className="text-emerald-600 text-[10px] font-bold">✓</span>
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">From</span>
                    <div className="text-lg font-black text-slate-900">
                      ₹{pkg.pricePerPerson.toLocaleString("en-IN")}
                    </div>
                  </div>

                  <Link
                    href={`/trip/${pkg.code}`}
                    className="inline-flex items-center space-x-1 px-4 py-2 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-sm shadow-sky-500/20 transition-all hover:scale-105"
                  >
                    <span>Launch</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
