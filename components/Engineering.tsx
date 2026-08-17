"use client";

import { useState } from "react";
import Image from "next/image";
import { Cpu, Cog, Disc, Layers, Wind, Shield, CheckCircle2, ChevronRight } from "lucide-react";
import { VEHICLE_DATA, EngineeringPoint } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

const ENGINEERING_ICONS: Record<string, any> = {
  engine: Cpu,
  transmission: Cog,
  suspension: Layers,
  brakes: Disc,
  cooling: Wind,
};

export default function Engineering() {
  const [activeSystemId, setActiveSystemId] = useState<string>("engine");
  const activeSystem =
    VEHICLE_DATA.engineering.systems.find((s) => s.id === activeSystemId) ||
    VEHICLE_DATA.engineering.systems[0];

  return (
    <section id="engineering" className="relative py-32 bg-ktm-charcoal/40 border-t border-b border-white/5 overflow-hidden">
      {/* Precision Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Orange Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ktm-orange/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-3">
            <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
            <span>SECTION 05 // POWERTRAIN & CHASSIS</span>
          </div>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.95] mb-4">
            ENGINEERED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ktm-white via-ktm-white to-ktm-orange">
              WITH PURPOSE.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-ktm-gray font-light">
            {VEHICLE_DATA.engineering.subheadline}
          </p>
        </div>

        {/* Engineering Interactive Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Visual Cutaway Presentation */}
          <div className="lg:col-span-7 relative aspect-[16/10] rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-2xl group">
            <Image
              src="/images/engineering/cutaway-engine.jpg"
              alt="Engineering Cutaway View"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />

            {/* Dark Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-ktm-black/90 via-transparent to-ktm-black/30 pointer-events-none" />

            {/* Technical Tracer Lines & Active Pulse Point */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Central Tracer Pin */}
              <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2">
                <div className="w-6 h-6 rounded-full border border-ktm-orange bg-ktm-orange/30 animate-ping" />
                <div className="w-2.5 h-2.5 rounded-full bg-ktm-orange absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_12px_#FF6600]" />
              </div>
            </div>

            {/* Bottom HUD Bar */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-10">
              <div className="glass-panel px-4 py-2 rounded-lg border border-white/10 font-mono text-xs text-ktm-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-ktm-orange font-bold uppercase">{activeSystem.category}</span>
                <span className="text-ktm-gray">• Active Schematic</span>
              </div>
              <div className="text-[11px] font-mono text-ktm-gray">
                CHASSIS X-RAY V2.4
              </div>
            </div>
          </div>

          {/* System Breakdown List */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            {VEHICLE_DATA.engineering.systems.map((system) => {
              const isActive = activeSystemId === system.id;
              const Icon = ENGINEERING_ICONS[system.id] || Cpu;

              return (
                <div
                  key={system.id}
                  onClick={() => setActiveSystemId(system.id)}
                  className={cn(
                    "p-5 rounded-xl transition-all duration-300 border cursor-pointer interactive-target group relative overflow-hidden",
                    isActive
                      ? "bg-ktm-card border-ktm-orange shadow-[0_0_20px_rgba(255,102,0,0.25)]"
                      : "bg-ktm-card/60 border-white/5 hover:border-white/20 hover:bg-ktm-card"
                  )}
                >
                  {/* Left Orange Border Highlight */}
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-ktm-orange" />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={cn(
                          "w-4 h-4 transition-colors",
                          isActive ? "text-ktm-orange" : "text-ktm-gray group-hover:text-ktm-white"
                        )}
                      />
                      <span className="text-[10px] font-mono font-bold tracking-widest text-ktm-orange uppercase">
                        {system.category}
                      </span>
                    </div>
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 transition-transform",
                        isActive ? "text-ktm-orange translate-x-1" : "text-ktm-gray"
                      )}
                    />
                  </div>

                  <h3 className="text-base font-display font-bold text-ktm-white mb-1">
                    {system.name}
                  </h3>

                  <p className="text-xs text-ktm-gray leading-relaxed font-light mb-3">
                    {system.description}
                  </p>

                  <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-ktm-white/80 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-ktm-orange" />
                    <span>{system.specs}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
