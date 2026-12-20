"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { 
  Camera, 
  Upload, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Check, 
  Eye, 
  X, 
  Download, 
  Filter, 
  Cpu
} from "lucide-react";
import { INITIAL_MEDIA, MediaItem } from "@/lib/mock-data";

export default function MediaVaultPage() {
  const params = useParams();
  const tripCode = (params?.code as string)?.toUpperCase() || "GOA789";

  const [mediaList, setMediaList] = useState<MediaItem[]>(INITIAL_MEDIA);
  const [selectedDayFilter, setSelectedDayFilter] = useState<number | "ALL">("ALL");
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionProgress, setCompressionProgress] = useState<string | null>(null);
  const [previewMedia, setPreviewMedia] = useState<MediaItem | null>(null);

  const filteredMedia = selectedDayFilter === "ALL" 
    ? mediaList 
    : mediaList.filter((m) => m.dayNumber === selectedDayFilter);

  const handleSimulatedUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);
    setCompressionProgress("Reading camera EXIF GPS tags & timestamps...");

    setTimeout(() => {
      setCompressionProgress("Compressing on client (Canvas/WebWorker): 11.4MB → 680KB (94% saved)...");
      setTimeout(() => {
        setIsCompressing(false);
        setCompressionProgress(null);

        const newMedia: MediaItem = {
          id: `upload-${Date.now()}`,
          url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
          title: file.name.replace(/\.[^/.]+$/, ""),
          uploader: "You (Member)",
          dayNumber: 2,
          location: "Calangute Beach (15.5439° N, 73.7554° E)",
          coordinates: { lat: 15.5439, lng: 73.7554 },
          takenAt: "Just now (Auto-Tagged from EXIF)",
          originalSize: "11.4 MB",
          compressedSize: "680 KB",
        };

        setMediaList([newMedia, ...mediaList]);
      }, 700);
    }, 600);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <Camera className="w-6 h-6 text-amber-400" />
            <span>Shared Media Vault & EXIF Archive</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Group code #{tripCode}. Photos compressed in-browser before upload & auto-tagged with GPS coordinates.
          </p>
        </div>

        {/* Upload Trigger Button */}
        <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-coral-600 hover:from-amber-400 hover:to-coral-500 shadow-md shadow-amber-500/20 transition-all self-start sm:self-auto">
          <Upload className="w-4 h-4" />
          <span>Upload & Auto-Compress</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleSimulatedUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Client-Side Compression Progress Banner */}
      {isCompressing && (
        <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-800 text-amber-300 text-xs flex items-center space-x-3 animate-pulse">
          <Cpu className="w-5 h-5 text-amber-400 shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-white">Client-Side Compression Active</p>
            <p className="text-amber-200">{compressionProgress}</p>
          </div>
        </div>
      )}

      {/* Filter Tabs by Day */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800">
        <button
          onClick={() => setSelectedDayFilter("ALL")}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            selectedDayFilter === "ALL"
              ? "bg-amber-500 text-white"
              : "bg-slate-900 text-slate-400 hover:text-white"
          }`}
        >
          All Photos ({mediaList.length})
        </button>

        {[1, 2, 3, 4].map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDayFilter(d)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedDayFilter === d
                ? "bg-amber-500 text-white"
                : "bg-slate-900 text-slate-400 hover:text-white"
            }`}
          >
            Day {d} Photos
          </button>
        ))}
      </div>

      {/* Masonry-Style Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredMedia.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setPreviewMedia(photo)}
            className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer shadow-lg hover:shadow-amber-500/10 flex flex-col justify-between"
          >
            <div className="relative h-52 overflow-hidden bg-slate-950">
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-xs text-white font-medium flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Click to view EXIF detail</span>
                </span>
              </div>
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900/90 text-amber-400 border border-slate-700 backdrop-blur-sm">
                Day {photo.dayNumber}
              </span>
            </div>

            <div className="p-3.5 space-y-1.5 bg-slate-900">
              <h4 className="text-sm font-bold text-white truncate">{photo.title}</h4>
              <p className="text-[11px] text-slate-400 flex items-center space-x-1 truncate">
                <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                <span className="truncate">{photo.location}</span>
              </p>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
                <span>By {photo.uploader}</span>
                <span className="text-emerald-400 font-mono">
                  {photo.compressedSize} (was {photo.originalSize})
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox / EXIF Detail Modal */}
      {previewMedia && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl space-y-4">
            <button
              onClick={() => setPreviewMedia(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white border border-slate-700"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="h-72 w-full bg-slate-950 overflow-hidden">
              <img
                src={previewMedia.url}
                alt={previewMedia.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold text-white">{previewMedia.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">Uploaded by {previewMedia.uploader}</p>
              </div>

              {/* EXIF Metadata Grid */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px]">Extracted GPS Geotag</span>
                  <span className="font-semibold text-white flex items-center space-x-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    <span>{previewMedia.location}</span>
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px]">EXIF Timestamp</span>
                  <span className="font-semibold text-white flex items-center space-x-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{previewMedia.takenAt}</span>
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px]">Assigned Itinerary Day</span>
                  <span className="font-semibold text-white mt-0.5 block">
                    Day {previewMedia.dayNumber} (Auto-Matched)
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px]">Client Compression Ratio</span>
                  <span className="font-semibold text-emerald-400 mt-0.5 block">
                    {previewMedia.originalSize} → {previewMedia.compressedSize} (94% bandwidth saved)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
