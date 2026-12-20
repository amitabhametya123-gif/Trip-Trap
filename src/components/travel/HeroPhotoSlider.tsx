"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Star, 
  Calendar, 
  Compass, 
  Sparkles, 
  ArrowRight, 
  Pause, 
  Play, 
  Sun, 
  CloudSun, 
  Flame,
  ShieldCheck,
  Users
} from "lucide-react";

export interface TravelDestinationSlide {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  country: string;
  imageUrl: string;
  tag: string;
  badgeColor: string;
  rating: number;
  reviewsCount: number;
  temperature: string;
  weatherCondition: string;
  startingPrice: string;
  duration: string;
  highlights: string[];
  groupCode?: string;
}

export const SLIDES_DATA: TravelDestinationSlide[] = [
  {
    id: "bali-indonesia",
    title: "Bali Tropical Paradise",
    subtitle: "Cliffside ocean villas, Uluwatu sunsets, and turquoise coral lagoons with private squad infinity pools.",
    location: "Uluwatu & Ubud",
    country: "Indonesia",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop",
    tag: "Island & Beach Escape",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    rating: 4.96,
    reviewsCount: 1840,
    temperature: "29°C",
    weatherCondition: "Sunny & Breezy",
    startingPrice: "₹28,500",
    duration: "6 Days / 5 Nights",
    highlights: ["Infinity Pool Stays", "Reef Snorkeling", "Uluwatu Sunset Bar", "Sacred Monkey Forest"],
    groupCode: "BALI88",
  },
  {
    id: "swiss-alps-zermatt",
    title: "Swiss Alpine Wonderland",
    subtitle: "Towering Matterhorn peaks, panoramic glass train journeys, fireside chalets, and fondue squad dinners.",
    location: "Zermatt & Interlaken",
    country: "Switzerland",
    imageUrl: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=2000&auto=format&fit=crop",
    tag: "Mountain & Snow Adventure",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    rating: 4.98,
    reviewsCount: 2150,
    temperature: "3°C",
    weatherCondition: "Crisp Snow",
    startingPrice: "₹84,900",
    duration: "7 Days / 6 Nights",
    highlights: ["Matterhorn Glacier Paradise", "Glacier Express", "Luxury Chalet", "Alpine Fondue"],
    groupCode: "ALPS01",
  },
  {
    id: "goa-monsoon-odyssey",
    title: "Goa Coastal Odyssey",
    subtitle: "Pristine palm-lined Vagator cliffs, Portuguese heritage villas, scuba diving, and sunrise catamaran parties.",
    location: "North & South Goa",
    country: "India",
    imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=2000&auto=format&fit=crop",
    tag: "Trending Squad Trip",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    rating: 4.92,
    reviewsCount: 3410,
    temperature: "28°C",
    weatherCondition: "Tropical Sun",
    startingPrice: "₹14,200",
    duration: "4 Days / 3 Nights",
    highlights: ["Aguada Fort Vantage", "Catamaran Cruise", "Curlies Sunset Shack", "Old Goa Heritage"],
    groupCode: "GOA789",
  },
  {
    id: "kyoto-japan",
    title: "Kyoto Heritage & Zen",
    subtitle: "Arashiyama bamboo groves, traditional wooden machiya stays, Fushimi Inari torii gates, and matcha ceremonies.",
    location: "Kyoto & Nara",
    country: "Japan",
    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop",
    tag: "Culture & Zen Retreat",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    rating: 4.97,
    reviewsCount: 1620,
    temperature: "19°C",
    weatherCondition: "Pleasant",
    startingPrice: "₹68,000",
    duration: "5 Days / 4 Nights",
    highlights: ["Fushimi Inari Shrine", "Bamboo Forest", "Gion Geisha District", "Bullet Train Ride"],
    groupCode: "KYO99",
  },
  {
    id: "santorini-greece",
    title: "Santorini Aegean Caldera",
    subtitle: "White-washed cliffside suites, infinity pools over the Mediterranean, fiery Oia sunsets, and yacht charters.",
    location: "Oia & Fira",
    country: "Greece",
    imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2000&auto=format&fit=crop",
    tag: "Luxury Coastal Haven",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    rating: 4.95,
    reviewsCount: 1980,
    temperature: "24°C",
    weatherCondition: "Sunny Sky",
    startingPrice: "₹76,500",
    duration: "6 Days / 5 Nights",
    highlights: ["Caldera Sunset Cruise", "Cliff Infinity Pool", "Red Beach Walk", "Wine Tasting"],
    groupCode: "SANTO7",
  },
  {
    id: "amalfi-italy",
    title: "Amalfi Coast Dolce Vita",
    subtitle: "Dramatic pastel cliffside towns, private speedboats to Capri, lemon groves, and authentic seaside trattorias.",
    location: "Positano & Amalfi",
    country: "Italy",
    imageUrl: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2000&auto=format&fit=crop",
    tag: "Romantic & Squad Getaway",
    badgeColor: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    rating: 4.94,
    reviewsCount: 1490,
    temperature: "23°C",
    weatherCondition: "Sea Breeze",
    startingPrice: "₹72,400",
    duration: "5 Days / 4 Nights",
    highlights: ["Positano Yacht Tour", "Capri Blue Grotto", "Cliffside Pasta Class", "Ravello Gardens"],
    groupCode: "AMALFI",
  },
];

interface HeroPhotoSliderProps {
  onSelectDestination?: (destination: TravelDestinationSlide) => void;
  onOpenCreateModal?: () => void;
}

export default function HeroPhotoSlider({
  onSelectDestination,
  onOpenCreateModal,
}: HeroPhotoSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const SLIDE_DURATION = 6000; // 6 seconds per slide

  const currentSlide = SLIDES_DATA[currentIndex];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES_DATA.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES_DATA.length) % SLIDES_DATA.length);
    setProgress(0);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  // Autoplay timer with progress bar
  useEffect(() => {
    if (!isPlaying) return;

    const intervalTime = 100;
    const step = (intervalTime / SLIDE_DURATION) * 100;

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(progressTimer);
  }, [isPlaying, currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-slate-950 select-none">
      {/* Main Full-Height Slider Container */}
      <div className="relative h-[620px] sm:h-[680px] lg:h-[720px] w-full">
        {SLIDES_DATA.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Background Image with Zoom & Next.js optimized loader */}
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className={`object-cover object-center transition-transform duration-10000 ease-out ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                  sizes="100vw"
                />

                {/* Multi-layered cinematic gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/40 to-transparent" />
                <div className="absolute inset-0 bg-sky-950/20 mix-blend-multiply" />
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end pb-24 sm:pb-28 lg:pb-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
                <div className="max-w-3xl space-y-4">
                  {/* Eyebrow: Category Pill + Weather + Live Rating */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md ${slide.badgeColor}`}>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{slide.tag}</span>
                    </span>

                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900/80 text-amber-300 border border-amber-500/30 backdrop-blur-md">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-bold">{slide.rating}</span>
                      <span className="text-slate-400 text-[11px]">({slide.reviewsCount} reviews)</span>
                    </span>

                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900/80 text-sky-300 border border-sky-500/30 backdrop-blur-md">
                      <CloudSun className="w-3.5 h-3.5 text-sky-400" />
                      <span>{slide.temperature}</span>
                      <span className="text-slate-400">• {slide.weatherCondition}</span>
                    </span>
                  </div>

                  {/* Destination Title & Country */}
                  <div>
                    <div className="flex items-center space-x-2 text-slate-300 text-xs sm:text-sm font-semibold mb-1">
                      <MapPin className="w-4 h-4 text-sky-400" />
                      <span>{slide.location}, {slide.country}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-emerald-400">{slide.duration}</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] drop-shadow-md">
                      {slide.title}
                    </h1>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl line-clamp-2 sm:line-clamp-3 drop-shadow">
                    {slide.subtitle}
                  </p>

                  {/* Highlights Tags */}
                  <div className="hidden sm:flex flex-wrap gap-2 pt-1">
                    {slide.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-colors"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons & Pricing */}
                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <Link
                      href={slide.groupCode ? `/trip/${slide.groupCode}` : `/trip/GOA789`}
                      className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-xl shadow-sky-500/30 transition-all hover:scale-105 active:scale-95 text-sm sm:text-base"
                    >
                      <Compass className="w-4 h-4" />
                      <span>Explore Trip Space ({slide.groupCode || "DEMO"})</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <button
                      onClick={() => {
                        if (onSelectDestination) {
                          onSelectDestination(slide);
                        } else {
                          const element = document.getElementById("booking-engine-section");
                          element?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl font-bold text-white bg-white/20 hover:bg-white hover:text-slate-900 border border-white/40 transition-all text-sm sm:text-base backdrop-blur-md shadow-md"
                    >
                      <Calendar className="w-4 h-4 text-sky-400 group-hover:text-sky-600" />
                      <span>View Flights & Hotels</span>
                    </button>

                    <div className="pl-2 flex flex-col">
                      <span className="text-[11px] text-slate-400 uppercase tracking-wider">Squad Rate From</span>
                      <span className="text-xl sm:text-2xl font-black text-emerald-400">
                        {slide.startingPrice}
                        <span className="text-xs text-slate-400 font-normal"> / person</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel Navigation Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-slate-950/70 hover:bg-sky-600 text-white flex items-center justify-center border border-white/20 backdrop-blur-md shadow-xl transition-all hover:scale-110 active:scale-90"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-slate-950/70 hover:bg-sky-600 text-white flex items-center justify-center border border-white/20 backdrop-blur-md shadow-xl transition-all hover:scale-110 active:scale-90"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Floating Top-Right Controls: Autoplay toggle + Slide counter */}
        <div className="absolute top-6 right-6 sm:right-12 z-30 flex items-center space-x-3 bg-slate-950/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs text-white">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause Autoplay" : "Resume Autoplay"}
            className="flex items-center space-x-1.5 text-slate-300 hover:text-white transition-colors"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-[11px]">Auto</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-[11px]">Paused</span>
              </>
            )}
          </button>
          <span className="text-slate-600">|</span>
          <span className="font-mono font-bold text-sky-400">
            0{currentIndex + 1} <span className="text-slate-500 font-normal">/ 0{SLIDES_DATA.length}</span>
          </span>
        </div>

        {/* Bottom Thumbnail Strip & Slide Progress Indicators */}
        <div className="absolute bottom-4 left-0 right-0 z-30 px-4 sm:px-8 max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Progress bar line */}
          <div className="flex-1 max-w-xs h-1 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-100 ease-linear rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Miniature Destination Thumbnails */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
            {SLIDES_DATA.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => goToSlide(idx)}
                className={`group relative flex items-center space-x-2 px-3 py-1.5 rounded-xl transition-all backdrop-blur-md border ${
                  idx === currentIndex
                    ? "bg-sky-500/30 border-sky-400 text-white scale-105 shadow-lg shadow-sky-500/20"
                    : "bg-slate-900/60 border-white/10 text-slate-400 hover:text-white hover:border-white/30"
                }`}
              >
                <div className="relative w-6 h-6 rounded-md overflow-hidden flex-shrink-0">
                  <Image
                    src={slide.imageUrl}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    sizes="24px"
                  />
                </div>
                <span className="text-xs font-semibold whitespace-nowrap hidden md:inline">
                  {slide.location.split("&")[0].trim()}
                </span>
                {idx === currentIndex && (
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

