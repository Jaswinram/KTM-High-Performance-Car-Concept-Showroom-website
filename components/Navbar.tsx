"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "EXPLORE", href: "#explore" },
  { label: "DESIGN", href: "#design" },
  { label: "INTERIOR", href: "#interior" },
  { label: "PERFORMANCE", href: "#performance" },
  { label: "ENGINEERING", href: "#engineering" },
  { label: "TECHNOLOGY", href: "#technology" },
  { label: "CONFIGURATOR", href: "#configurator" },
  { label: "GALLERY", href: "#gallery" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("explore");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out",
          isScrolled
            ? "py-3 bg-ktm-black/90 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/80"
            : "py-6 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group interactive-target focus:outline-none"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <div className="w-2.5 h-6 bg-ktm-orange skew-x-[-18deg] group-hover:scale-y-110 transition-transform shadow-[0_0_12px_#FF6600]" />
            <div className="flex flex-col">
              <span className="font-display font-extrabold tracking-widest text-lg sm:text-xl text-ktm-white leading-none">
                KTM<span className="text-ktm-orange ml-1 font-light tracking-normal">PERFORMANCE</span>
              </span>
              <span className="text-[9px] font-mono text-ktm-gray tracking-widest uppercase">
                CONCEPT SHOWROOM
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2 bg-ktm-charcoal/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "relative px-3.5 py-1.5 text-xs font-mono tracking-wider transition-all duration-300 rounded-full interactive-target",
                    isActive
                      ? "text-ktm-white font-semibold"
                      : "text-ktm-gray hover:text-ktm-white"
                  )}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-ktm-orange/20 border border-ktm-orange/50 rounded-full -z-10 animate-fade-in shadow-[0_0_15px_rgba(255,102,0,0.3)]" />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="#test-drive"
              onClick={(e) => handleNavClick(e, "#test-drive")}
              className="relative group overflow-hidden px-5 py-2.5 rounded-none bg-ktm-orange text-ktm-black text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 hover:bg-ktm-orange-light shadow-[0_0_20px_rgba(255,102,0,0.4)] hover:shadow-[0_0_30px_rgba(255,102,0,0.7)] skew-x-[-12deg] interactive-target"
            >
              <span className="inline-flex items-center gap-1.5 skew-x-[12deg]">
                BOOK A TEST DRIVE
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-ktm-white hover:text-ktm-orange transition-colors interactive-target"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div
        className={cn(
          "fixed inset-0 z-30 lg:hidden bg-ktm-black/95 backdrop-blur-2xl transition-all duration-500 flex flex-col justify-between p-8 pt-24",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col space-y-4">
          <div className="text-[10px] font-mono text-ktm-orange tracking-widest uppercase mb-2">
            // NAVIGATION MENU
          </div>
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-2xl font-display font-bold tracking-wider text-ktm-white hover:text-ktm-orange transition-colors flex items-center justify-between border-b border-white/5 pb-2"
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              <span>{item.label}</span>
              <span className="text-xs font-mono text-ktm-gray">0{idx + 1}</span>
            </a>
          ))}
        </div>

        <div className="space-y-4 pt-6">
          <a
            href="#test-drive"
            onClick={(e) => handleNavClick(e, "#test-drive")}
            className="w-full block py-4 text-center bg-ktm-orange text-ktm-black font-mono font-bold text-sm tracking-widest uppercase hover:bg-ktm-orange-light transition-all shadow-[0_0_25px_rgba(255,102,0,0.5)]"
          >
            BOOK A TEST DRIVE
          </a>
          <div className="flex items-center gap-2 text-xs font-mono text-ktm-gray justify-center">
            <ShieldCheck className="w-4 h-4 text-ktm-orange" />
            <span>Concept Experience • Official Demo</span>
          </div>
        </div>
      </div>
    </>
  );
}
