"use client";

import { ArrowUp, ShieldAlert, Sparkles } from "lucide-react";
import { VEHICLE_DATA } from "@/lib/vehicleData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-ktm-black border-t border-white/10 pt-20 pb-12 overflow-hidden text-ktm-gray">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-ktm-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/5">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-6 bg-ktm-orange skew-x-[-18deg] shadow-[0_0_12px_#FF6600]" />
              <span className="font-display font-extrabold tracking-widest text-xl text-ktm-white">
                KTM<span className="text-ktm-orange ml-1 font-light">PERFORMANCE</span>
              </span>
            </div>
            <p className="text-xs text-ktm-gray max-w-sm font-light leading-relaxed">
              An immersive digital concept showroom exploring next-generation automotive design, powertrain engineering, and high-performance racing DNA.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ktm-charcoal border border-white/5 text-[10px] font-mono text-ktm-orange">
              <Sparkles className="w-3 h-3" />
              <span>DIGITAL SHOWROOM V3.0</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-ktm-white tracking-widest uppercase">
              SHOWROOM
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <button
                  onClick={() => scrollTo("explore")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Explore Details
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("design")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Exterior Design
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("interior")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Interior Cockpit
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("performance")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Performance Specs
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("engineering")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Engineering X-Ray
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("technology")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Technology
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("gallery")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Visual Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Experience Column */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-ktm-white tracking-widest uppercase">
              CUSTOMER
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <button
                  onClick={() => scrollTo("configurator")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Bespoke Studio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("test-drive")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Book a Test Drive
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("showroom")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  Showroom Location
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo("showroom")}
                  className="hover:text-ktm-orange transition-colors"
                >
                  VIP Concierge
                </button>
              </li>
            </ul>
          </div>

          {/* Social / Legal Column */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-ktm-white tracking-widest uppercase">
              CHANNELS
            </div>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ktm-orange transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ktm-orange transition-colors"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ktm-orange transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Mandatory Concept Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-ktm-gray text-center md:text-left">
            <ShieldAlert className="w-4 h-4 text-ktm-orange shrink-0" />
            <span>Concept website — not affiliated with or operated by KTM AG. All trademarks belong to their respective owners.</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-ktm-gray hover:text-ktm-orange transition-colors py-1.5 px-3 rounded-full bg-ktm-charcoal border border-white/5 shrink-0"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
