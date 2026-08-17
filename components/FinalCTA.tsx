"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import CinematicVideo from "./CinematicVideo";
import { VEHICLE_DATA } from "@/lib/vehicleData";
import { prefersReducedMotion } from "@/lib/animations";

export default function FinalCTA() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          },
        }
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
      className="relative w-full h-screen min-h-[650px] flex items-center justify-center overflow-hidden bg-ktm-black"
    >
      {/* Background Cinematic Video */}
      <CinematicVideo
        src="/videos/ktm-showroom.mp4"
        poster="/images/exterior/rear-diffuser.jpg"
        className="absolute inset-0 z-0"
        overlayClassName="bg-gradient-to-t from-ktm-black via-ktm-black/70 to-ktm-black/80"
      />

      {/* Atmospheric Orange Ambient Flares */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-ktm-orange/15 rounded-full blur-[200px] pointer-events-none" />

      {/* Main Content */}
      <div
        ref={textRef}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ktm-charcoal/80 border border-ktm-orange/40 text-xs font-mono text-ktm-orange tracking-widest uppercase mb-6 shadow-[0_0_20px_rgba(255,102,0,0.3)]">
          <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
          <span>KTM CONCEPT EXPERIENCE</span>
        </div>

        <h2 className="font-display text-5xl sm:text-7xl lg:text-9xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.9] mb-6 drop-shadow-2xl">
          {VEHICLE_DATA.closing.headline[0]} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-ktm-white via-ktm-white to-ktm-orange text-glow-orange">
            {VEHICLE_DATA.closing.headline[1]}
          </span>
        </h2>

        <p className="text-base sm:text-xl text-ktm-gray font-light max-w-xl mb-10">
          {VEHICLE_DATA.closing.subheadline}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full justify-center">
          <button
            onClick={() => scrollTo("test-drive")}
            className="w-full sm:w-auto px-8 py-4 bg-ktm-orange text-ktm-black font-mono font-bold text-xs sm:text-sm tracking-widest uppercase hover:bg-ktm-orange-light transition-all duration-300 shadow-[0_0_30px_rgba(255,102,0,0.6)] skew-x-[-12deg] interactive-target group"
          >
            <span className="inline-flex items-center gap-2 skew-x-[12deg]">
              {VEHICLE_DATA.closing.primaryCta}
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </button>

          <button
            onClick={() => scrollTo("showroom")}
            className="w-full sm:w-auto px-8 py-4 bg-ktm-charcoal/80 border border-white/20 text-ktm-white font-mono font-bold text-xs sm:text-sm tracking-widest uppercase hover:border-ktm-orange hover:text-ktm-orange transition-all duration-300 backdrop-blur-md skew-x-[-12deg] interactive-target group"
          >
            <span className="inline-flex items-center gap-2 skew-x-[12deg]">
              {VEHICLE_DATA.closing.secondaryCta}
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
