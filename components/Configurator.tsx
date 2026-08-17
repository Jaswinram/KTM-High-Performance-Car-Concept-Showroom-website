"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Sparkles, Layers, Sliders, RefreshCw, Bookmark, ArrowRight } from "lucide-react";
import { VEHICLE_DATA, ConfigOption } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

type ConfigTab = "color" | "wheels" | "interior" | "accent";

export default function Configurator() {
  const [activeTab, setActiveTab] = useState<ConfigTab>("color");
  const [selectedColor, setSelectedColor] = useState<ConfigOption>(
    VEHICLE_DATA.configurator.colors[0]
  );
  const [selectedWheel, setSelectedWheel] = useState<ConfigOption>(
    VEHICLE_DATA.configurator.wheels[0]
  );
  const [selectedInterior, setSelectedInterior] = useState<ConfigOption>(
    VEHICLE_DATA.configurator.interiors[0]
  );
  const [selectedAccent, setSelectedAccent] = useState<ConfigOption>(
    VEHICLE_DATA.configurator.accents[0]
  );
  const [isSaved, setIsSaved] = useState(false);

  // Dynamic visual style based on color and accent selection
  const getColorFilter = () => {
    switch (selectedColor.id) {
      case "stealth-black":
        return "brightness(0.75) contrast(1.25) grayscale(0.85)";
      case "cyber-white":
        return "brightness(1.25) contrast(1.1) hue-rotate(180deg) saturate(0.2)";
      case "titanium-silver":
        return "brightness(1.05) contrast(1.15) grayscale(0.6)";
      default:
        return "none"; // KTM Orange default
    }
  };

  const getAmbientGlow = () => {
    if (selectedAccent.id === "accent-cyan") return "rgba(0, 229, 255, 0.35)";
    if (selectedColor.id === "cyber-white") return "rgba(234, 236, 239, 0.25)";
    return "rgba(255, 102, 0, 0.35)";
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const scrollToTestDrive = () => {
    const el = document.getElementById("test-drive");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="configurator" className="relative py-32 bg-ktm-charcoal/30 border-t border-b border-white/5 overflow-hidden">
      {/* Dynamic Background Ambient Glow that shifts based on user selection */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[190px] pointer-events-none transition-all duration-700"
        style={{ backgroundColor: getAmbientGlow() }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
              <span>SECTION 07 // BESPOKE STUDIO</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.95]">
              MAKE IT <span className="text-ktm-orange">YOURS.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ktm-gray max-w-md font-light">
            {VEHICLE_DATA.configurator.subheadline}
          </p>
        </div>

        {/* Studio Canvas Stage */}
        <div className="relative w-full aspect-[16/9] min-h-[380px] max-h-[640px] rounded-3xl overflow-hidden glass-panel border border-white/10 mb-8 shadow-2xl group">
          {/* Main Visual with Dynamic Hue Filter */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out"
            style={{
              backgroundImage:
                activeTab === "interior"
                  ? "url(/images/interior/cockpit-wide.jpg)"
                  : "url(/images/exterior/hero-front.jpg)",
              filter: activeTab === "interior" ? "none" : getColorFilter(),
            }}
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ktm-black/90 via-transparent to-ktm-black/40 pointer-events-none" />

          {/* Top Config Status Pill */}
          <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
            <div className="glass-panel px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ktm-orange animate-pulse" />
              <span className="text-xs font-mono text-ktm-white">
                SPEC: <strong className="text-ktm-orange">{selectedColor.name}</strong> • {selectedWheel.name}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => {
                  setSelectedColor(VEHICLE_DATA.configurator.colors[0]);
                  setSelectedWheel(VEHICLE_DATA.configurator.wheels[0]);
                  setSelectedInterior(VEHICLE_DATA.configurator.interiors[0]);
                  setSelectedAccent(VEHICLE_DATA.configurator.accents[0]);
                }}
                className="p-2 rounded-full bg-ktm-black/80 text-ktm-gray hover:text-ktm-white border border-white/10 transition-colors"
                title="Reset Configuration"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Selected Details Badge */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
            <div>
              <div className="text-[10px] font-mono text-ktm-orange uppercase tracking-widest mb-1">
                CURRENT SELECTION
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-ktm-white">
                {activeTab === "color" && selectedColor.name}
                {activeTab === "wheels" && selectedWheel.name}
                {activeTab === "interior" && selectedInterior.name}
                {activeTab === "accent" && selectedAccent.name}
              </h3>
              <p className="text-xs text-ktm-gray font-light max-w-lg mt-1">
                {activeTab === "color" && selectedColor.description}
                {activeTab === "wheels" && selectedWheel.description}
                {activeTab === "interior" && selectedInterior.description}
                {activeTab === "accent" && selectedAccent.description}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSave}
                className="px-4 py-2.5 rounded-lg bg-ktm-charcoal border border-white/10 hover:border-ktm-orange text-xs font-mono text-ktm-white flex items-center gap-2 transition-all interactive-target"
              >
                {isSaved ? <Check className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4 text-ktm-orange" />}
                {isSaved ? "CONFIG SAVED" : "SAVE SPEC"}
              </button>

              <button
                onClick={scrollToTestDrive}
                className="px-5 py-2.5 rounded-lg bg-ktm-orange hover:bg-ktm-orange-light text-ktm-black text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-2 shadow-[0_0_20px_rgba(255,102,0,0.4)] transition-all interactive-target"
              >
                BOOK THIS SPEC
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-center border-b border-white/10 mb-8 space-x-2 sm:space-x-8 overflow-x-auto pb-2">
          {(
            [
              { id: "color", label: "01 // EXTERIOR COLOR" },
              { id: "wheels", label: "02 // WHEEL PACKAGE" },
              { id: "interior", label: "03 // INTERIOR TRIM" },
              { id: "accent", label: "04 // AERO ACCENTS" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "py-3 px-3 sm:px-4 text-xs font-mono tracking-wider transition-all duration-300 border-b-2 whitespace-nowrap interactive-target",
                activeTab === tab.id
                  ? "border-ktm-orange text-ktm-white font-bold"
                  : "border-transparent text-ktm-gray hover:text-ktm-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Option Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeTab === "color" &&
            VEHICLE_DATA.configurator.colors.map((color) => {
              const isSelected = selectedColor.id === color.id;
              return (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "p-5 rounded-2xl text-left transition-all duration-300 border interactive-target group relative flex flex-col justify-between",
                    isSelected
                      ? "bg-ktm-card border-ktm-orange shadow-[0_0_25px_rgba(255,102,0,0.25)]"
                      : "bg-ktm-card/50 border-white/5 hover:border-white/20 hover:bg-ktm-card"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-white/20 shadow-md"
                      style={{ backgroundColor: color.colorHex }}
                    />
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-ktm-orange text-ktm-black flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-ktm-white mb-1">
                      {color.name}
                    </h4>
                    <span className="text-[10px] font-mono text-ktm-orange uppercase">
                      {color.finish}
                    </span>
                  </div>
                </button>
              );
            })}

          {activeTab === "wheels" &&
            VEHICLE_DATA.configurator.wheels.map((wheel) => {
              const isSelected = selectedWheel.id === wheel.id;
              return (
                <button
                  key={wheel.id}
                  onClick={() => setSelectedWheel(wheel)}
                  className={cn(
                    "p-5 rounded-2xl text-left transition-all duration-300 border interactive-target group relative flex flex-col justify-between",
                    isSelected
                      ? "bg-ktm-card border-ktm-orange shadow-[0_0_25px_rgba(255,102,0,0.25)]"
                      : "bg-ktm-card/50 border-white/5 hover:border-white/20 hover:bg-ktm-card"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-ktm-orange font-bold uppercase">
                      WHEEL SPEC
                    </span>
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-ktm-orange text-ktm-black flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-ktm-white mb-1">
                      {wheel.name}
                    </h4>
                    <p className="text-xs text-ktm-gray font-light line-clamp-2">
                      {wheel.description}
                    </p>
                  </div>
                </button>
              );
            })}

          {activeTab === "interior" &&
            VEHICLE_DATA.configurator.interiors.map((interior) => {
              const isSelected = selectedInterior.id === interior.id;
              return (
                <button
                  key={interior.id}
                  onClick={() => setSelectedInterior(interior)}
                  className={cn(
                    "p-5 rounded-2xl text-left transition-all duration-300 border interactive-target group relative flex flex-col justify-between",
                    isSelected
                      ? "bg-ktm-card border-ktm-orange shadow-[0_0_25px_rgba(255,102,0,0.25)]"
                      : "bg-ktm-card/50 border-white/5 hover:border-white/20 hover:bg-ktm-card"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-ktm-orange font-bold uppercase">
                      CABIN TRIM
                    </span>
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-ktm-orange text-ktm-black flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-ktm-white mb-1">
                      {interior.name}
                    </h4>
                    <p className="text-xs text-ktm-gray font-light line-clamp-2">
                      {interior.description}
                    </p>
                  </div>
                </button>
              );
            })}

          {activeTab === "accent" &&
            VEHICLE_DATA.configurator.accents.map((accent) => {
              const isSelected = selectedAccent.id === accent.id;
              return (
                <button
                  key={accent.id}
                  onClick={() => setSelectedAccent(accent)}
                  className={cn(
                    "p-5 rounded-2xl text-left transition-all duration-300 border interactive-target group relative flex flex-col justify-between",
                    isSelected
                      ? "bg-ktm-card border-ktm-orange shadow-[0_0_25px_rgba(255,102,0,0.25)]"
                      : "bg-ktm-card/50 border-white/5 hover:border-white/20 hover:bg-ktm-card"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-white/20 shadow-md"
                      style={{ backgroundColor: accent.colorHex }}
                    />
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-ktm-orange text-ktm-black flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm sm:text-base text-ktm-white mb-1">
                      {accent.name}
                    </h4>
                    <p className="text-xs text-ktm-gray font-light line-clamp-2">
                      {accent.description}
                    </p>
                  </div>
                </button>
              );
            })}
        </div>
      </div>
    </section>
  );
}
