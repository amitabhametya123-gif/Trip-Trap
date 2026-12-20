"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Camera, 
  MapPin, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Upload, 
  Maximize2, 
  Cpu
} from "lucide-react";

export interface VaultPhoto {
  id: string;
  url: string;
  title: string;
  location: string;
  day: number;
  uploader: string;
  takenAt: string;
  cameraInfo: string;
  coordinates: string;
  savedSize: string;
}

const SAMPLE_VAULT_PHOTOS: VaultPhoto[] = [
  {
    id: "v-1",
    url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1400&auto=format&fit=crop",
    title: "Vagator Sunset Golden Hour",
    location: "Vagator Beach Cliff, North Goa",
    day: 1,
    uploader: "Amitabha",
    takenAt: "06:14 PM • Oct 23, 2026",
    cameraInfo: "Sony A7 IV • 24-70mm f/2.8 • ISO 100",
    coordinates: "15.5976° N, 73.7438° E",
    savedSize: "14.2 MB → 720 KB (95% saved)",
  },
  {
    id: "v-2",
    url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1400&auto=format&fit=crop",
    title: "Grande Island Scuba Coral Dive",
    location: "Grande Island, South Goa",
    day: 2,
    uploader: "Rohan",
    takenAt: "10:45 AM • Oct 24, 2026",
    cameraInfo: "GoPro Hero 12 • 4K Wide • Underwater Housing",
    coordinates: "15.3524° N, 73.7619° E",
    savedSize: "18.8 MB → 840 KB (96% saved)",
  },
  {
    id: "v-3",
    url: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1400&auto=format&fit=crop",
    title: "Fort Aguada Sea Ramparts",
    location: "Candolim Portuguese Bastion",
    day: 1,
    uploader: "Priya",
    takenAt: "11:20 AM • Oct 23, 2026",
    cameraInfo: "iPhone 15 Pro • 3x Telephoto • ProRAW",
    coordinates: "15.4925° N, 73.7736° E",
    savedSize: "22.5 MB → 910 KB (96% saved)",
  },
  {
    id: "v-4",
    url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1400&auto=format&fit=crop",
    title: "Fisherman's Wharf Tiger Prawns",
    location: "Cavelossim Riverfront",
    day: 1,
    uploader: "Sneha",
    takenAt: "02:15 PM • Oct 23, 2026",
    cameraInfo: "iPhone 15 Pro • Portrait Mode",
    coordinates: "15.1764° N, 73.9482° E",
    savedSize: "11.1 MB → 550 KB (95% saved)",
  },
  {
    id: "v-5",
    url: "https://images.unsplash.com/photo-1582650625119-3a31f841807d?q=80&w=1400&auto=format&fit=crop",
    title: "Fontainhas Latin Mansions",
    location: "Panjim Latin Quarter",
    day: 2,
    uploader: "Aarav",
    takenAt: "03:40 PM • Oct 24, 2026",
    cameraInfo: "Fujifilm X-T5 • 35mm f/1.4",
    coordinates: "15.4989° N, 73.8322° E",
    savedSize: "16.4 MB → 780 KB (95% saved)",
  },
  {
    id: "v-6",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop",
    title: "Catamaran Mandovi Sailing",
    location: "Mandovi Estuary / Open Sea",
    day: 1,
    uploader: "Amitabha",
    takenAt: "05:45 PM • Oct 23, 2026",
    cameraInfo: "Sony A7 IV • 24mm f/1.4 GM",
    coordinates: "15.5012° N, 73.8190° E",
    savedSize: "24.0 MB → 960 KB (96% saved)",
  },
];

export default function PhotoVaultGallery() {
  const [photos, setPhotos] = useState<VaultPhoto[]>(SAMPLE_VAULT_PHOTOS);
  const [activeDay, setActiveDay] = useState<number | "ALL">("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const filteredPhotos = activeDay === "ALL"
    ? photos
    : photos.filter((p) => p.day === activeDay);

  const handleSimulatedUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadStatus("Reading camera EXIF metadata & GPS tags...");

    setTimeout(() => {
      setUploadStatus("In-browser client compression: 16.2 MB → 690 KB (96% reduction)...");
      setTimeout(() => {
        const addedPhoto: VaultPhoto = {
          id: `v-${Date.now()}`,
          url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400&auto=format&fit=crop",
          title: file.name.replace(/\.[^/.]+$/, ""),
          location: "Calangute Shoreline",
          day: 1,
          uploader: "You (Member)",
          takenAt: "Just now (Auto-Tagged)",
          cameraInfo: "Client EXIF Extracted",
          coordinates: "15.5439° N, 73.7554° E",
          savedSize: "16.2 MB → 690 KB (96% saved)",
        };

        setPhotos([addedPhoto, ...photos]);
        setIsUploading(false);
        setUploadStatus(null);
      }, 700);
    }, 600);
  };

  const nextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
  };

  const prevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const currentLightboxPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="vault-section" className="py-16 sm:py-24 bg-slate-50/80 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold border border-rose-200">
              <Camera className="w-3.5 h-3.5" />
              <span>Auto-Organized EXIF Vault & Real Photo Lightbox</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Shared Squad Photo Stream
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Original full-res photos compressed 95% in your browser before upload, preserving GPS coordinates, day-mapping, and camera metadata.
            </p>
          </div>

          {/* Upload Button */}
          <label className="cursor-pointer inline-flex items-center space-x-2 px-5 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 shadow-md shadow-rose-500/20 transition-all hover:scale-105 active:scale-95 text-xs sm:text-sm self-start md:self-auto">
            <Upload className="w-4 h-4" />
            <span>Upload Squad Photo</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleSimulatedUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Upload feedback */}
        {isUploading && (
          <div className="mb-6 p-4 rounded-2xl bg-white border border-rose-300 flex items-center space-x-3 text-xs text-rose-600 font-medium shadow-sm animate-pulse">
            <Cpu className="w-4 h-4 text-rose-500 animate-spin" />
            <span>{uploadStatus}</span>
          </div>
        )}

        {/* Filter by Day */}
        <div className="flex items-center space-x-2 pb-4 mb-6 overflow-x-auto no-scrollbar">
          {["ALL", 1, 2, 3].map((d) => (
            <button
              key={d}
              onClick={() => setActiveDay(d as any)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all ${
                activeDay === d
                  ? "bg-rose-500 text-white shadow-md shadow-rose-500/20"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200"
              }`}
            >
              {d === "ALL" ? "All Photos" : `Day 0${d}`}
            </button>
          ))}
          <span className="text-xs text-slate-500 ml-2 font-medium">
            ({filteredPhotos.length} Photos Captured)
          </span>
        </div>

        {/* Photo Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setLightboxIndex(index)}
              className="group relative bg-white rounded-3xl border border-slate-200 hover:border-rose-300 overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={photo.url}
                  alt={photo.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Day Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 text-slate-900 backdrop-blur-md shadow-sm">
                    Day 0{photo.day}
                  </span>
                </div>

                {/* Lightbox trigger icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-3 left-3 right-3 space-y-1">
                  <h4 className="text-sm font-bold text-white drop-shadow truncate">
                    {photo.title}
                  </h4>
                  <div className="flex items-center space-x-1 text-xs text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                    <span className="truncate">{photo.location}</span>
                  </div>
                </div>
              </div>

              {/* EXIF Metadata Strip */}
              <div className="p-3.5 bg-white border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="truncate font-semibold text-slate-700">By {photo.uploader}</span>
                <span className="text-emerald-600 font-mono font-bold">{photo.savedSize}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Carousel Modal */}
      {lightboxIndex !== null && currentLightboxPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-black flex items-center justify-center transition-colors shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Nav arrows */}
          <button
            onClick={prevLightbox}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/20 hover:bg-rose-500 text-white flex items-center justify-center transition-all shadow-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextLightbox}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/20 hover:bg-rose-500 text-white flex items-center justify-center transition-all shadow-xl"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Container */}
          <div className="max-w-4xl w-full max-h-[90vh] flex flex-col rounded-3xl overflow-hidden bg-white shadow-2xl">
            <div className="relative w-full h-[60vh] bg-black">
              <Image
                src={currentLightboxPhoto.url}
                alt={currentLightboxPhoto.title}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700">
                    Day 0{currentLightboxPhoto.day}
                  </span>
                  <span className="text-xs text-slate-500">{currentLightboxPhoto.takenAt}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{currentLightboxPhoto.title}</h3>
                <p className="text-xs text-slate-600 flex items-center space-x-1 mt-0.5 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{currentLightboxPhoto.location} ({currentLightboxPhoto.coordinates})</span>
                </p>
              </div>

              <div className="text-right text-xs text-slate-500 space-y-1">
                <div>Captured by <span className="text-slate-900 font-bold">{currentLightboxPhoto.uploader}</span></div>
                <div className="text-slate-400 text-[11px] font-mono">{currentLightboxPhoto.cameraInfo}</div>
                <div className="text-emerald-600 font-bold">{currentLightboxPhoto.savedSize}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
