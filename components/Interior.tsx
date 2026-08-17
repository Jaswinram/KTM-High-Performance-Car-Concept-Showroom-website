"use client";

import { useState } from "react";
import Image from "next/image";
import { Gauge, Sliders, ShieldCheck, Sparkles, X, ChevronRight, Eye } from "lucide-react";
import { VEHICLE_DATA } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

const COCKPIT_DETAILS = [
  {
    id: "wheel",
    title: "Motorsport Steering Wheel",
    category: "DRIVER INTERFACE",
    desc: "Formula-derived carbon wheel with integrated telemetry display, rev LED shift lights, and rotary traction dials.",
    image: "/images/interior/steering-dash.jpg",
    specs: "Carbon / Alcantara • 12 Function Triggers",
  },
  {
    id: "dash",
    title: "Digital Driver Matrix",
    category: "TELEMETRY",
    desc: "Ultra-high contrast OLED display configured for zero-latency lap timing, tire pressure monitoring, and delta telemetry.",
    image: "/images/interior/steering-dash.jpg",
    specs: "Custom Race UI • 60 FPS Refresh",
  },
  {
    id: "seats",
    title: "Carbon Monocoque Bucket Seats",
    category: "ERGONOMICS",
    desc: "Bespoke composite racing shells molded directly into the monocoque, equipped with 4-point FIA-spec harnesses.",
    image: "/images/interior/bucket-seats.jpg",
    specs: "Direct Chassis Mounting • Orange Harnesses",
  },
  {
    id: "console",
    title: "Machined Center Console",
    category: "CONTROLS",
    desc: "Solid billet aluminum control array featuring push-to-pass turbo boost, electronic handbrake, and starter switch.",
    image: "/images/interior/cockpit-wide.jpg",
    specs: "Aircraft Toggle Switches • Matte Twill Finish",
  },
];

export default function Interior() {
  const [selectedDetail, setSelectedDetail] = useState<typeof COCKPIT_DETAILS[0] | null>(null);
  const [isCockpitModalOpen, setIsCockpitModalOpen] = useState(false);

  return (
    <section id="interior" className="relative py-28 bg-ktm-black overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-ktm-orange/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-3">
              <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
              <span>SECTION 03 // COCKPIT ARCHITECTURE</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.95]">
              STEP <span className="text-ktm-orange">INSIDE.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm sm:text-base text-ktm-gray font-light mb-4">
              {VEHICLE_DATA.interior.subtitle}
            </p>
            <button
              onClick={() => setIsCockpitModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-ktm-charcoal border border-ktm-orange/60 hover:border-ktm-orange text-ktm-white font-mono text-xs font-bold tracking-widest uppercase rounded-none transition-all shadow-[0_0_20px_rgba(255,102,0,0.2)] hover:shadow-[0_0_30px_rgba(255,102,0,0.4)] interactive-target group"
            >
              <Eye className="w-4 h-4 text-ktm-orange" />
              {VEHICLE_DATA.interior.cta}
              <ChevronRight className="w-4 h-4 text-ktm-orange group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Hero Cockpit Wide Panorama */}
        <div className="relative w-full aspect-[21/9] min-h-[360px] rounded-2xl overflow-hidden glass-panel border border-white/10 mb-12 shadow-2xl group">
          <Image
            src="/images/interior/cockpit-wide.jpg"
            alt="KTM Cockpit Interior View"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ktm-black/95 via-ktm-black/30 to-transparent pointer-events-none" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
            <div>
              <div className="text-[11px] font-mono text-ktm-orange uppercase tracking-widest mb-1">
                IMMERSIVE ERGONOMICS
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-ktm-white">
                Focused Driver-Centric Cockpit
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-black/60 border border-white/10 rounded-full text-xs font-mono text-ktm-gray">
                FIA Track Ready
              </span>
              <span className="px-3 py-1 bg-ktm-orange/20 border border-ktm-orange/40 rounded-full text-xs font-mono text-ktm-orange">
                Carbon Monocoque
              </span>
            </div>
          </div>
        </div>

        {/* Cockpit Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COCKPIT_DETAILS.map((detail, idx) => (
            <div
              key={detail.id}
              onClick={() => setSelectedDetail(detail)}
              className="glass-panel p-6 rounded-xl border border-white/5 hover:border-ktm-orange/60 transition-all duration-300 group cursor-pointer interactive-target flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-ktm-orange tracking-widest uppercase">
                    {detail.category}
                  </span>
                  <span className="text-xs font-mono text-ktm-gray">0{idx + 1}</span>
                </div>
                <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-4 border border-white/5">
                  <Image
                    src={detail.image}
                    alt={detail.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h4 className="font-display font-bold text-base text-ktm-white mb-2 group-hover:text-ktm-orange transition-colors">
                  {detail.title}
                </h4>
                <p className="text-xs text-ktm-gray font-light leading-relaxed mb-4">
                  {detail.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 text-[10px] font-mono text-ktm-orange flex items-center justify-between">
                <span>{detail.specs}</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cockpit Inspection Lightbox / Modal */}
      {(isCockpitModalOpen || selectedDetail) && (
        <div className="fixed inset-0 z-50 bg-ktm-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="relative w-full max-w-4xl glass-panel-orange p-6 sm:p-8 rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={() => {
                setIsCockpitModalOpen(false);
                setSelectedDetail(null);
              }}
              className="absolute top-6 right-6 p-2 rounded-full bg-ktm-charcoal text-ktm-white hover:text-ktm-orange transition-colors border border-white/10 z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
                <Image
                  src={selectedDetail?.image || "/images/interior/steering-dash.jpg"}
                  alt={selectedDetail?.title || "Cockpit Inspection"}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ktm-orange text-ktm-black font-mono text-xs font-bold">
                  {selectedDetail?.category || "INTERIOR INSPECTION"}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ktm-white">
                  {selectedDetail?.title || "KTM Concept Cockpit Architecture"}
                </h3>
                <p className="text-sm text-ktm-gray leading-relaxed">
                  {selectedDetail?.desc ||
                    "Engineered strictly around the driver with lightweight carbon-fiber composite materials, precision aluminum dials, and competition telemetry screens."}
                </p>
                <div className="p-4 bg-ktm-black/60 rounded-xl border border-white/10 font-mono text-xs text-ktm-white space-y-2">
                  <div className="text-ktm-orange font-bold">// SPECIFICATION</div>
                  <div>{selectedDetail?.specs || "Full Race Telemetry & Integrated Harness"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
