"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Clock, Phone, Mail, Navigation, Calendar, X, Sparkles, ShieldCheck } from "lucide-react";
import { VEHICLE_DATA } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

export default function Showroom() {
  const [isDirectionsModalOpen, setIsDirectionsModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  return (
    <section id="showroom" className="relative py-32 bg-ktm-charcoal/30 border-t border-b border-white/5 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-ktm-orange/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines and Showroom Overview */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase">
              <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
              <span>SECTION 09 // PHYSICAL CONCEPT PAVILION</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.9]">
              SEE IT. <br />
              FEEL IT. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ktm-white via-ktm-white to-ktm-orange">
                DRIVE IT.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-ktm-gray font-light max-w-lg">
              {VEHICLE_DATA.showroom.subheadline}
            </p>

            {/* Showroom Cards */}
            <div className="space-y-4 pt-4">
              {/* Location Card */}
              <div className="glass-panel p-5 rounded-xl border border-white/5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-ktm-orange/20 border border-ktm-orange/40 flex items-center justify-center text-ktm-orange shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-ktm-orange uppercase tracking-wider font-bold">
                    FLAGSHIP PAVILION LOCATION
                  </div>
                  <div className="text-sm font-display font-bold text-ktm-white mt-0.5">
                    {VEHICLE_DATA.showroom.locationName}
                  </div>
                  <div className="text-xs text-ktm-gray font-light mt-1">
                    {VEHICLE_DATA.showroom.addressPlaceholder}
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="glass-panel p-5 rounded-xl border border-white/5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-ktm-orange/20 border border-ktm-orange/40 flex items-center justify-center text-ktm-orange shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <div className="text-[10px] font-mono text-ktm-orange uppercase tracking-wider font-bold mb-1">
                    OPENING HOURS
                  </div>
                  <div className="space-y-1">
                    {VEHICLE_DATA.showroom.hours.map((h, i) => (
                      <div key={i} className="flex items-center justify-between text-xs text-ktm-gray">
                        <span>{h.days}</span>
                        <span className="font-mono text-ktm-white">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="glass-panel p-5 rounded-xl border border-white/5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-ktm-orange/20 border border-ktm-orange/40 flex items-center justify-center text-ktm-orange shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-ktm-orange uppercase tracking-wider font-bold">
                    CONCIERGE & APPOINTMENTS
                  </div>
                  <div className="text-xs font-mono text-ktm-white mt-1">
                    Tel: {VEHICLE_DATA.showroom.contactPhone}
                  </div>
                  <div className="text-xs font-mono text-ktm-gray mt-0.5">
                    Email: {VEHICLE_DATA.showroom.contactEmail}
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={() => setIsScheduleModalOpen(true)}
                className="w-full sm:w-auto px-7 py-3.5 bg-ktm-orange text-ktm-black font-mono font-bold text-xs tracking-widest uppercase hover:bg-ktm-orange-light transition-all shadow-[0_0_20px_rgba(255,102,0,0.4)] interactive-target flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                VISIT OUR SHOWROOM
              </button>

              <button
                onClick={() => setIsDirectionsModalOpen(true)}
                className="w-full sm:w-auto px-7 py-3.5 bg-ktm-charcoal border border-white/20 text-ktm-white font-mono font-bold text-xs tracking-widest uppercase hover:border-ktm-orange hover:text-ktm-orange transition-all interactive-target flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4 text-ktm-orange" />
                GET DIRECTIONS
              </button>
            </div>
          </div>

          {/* Right Column: Showroom Visual Presentation */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-2xl group">
              <Image
                src="/images/exterior/hero-front.jpg"
                alt="Showroom Concept Pavilion"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ktm-black via-transparent to-black/30" />

              <div className="absolute bottom-6 left-6 right-6 z-10 glass-panel p-4 rounded-xl border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono text-ktm-orange uppercase">VIP EXPERIENCE</div>
                  <div className="text-sm font-display font-bold text-ktm-white">
                    Private Simulator & Lounge
                  </div>
                </div>
                <span className="px-3 py-1 bg-ktm-orange text-ktm-black font-mono text-[10px] font-bold rounded">
                  RESERVATION ONLY
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Directions Modal */}
      {isDirectionsModalOpen && (
        <div className="fixed inset-0 z-50 bg-ktm-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="relative w-full max-w-2xl glass-panel-orange p-6 sm:p-8 rounded-2xl">
            <button
              onClick={() => setIsDirectionsModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-ktm-charcoal text-ktm-white hover:text-ktm-orange transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-ktm-orange uppercase font-bold mb-2">
              <Navigation className="w-4 h-4" />
              CONCEPT SHOWROOM ROUTE GUIDANCE
            </div>
            <h3 className="text-2xl font-display font-bold text-ktm-white mb-4">
              KTM Performance Pavilion
            </h3>
            <p className="text-sm text-ktm-gray mb-6">
              Located directly adjacent to the high-speed testing grounds. VIP helicopter transfer and enclosed secure transporter access available upon request.
            </p>
            <div className="p-4 bg-ktm-black rounded-xl border border-white/10 font-mono text-xs text-ktm-white space-y-2 mb-6">
              <div>// GPS COORDINATES (CONCEPT): 47.7994° N, 13.0456° E</div>
              <div className="text-ktm-gray">Circuit Access Gate 3 • Private VIP Security Clearance</div>
            </div>
            <button
              onClick={() => setIsDirectionsModalOpen(false)}
              className="w-full py-3 bg-ktm-orange text-ktm-black font-mono font-bold text-xs uppercase"
            >
              CLOSE DIRECTIONS
            </button>
          </div>
        </div>
      )}

      {/* Schedule Visit Modal */}
      {isScheduleModalOpen && (
        <div className="fixed inset-0 z-50 bg-ktm-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="relative w-full max-w-2xl glass-panel-orange p-6 sm:p-8 rounded-2xl">
            <button
              onClick={() => setIsScheduleModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-ktm-charcoal text-ktm-white hover:text-ktm-orange transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs font-mono text-ktm-orange uppercase font-bold mb-2">
              <Calendar className="w-4 h-4" />
              VIP SHOWROOM PRIVATE APPOINTMENT
            </div>
            <h3 className="text-2xl font-display font-bold text-ktm-white mb-4">
              Reserve Your Private Viewing
            </h3>
            <p className="text-sm text-ktm-gray mb-6">
              You will receive a dedicated brand specialist and 1-on-1 access to our bespoke material studio and telemetry simulator.
            </p>
            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Your Full Name"
                className="w-full px-4 py-3 bg-ktm-charcoal rounded-lg border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-ktm-orange"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 bg-ktm-charcoal rounded-lg border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-ktm-orange"
              />
            </div>
            <button
              onClick={() => {
                alert("Thank you! Your private showroom appointment request has been recorded.");
                setIsScheduleModalOpen(false);
              }}
              className="w-full py-3 bg-ktm-orange text-ktm-black font-mono font-bold text-xs uppercase"
            >
              CONFIRM APPOINTMENT REQUEST
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
