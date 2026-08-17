"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Gauge, Flame, ShieldAlert, Award } from "lucide-react";
import { VEHICLE_DATA } from "@/lib/vehicleData";
import { prefersReducedMotion } from "@/lib/animations";

export default function Performance() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.children;
      if (!cards) return;

      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="performance"
      ref={containerRef}
      className="relative py-32 bg-ktm-black overflow-hidden"
    >
      {/* Moving Ambient Orange Light Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-ktm-orange/15 rounded-full blur-[200px] pointer-events-none animate-glow-sweep" />

      {/* High-Tech Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-ktm-charcoal/80 border border-ktm-orange/40 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-4 shadow-[0_0_15px_rgba(255,102,0,0.2)]">
            <Flame className="w-3.5 h-3.5 text-ktm-orange" />
            <span>SECTION 04 // BENCHMARKS</span>
          </div>

          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.9] mb-6">
            BUILT FOR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ktm-white via-ktm-white to-ktm-orange text-glow-orange">
              PERFORMANCE.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-ktm-gray font-light max-w-xl mx-auto">
            High-output dynamics engineered to deliver immediate linear power delivery, razor-sharp turn-in, and crushing aerodynamic downforce.
          </p>

          {/* Explicit Placeholder Notice */}
          <div className="inline-flex items-center gap-2 mt-4 px-3 py-1 rounded bg-black/60 border border-white/10 text-[10px] font-mono text-ktm-gray">
            <ShieldAlert className="w-3 h-3 text-ktm-orange" />
            <span>CONCEPT BENCHMARKS • SPECIFICATION PLACEHOLDERS</span>
          </div>
        </div>

        {/* Specifications Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {VEHICLE_DATA.specs.map((spec, idx) => (
            <div
              key={spec.label}
              className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-ktm-orange/60 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between"
            >
              {/* Subtle Orange Glow Sweep On Card */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-ktm-orange/5 rounded-full blur-2xl group-hover:bg-ktm-orange/20 transition-all duration-500 pointer-events-none" />

              {/* Card Header */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-mono tracking-widest text-ktm-orange font-bold uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-ktm-orange" />
                  {spec.label}
                </span>
                {spec.isPlaceholder && (
                  <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-ktm-gray border border-white/5">
                    ESTIMATED
                  </span>
                )}
              </div>

              {/* Number Value */}
              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-6xl sm:text-7xl font-extrabold text-ktm-white tracking-tight group-hover:text-ktm-orange transition-colors">
                    {spec.value}
                  </span>
                  <span className="font-mono text-lg sm:text-xl font-bold text-ktm-orange">
                    {spec.unit}
                  </span>
                </div>
              </div>

              {/* Description & Detail */}
              <div className="pt-4 border-t border-white/5 text-xs text-ktm-gray leading-relaxed font-light">
                {spec.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
