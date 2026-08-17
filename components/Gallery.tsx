"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Eye, X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from "lucide-react";
import { VEHICLE_DATA, GalleryItem } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "ALL VISUALS" },
  { id: "exterior", label: "EXTERIOR" },
  { id: "interior", label: "COCKPIT" },
  { id: "engineering", label: "ENGINEERING" },
  { id: "track", label: "TRACK" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? VEHICLE_DATA.gallery
      : VEHICLE_DATA.gallery.filter((item) => item.category === activeCategory);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : null));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  return (
    <section id="gallery" className="relative py-32 bg-ktm-black overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-ktm-orange/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
              <span>SECTION 08 // VISUAL ARCHIVE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.95]">
              GALLERY <span className="text-ktm-orange">SHOWCASE.</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-300 interactive-target",
                  activeCategory === cat.id
                    ? "bg-ktm-orange text-ktm-black font-bold shadow-[0_0_15px_rgba(255,102,0,0.4)]"
                    : "bg-ktm-charcoal text-ktm-gray hover:text-ktm-white border border-white/5 hover:border-white/20"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className={cn(
                "group relative rounded-2xl overflow-hidden glass-panel border border-white/10 hover:border-ktm-orange transition-all duration-500 cursor-pointer interactive-target shadow-xl",
                item.aspect === "wide" ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
              )}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Hover Dark Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-ktm-black/95 via-ktm-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Orange Bottom Line on Hover */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-ktm-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Top View Icon */}
              <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-ktm-black/70 border border-white/10 flex items-center justify-center text-ktm-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4 text-ktm-orange" />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-10 space-y-1">
                <div className="text-[10px] font-mono text-ktm-orange font-bold uppercase tracking-widest">
                  {item.category}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-ktm-white">
                  {item.title}
                </h3>
                <p className="text-xs text-ktm-gray font-light line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {currentItem && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-ktm-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fade-in"
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-ktm-charcoal text-ktm-white hover:text-ktm-orange border border-white/10 transition-colors z-20"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-ktm-charcoal/80 text-ktm-white hover:text-ktm-orange border border-white/10 transition-colors z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-ktm-charcoal/80 text-ktm-white hover:text-ktm-orange border border-white/10 transition-colors z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
          >
            <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src={currentItem.image}
                alt={currentItem.title}
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="w-full flex items-center justify-between mt-4 px-2">
              <div>
                <div className="text-xs font-mono text-ktm-orange uppercase">
                  {currentItem.category} • 0{(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </div>
                <h4 className="text-lg font-display font-bold text-ktm-white">
                  {currentItem.title}
                </h4>
                <p className="text-xs text-ktm-gray">{currentItem.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
