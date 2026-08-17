"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Eye, Info, Sparkles, ChevronRight, X, Layers } from "lucide-react";
import { VEHICLE_DATA, Hotspot } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

export default function ExploreCar() {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(VEHICLE_DATA.hotspots[0]);
  const [isZoomed, setIsZoomed] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleHotspotClick = (spot: Hotspot) => {
    if (activeHotspot?.id === spot.id) {
      setIsZoomed(!isZoomed);
    } else {
      setActiveHotspot(spot);
      setIsZoomed(true);
    }
  };

  return (
    <section id="explore" className="relative py-28 bg-ktm-black overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-ktm-orange/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
              <span>SECTION 01 // 360 INTERACTION</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-ktm-white tracking-tight uppercase">
              EXPLORE <span className="text-ktm-orange">EVERY DETAIL.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ktm-gray max-w-md font-light">
            Select interactive radar points on the concept bodywork to inspect racing aerodynamics, bespoke chassis components, and cockpit ergonomics.
          </p>
        </div>

        {/* Interactive Visual Stage */}
        <div
          ref={containerRef}
          className="relative w-full aspect-[16/9] min-h-[420px] max-h-[700px] rounded-2xl overflow-hidden glass-panel border border-white/10 group shadow-2xl"
        >
          {/* Main Visual Image with Dynamic Scale */}
          <div
            className={cn(
              "absolute inset-0 transition-transform duration-700 ease-out bg-cover bg-center",
              isZoomed && activeHotspot ? "scale-110" : "scale-100"
            )}
            style={{
              backgroundImage: `url(/images/exterior/hero-front.jpg)`,
              transformOrigin: activeHotspot
                ? `${activeHotspot.position.x}% ${activeHotspot.position.y}%`
                : "center center",
            }}
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ktm-black/90 via-transparent to-ktm-black/40 pointer-events-none" />

          {/* Interactive Hotspot Pins */}
          {VEHICLE_DATA.hotspots.map((spot) => {
            const isActive = activeHotspot?.id === spot.id;
            return (
              <div
                key={spot.id}
                style={{
                  left: `${spot.position.x}%`,
                  top: `${spot.position.y}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <button
                  onClick={() => handleHotspotClick(spot)}
                  aria-label={spot.title}
                  className={cn(
                    "relative group flex items-center justify-center interactive-target focus:outline-none transition-all duration-300",
                    isActive ? "scale-125" : "scale-100 hover:scale-110"
                  )}
                >
                  {/* Outer Pulsing Wave */}
                  <span
                    className={cn(
                      "absolute inset-0 rounded-full",
                      isActive ? "hotspot-pulse bg-ktm-orange/40" : "bg-ktm-orange/20 group-hover:bg-ktm-orange/40"
                    )}
                  />
                  {/* Central Indicator Ring */}
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all shadow-lg",
                      isActive
                        ? "bg-ktm-orange text-ktm-black border-2 border-white shadow-[0_0_20px_#FF6600]"
                        : "bg-ktm-charcoal/90 text-ktm-white border border-ktm-orange/60 group-hover:border-ktm-orange"
                    )}
                  >
                    {spot.number}
                  </div>
                </button>
              </div>
            );
          })}

          {/* Active Hotspot HUD Overlay Card */}
          {activeHotspot && (
            <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-md z-30 animate-fade-in">
              <div className="glass-panel-orange p-5 sm:p-6 rounded-xl relative overflow-hidden backdrop-blur-2xl">
                {/* Accent Top Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-ktm-orange via-ktm-orange-light to-transparent" />

                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-ktm-orange text-ktm-black text-[10px] font-mono font-bold">
                      {activeHotspot.number}
                    </span>
                    <h3 className="text-lg sm:text-xl font-display font-bold text-ktm-white tracking-wide">
                      {activeHotspot.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveHotspot(null)}
                    className="text-ktm-gray hover:text-ktm-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-ktm-gray leading-relaxed mb-4">
                  {activeHotspot.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-mono">
                  <span className="text-ktm-orange uppercase flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Aero Precision Active
                  </span>
                  <button
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="text-ktm-white hover:text-ktm-orange transition-colors flex items-center gap-1 underline underline-offset-4"
                  >
                    {isZoomed ? "Reset View" : "Zoom Camera"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* View Mode Switcher / Helper (Top Right) */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-full bg-ktm-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-ktm-white flex items-center gap-2">
              <Eye className="w-3.5 h-3.5 text-ktm-orange" />
              <span>CLICK RADAR PIN TO INSPECT</span>
            </div>
          </div>
        </div>

        {/* Hotspot Quick Select Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {VEHICLE_DATA.hotspots.map((spot) => {
            const isActive = activeHotspot?.id === spot.id;
            return (
              <button
                key={spot.id}
                onClick={() => handleHotspotClick(spot)}
                className={cn(
                  "p-4 rounded-xl text-left transition-all border interactive-target flex flex-col justify-between",
                  isActive
                    ? "bg-ktm-charcoal border-ktm-orange shadow-[0_0_20px_rgba(255,102,0,0.2)]"
                    : "bg-ktm-card/80 border-white/5 hover:border-white/20 hover:bg-ktm-charcoal/60"
                )}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="text-xs font-mono text-ktm-orange font-bold">
                    {spot.number}
                  </span>
                  <ChevronRight
                    className={cn(
                      "w-4 h-4 transition-transform",
                      isActive ? "text-ktm-orange translate-x-1" : "text-ktm-gray"
                    )}
                  />
                </div>
                <div className="text-sm font-display font-bold text-ktm-white">
                  {spot.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
