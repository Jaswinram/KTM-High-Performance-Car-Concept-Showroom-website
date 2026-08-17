"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExploreCar from "@/components/ExploreCar";
import ExteriorDesign from "@/components/ExteriorDesign";
import Interior from "@/components/Interior";
import Performance from "@/components/Performance";
import Engineering from "@/components/Engineering";
import Technology from "@/components/Technology";
import Configurator from "@/components/Configurator";
import Gallery from "@/components/Gallery";
import Showroom from "@/components/Showroom";
import TestDrive from "@/components/TestDrive";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-ktm-black text-ktm-white selection:bg-ktm-orange selection:text-black">
      {/* Global Transparent-to-Dark Sticky Navigation */}
      <Navbar />

      {/* Hero: 100vh Digital Showroom Video Stage */}
      <Hero />

      {/* Section 01: Explore Every Detail (Interactive Hotspots) */}
      <ExploreCar />

      {/* Section 02: Exterior Design (Scroll-Driven / Angle Breakdowns) */}
      <ExteriorDesign />

      {/* Section 03: Interior (Cockpit Architecture & Telemetry) */}
      <Interior />

      {/* Section 04: Built for Performance (Dynamic Orange Glow & Animated Specs) */}
      <Performance />

      {/* Section 05: Engineered with Purpose (Cutaway Technical X-Ray) */}
      <Engineering />

      {/* Section 06: Technology (Cinematic Telemetry Cards) */}
      <Technology />

      {/* Section 07: Make It Yours (Live Bespoke Vehicle Configurator) */}
      <Configurator />

      {/* Section 08: Gallery (Editorial Masonry & Lightbox) */}
      <Gallery />

      {/* Section 09: Showroom Experience (Physical Concept Pavilion) */}
      <Showroom />

      {/* Section 10: Ready to Drive? (VIP Test Drive Reservation) */}
      <TestDrive />

      {/* Final Closing Section */}
      <FinalCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}
