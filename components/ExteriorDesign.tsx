"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Compass, Shield, Wind, Sparkles } from "lucide-react";
import { VEHICLE_DATA } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

const ANGLES = [
  {
    id: "front",
    name: "AGGRESSIVE FRONT",
    tagline: "Designed to command attention.",
    description: "Low drag front apron with active splitters directing airflow through carbon brake ducts and hood extractors.",
    image: "/images/exterior/front-angle.jpg",
    metric: "45% Downforce Ratio",
    icon: Shield,
  },
  {
    id: "profile",
    name: "AERODYNAMIC PROFILE",
    tagline: "Form shaped by performance.",
    description: "Bespoke carbon-fiber side skirts and sculpted flank channels that feed cold air into the mid-mounted engine.",
    image: "/images/exterior/side-aero.jpg",
    metric: "0.31 Cd Resistance",
    icon: Wind,
  },
  {
    id: "lighting",
    name: "SIGNATURE LIGHTING",
    tagline: "Technology with attitude.",
    description: "Adaptive LED matrix headlamps with KTM sharp signature light guide that adjusts beam geometry dynamically at speed.",
    image: "/images/exterior/hero-front.jpg",
    metric: "800m Beam Distance",
    icon: Sparkles,
  },
  {
    id: "rear",
    name: "PERFORMANCE REAR",
    tagline: "Built for control.",
    description: "Full-width carbon active rear wing and deep dual-channel Venturi diffuser providing immense high-speed stability.",
    image: "/images/exterior/rear-diffuser.jpg",
    metric: "620kg Downforce",
    icon: Compass,
  },
];

export default function ExteriorDesign() {
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const activeAngle = ANGLES[activeAngleIndex];

  return (
    <section id="design" className="relative py-28 bg-ktm-charcoal/50 border-t border-b border-white/5 overflow-hidden">
      {/* Precision Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Atmospheric Orange Glow */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-ktm-orange/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
            <span>SECTION 02 // EXTERIOR DESIGN</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.95] mb-4">
            DESIGNED TO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ktm-white via-ktm-white to-ktm-orange">
              BE SEEN.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-ktm-gray font-light max-w-xl">
            {VEHICLE_DATA.exteriorDesign.intro}
          </p>
        </div>

        {/* Cinematic Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Visual Display */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-2xl">
            <Image
              src={activeAngle.image}
              alt={activeAngle.name}
              fill
              className="object-cover transition-all duration-700 ease-out"
              priority
            />

            {/* Dark Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-ktm-black/90 via-transparent to-ktm-black/30 pointer-events-none" />

            {/* Bottom In-Image Badge */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-10">
              <div className="glass-panel px-4 py-2 rounded-lg border border-white/10 flex items-center gap-3">
                <activeAngle.icon className="w-5 h-5 text-ktm-orange" />
                <div>
                  <div className="text-[10px] font-mono text-ktm-gray uppercase">TELEMETRY BENCHMARK</div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-ktm-white">
                    {activeAngle.metric}
                  </div>
                </div>
              </div>

              {/* Angle Counter */}
              <div className="px-3 py-1.5 rounded-full bg-ktm-black/80 border border-white/10 font-mono text-xs text-ktm-white">
                <span className="text-ktm-orange font-bold">0{activeAngleIndex + 1}</span> / 0{ANGLES.length}
              </div>
            </div>
          </div>

          {/* Interactive Feature Selector Column */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            {ANGLES.map((angle, idx) => {
              const isActive = activeAngleIndex === idx;
              const Icon = angle.icon;

              return (
                <button
                  key={angle.id}
                  onClick={() => setActiveAngleIndex(idx)}
                  className={cn(
                    "p-5 rounded-xl text-left transition-all duration-300 border interactive-target relative overflow-hidden group",
                    isActive
                      ? "bg-ktm-card border-ktm-orange shadow-[0_0_25px_rgba(255,102,0,0.25)]"
                      : "bg-ktm-card/50 border-white/5 hover:border-white/20 hover:bg-ktm-card/90"
                  )}
                >
                  {/* Left Active Orange Bar */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-ktm-orange" />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon
                        className={cn(
                          "w-4 h-4 transition-colors",
                          isActive ? "text-ktm-orange" : "text-ktm-gray group-hover:text-ktm-white"
                        )}
                      />
                      <h3 className="font-display font-bold text-sm sm:text-base text-ktm-white tracking-wide">
                        {angle.name}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-ktm-orange">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs text-ktm-orange font-mono mb-1 font-medium">
                    "{angle.tagline}"
                  </p>

                  <p className="text-xs text-ktm-gray leading-relaxed font-light">
                    {angle.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
