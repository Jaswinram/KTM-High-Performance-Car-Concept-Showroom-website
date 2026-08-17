"use client";

import { useState } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { CheckCircle, ShieldCheck, Calendar, Clock, Car, User, Phone, Mail, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { VEHICLE_DATA } from "@/lib/vehicleData";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  variant: string;
  experience: string;
  agreeTerms: boolean;
}

export default function TestDrive() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    variant: VEHICLE_DATA.testDrive.variants[0],
    experience: VEHICLE_DATA.testDrive.experienceTypes[0],
    agreeTerms: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [reservationCode, setReservationCode] = useState("");

  const validate = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!formData.email.trim() || !formData.email.includes("@")) {
      newErrors.email = "Valid email is required.";
    }
    if (!formData.date) newErrors.date = "Preferred date is required.";
    if (!formData.time) newErrors.time = "Preferred time is required.";
    if (!formData.agreeTerms) newErrors.agreeTerms = "You must accept the terms.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Mock API submission delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const code = "KTM-" + Math.floor(100000 + Math.random() * 900000);
    setReservationCode(code);
    setIsSubmitting(false);
    setIsSuccess(true);

    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#FF6600", "#FF8533", "#ffffff"],
      });
    } catch {
      // Fallback
    }
  };

  return (
    <section id="test-drive" className="relative py-32 bg-ktm-black overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[700px] h-[700px] bg-ktm-orange/15 rounded-full blur-[200px] pointer-events-none" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & Experience Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-ktm-orange tracking-widest uppercase">
              <span className="w-1.5 h-1.5 bg-ktm-orange rounded-full" />
              <span>SECTION 10 // TRACK EXPERIENCE</span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-ktm-white tracking-tight uppercase leading-[0.9]">
              READY TO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ktm-white via-ktm-white to-ktm-orange">
                DRIVE?
              </span>
            </h2>

            <p className="text-base sm:text-lg text-ktm-gray font-light">
              {VEHICLE_DATA.testDrive.subheadline}
            </p>

            <div className="space-y-4 pt-4">
              <div className="glass-panel p-4 rounded-xl border border-white/5 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-ktm-orange shrink-0" />
                <div className="text-xs text-ktm-gray">
                  Dedicated master instructor and safety gear provided.
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-white/5 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-ktm-orange shrink-0" />
                <div className="text-xs text-ktm-gray">
                  Full telemetry data acquisition and commemorative in-car 4K video recording.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Luxury Form / Success Voucher */}
          <div className="lg:col-span-7">
            {isSuccess ? (
              <div className="glass-panel-orange p-8 sm:p-12 rounded-3xl text-center space-y-6 animate-fade-in relative overflow-hidden">
                <div className="w-16 h-16 bg-ktm-orange text-ktm-black rounded-full flex items-center justify-center mx-auto shadow-[0_0_30px_#FF6600]">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div>
                  <div className="text-xs font-mono text-ktm-orange uppercase tracking-widest font-bold mb-1">
                    RESERVATION CONFIRMED
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-ktm-white">
                    You're On The Grid.
                  </h3>
                  <p className="text-sm text-ktm-gray mt-2 max-w-md mx-auto">
                    We've registered your test drive request for the <strong className="text-white">{formData.variant}</strong>.
                  </p>
                </div>

                <div className="p-6 bg-ktm-black/80 rounded-2xl border border-white/10 max-w-md mx-auto space-y-3 font-mono text-left text-xs">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-ktm-gray">PASS CODE:</span>
                    <span className="text-ktm-orange font-bold">{reservationCode}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-ktm-gray">GUEST:</span>
                    <span className="text-ktm-white">{formData.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-ktm-gray">SESSION:</span>
                    <span className="text-ktm-white">{formData.date} at {formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ktm-gray">EXPERIENCE:</span>
                    <span className="text-ktm-white">{formData.experience}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-8 py-3 bg-ktm-charcoal border border-white/20 text-ktm-white font-mono text-xs uppercase hover:border-ktm-orange transition-colors"
                >
                  BOOK ANOTHER SESSION
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl space-y-5"
              >
                <div className="text-xs font-mono text-ktm-orange uppercase tracking-widest font-bold">
                  // VIP TEST DRIVE RESERVATION
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-ktm-gray mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ktm-gray" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alexander Vance"
                        className={cn(
                          "w-full pl-10 pr-4 py-3 bg-ktm-charcoal/80 rounded-xl border text-sm text-ktm-white font-mono focus:outline-none transition-colors",
                          errors.name ? "border-red-500" : "border-white/10 focus:border-ktm-orange"
                        )}
                      />
                    </div>
                    {errors.name && <p className="text-[10px] text-red-400 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-ktm-gray mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ktm-gray" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 019-2834"
                        className={cn(
                          "w-full pl-10 pr-4 py-3 bg-ktm-charcoal/80 rounded-xl border text-sm text-ktm-white font-mono focus:outline-none transition-colors",
                          errors.phone ? "border-red-500" : "border-white/10 focus:border-ktm-orange"
                        )}
                      />
                    </div>
                    {errors.phone && <p className="text-[10px] text-red-400 mt-1">{errors.phone}</p>}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[10px] font-mono uppercase text-ktm-gray mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ktm-gray" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alexander@domain.com"
                      className={cn(
                        "w-full pl-10 pr-4 py-3 bg-ktm-charcoal/80 rounded-xl border text-sm text-ktm-white font-mono focus:outline-none transition-colors",
                        errors.email ? "border-red-500" : "border-white/10 focus:border-ktm-orange"
                      )}
                    />
                  </div>
                  {errors.email && <p className="text-[10px] text-red-400 mt-1">{errors.email}</p>}
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-ktm-gray mb-1.5">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ktm-gray" />
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className={cn(
                          "w-full pl-10 pr-4 py-3 bg-ktm-charcoal/80 rounded-xl border text-sm text-ktm-white font-mono focus:outline-none transition-colors",
                          errors.date ? "border-red-500" : "border-white/10 focus:border-ktm-orange"
                        )}
                      />
                    </div>
                    {errors.date && <p className="text-[10px] text-red-400 mt-1">{errors.date}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-ktm-gray mb-1.5">
                      Preferred Time Slot *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ktm-gray" />
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className={cn(
                          "w-full pl-10 pr-4 py-3 bg-ktm-charcoal/80 rounded-xl border text-sm text-ktm-white font-mono focus:outline-none transition-colors appearance-none",
                          errors.time ? "border-red-500" : "border-white/10 focus:border-ktm-orange"
                        )}
                      >
                        <option value="">Select Time</option>
                        <option value="10:00 AM">10:00 AM — Morning Track Window</option>
                        <option value="02:00 PM">02:00 PM — Mid-Day Warm Session</option>
                        <option value="05:00 PM">05:00 PM — Twilight High-Speed</option>
                      </select>
                    </div>
                    {errors.time && <p className="text-[10px] text-red-400 mt-1">{errors.time}</p>}
                  </div>
                </div>

                {/* Variant Selector */}
                <div>
                  <label className="block text-[10px] font-mono uppercase text-ktm-gray mb-1.5">
                    Vehicle Model Variant
                  </label>
                  <div className="relative">
                    <Car className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ktm-gray" />
                    <select
                      value={formData.variant}
                      onChange={(e) => setFormData({ ...formData, variant: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-ktm-charcoal/80 rounded-xl border border-white/10 text-sm text-ktm-white font-mono focus:outline-none focus:border-ktm-orange appearance-none"
                    >
                      {VEHICLE_DATA.testDrive.variants.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-ktm-orange hover:bg-ktm-orange-light text-ktm-black font-mono font-bold text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_25px_rgba(255,102,0,0.5)] hover:shadow-[0_0_35px_rgba(255,102,0,0.8)] flex items-center justify-center gap-2 interactive-target"
                >
                  {isSubmitting ? (
                    <span>PROCESSING RESERVATION...</span>
                  ) : (
                    <>
                      <span>REQUEST TEST DRIVE</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[10px] text-ktm-gray text-center font-mono">
                  By clicking Request, you agree to our concept test drive policies and safety requirements.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
