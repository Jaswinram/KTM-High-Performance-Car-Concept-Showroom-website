"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ChevronRight, Gauge, Zap } from "lucide-react";
import CinematicVideo from "./CinematicVideo";
import { VEHICLE_DATA } from "@/lib/vehicleData";
import { prefersReducedMotion } from "@/lib/animations";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const headlineLine1Ref = useRef<HTMLHeadingElement | null>(null);
  const headlineLine2Ref = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null);
  const telemetryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3 }
      )
        .fromTo(
          [headlineLine1Ref.current, headlineLine2Ref.current],
          { opacity: 0, y: 60, skewY: 4 },
          { opacity: 1, y: 0, skewY: 0, duration: 1.2, stagger: 0.18 },
          "-=0.6"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.7"
        )
        .fromTo(
          ctaRef.current?.children || [],
          { opacity: 0, y: 20, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15 },
          "-=0.5"
        )
        .fromTo(
          telemetryRef.current,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 1 },
          "-=0.6"
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.5"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-ktm-black"
    >
      {/* Background Cinematic Video */}
      <CinematicVideo
        src="/videos/ktm-showroom.mp4"
        poster="/images/exterior/hero-front.jpg"
        priority={true}
        className="absolute inset-0 z-0"
        overlayClassName="bg-gradient-to-t from-ktm-black via-ktm-black/50 to-ktm-black/70"
      />

      {/* Atmospheric Orange Ambient Flares */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-ktm-orange/15 rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-ktm-orange/10 rounded-full blur-[160px] pointer-events-none -z-0" />

      {/* Precision HUD Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none z-[1]" />

      {/* Live Concept Telemetry HUD Pill (Desktop Left) */}
      <div
        ref={telemetryRef}
        className="hidden xl:flex absolute left-10 top-1/2 -translate-y-1/2 z-10 flex-col gap-4 p-4 glass-panel rounded-lg border border-white/10"
      >
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="w-2 h-2 rounded-full bg-ktm-orange animate-ping" />
          <span className="text-[10px] font-mono tracking-widest text-ktm-orange font-bold uppercase">
            LIVE TELEMETRY
          </span>
        </div>
        <div className="space-y-3 font-mono text-xs">
          <div>
            <div className="text-[10px] text-ktm-gray">CHASSIS AERO</div>
            <div className="text-ktm-white font-semibold flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-ktm-orange" />
              <span>ACTIVE FLOW 620KG</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] text-ktm-gray">POWERPLANT</div>
            <div className="text-ktm-white font-semibold flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-ktm-orange" />
              <span>580+ HP CONCEPT</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] text-ktm-gray">STATUS</div>
            <div className="text-emerald-400 font-semibold text-[11px]">SHOWROOM READY</div>
          </div>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center pt-16">
        {/* Label */}
        <div
          ref={labelRef}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ktm-charcoal/80 border border-ktm-orange/40 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(255,102,0,0.25)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-ktm-orange" />
          <span className="text-[11px] font-mono font-semibold tracking-widest text-ktm-orange uppercase">
            {VEHICLE_DATA.hero.label}
          </span>
        </div>

        {/* Headline */}
        <div className="overflow-hidden mb-4">
          <h1
            ref={headlineLine1Ref}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-ktm-white leading-[0.9] uppercase drop-shadow-2xl"
          >
            {VEHICLE_DATA.hero.headline[0]}
          </h1>
        </div>
        <div className="overflow-hidden mb-6">
          <h1
            ref={headlineLine2Ref}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-ktm-white via-ktm-white to-ktm-orange leading-[0.9] uppercase drop-shadow-2xl"
          >
            {VEHICLE_DATA.hero.headline[1]}
          </h1>
        </div>

        {/* Subtitle */}
        <p
          ref={descRef}
          className="text-base sm:text-lg md:text-xl text-ktm-gray max-w-2xl font-light tracking-wide mb-10 text-center"
        >
          {VEHICLE_DATA.hero.subheadline}
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full justify-center"
        >
          <button
            onClick={() => scrollTo("explore")}
            className="w-full sm:w-auto px-8 py-4 bg-ktm-orange text-ktm-black font-mono font-bold text-xs sm:text-sm tracking-widest uppercase hover:bg-ktm-orange-light transition-all duration-300 shadow-[0_0_25px_rgba(255,102,0,0.5)] hover:shadow-[0_0_40px_rgba(255,102,0,0.8)] skew-x-[-12deg] interactive-target group"
          >
            <span className="inline-flex items-center gap-2 skew-x-[12deg]">
              {VEHICLE_DATA.hero.primaryCta}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button
            onClick={() => scrollTo("test-drive")}
            className="w-full sm:w-auto px-8 py-4 bg-ktm-charcoal/80 border border-white/20 text-ktm-white font-mono font-bold text-xs sm:text-sm tracking-widest uppercase hover:border-ktm-orange hover:text-ktm-orange transition-all duration-300 backdrop-blur-md skew-x-[-12deg] interactive-target group shadow-lg"
          >
            <span className="inline-flex items-center gap-2 skew-x-[12deg]">
              {VEHICLE_DATA.hero.secondaryCta}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        onClick={() => scrollTo("explore")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-ktm-gray hover:text-ktm-orange transition-colors cursor-pointer interactive-target"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">
          {VEHICLE_DATA.hero.scrollIndicator}
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-ktm-orange rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
