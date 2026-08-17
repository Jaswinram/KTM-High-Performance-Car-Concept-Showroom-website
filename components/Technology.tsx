"use client";

import Image from "next/image";
import { Cpu, Radio, ShieldCheck, Gauge, ArrowUpRight } from "lucide-react";
import { VEHICLE_DATA } from "@/lib/vehicleData";

const TECH_CARDS = [
  {
    id: "cockpit",
    title: "DIGITAL COCKPIT",
    quote: "Information exactly where you need it.",
    desc: "Dual high-definition OLED displays configured for ultra-fast response with real-time lap telemetry, tire heat maps, and customizable race HUD presets.",
    badge: "TELEMETRY OS",
    image: "/images/interior/steering-dash.jpg",
    icon: Radio,
  },
  {
    id: "controls",
    title: "DRIVER CONTROLS",
    quote: "Designed around the driver.",
    desc: "Tactile haptic rotaries, steering wheel paddle switches, and push-to-pass turbo boost controls machined from aerospace alloy for instant muscular reflex.",
    badge: "HAPTIC ARCHITECTURE",
    image: "/images/interior/cockpit-wide.jpg",
    icon: Cpu,
  },
  {
    id: "safety",
    title: "ADVANCED SAFETY",
    quote: "Confidence on every journey.",
    desc: "Integrated carbon safety tub with FIA-standard rollover structure, multi-stage traction control, and rapid-deployment high-G restraint systems.",
    badge: "FIA CARBON CELL",
    image: "/images/exterior/side-aero.jpg",
    icon: ShieldCheck,
  },
  {
    id: "systems",
    title: "PERFORMANCE SYSTEMS",
    quote: "Technology working behind the scenes.",
    desc: "Active aerodynamic flaps, predictive torque vectoring across rear axles, and adaptive damping algorithms computing road camber 1,000 times per second.",
    badge: "VECTORING AI",
    image: "/images/engineering/cutaway-engine.jpg",
    icon: Gauge,
  },
];

export default function Technology() {
  return (
    <section id="technology" className="relative py-32 bg-ktm-black overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-ktm-orange/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
              <span>SECTION 06 // INTELLIGENCE & TELEMETRY</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.95]">
              INTELLIGENT <span className="text-ktm-orange">TECH.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ktm-gray max-w-md font-light">
            Every software algorithm and telemetry channel is developed to elevate driver control rather than dilute the raw mechanical sensation.
          </p>
        </div>

        {/* Asymmetrical Cinematic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TECH_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="group relative min-h-[420px] rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-ktm-orange/60 transition-all duration-500 flex flex-col justify-end p-8 sm:p-10 shadow-2xl interactive-target"
              >
                {/* Background Image Visual with Cinematic Parallax Scale */}
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out opacity-40 group-hover:opacity-60"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ktm-black via-ktm-black/80 to-transparent" />

                {/* Top Badge Row */}
                <div className="absolute top-8 left-8 right-8 flex items-center justify-between z-10">
                  <div className="px-3 py-1 rounded-full bg-ktm-black/80 border border-white/10 text-[10px] font-mono text-ktm-orange tracking-widest font-bold uppercase backdrop-blur-md">
                    {card.badge}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-ktm-charcoal/80 border border-white/10 flex items-center justify-center text-ktm-white group-hover:bg-ktm-orange group-hover:text-ktm-black transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Content Overlay */}
                <div className="relative z-10 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ktm-white tracking-wide group-hover:text-ktm-orange transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-mono text-ktm-orange font-medium">
                    "{card.quote}"
                  </p>

                  <p className="text-xs sm:text-sm text-ktm-gray font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
