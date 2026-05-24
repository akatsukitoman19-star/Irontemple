import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, ArrowUp, CheckCircle, Dumbbell } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll height to show/hide "Back to Top" button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate standard premium server route response
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });

      // Reset success banner after some seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-[#090909] overflow-hidden">
      {/* Visual neon light splash */}
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full bg-red-600/[0.02] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-red-500 font-sans text-xs font-black tracking-widest uppercase mb-3 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            COMMUNICATION PORTAL
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase mt-1">
            ESTABLISH <span className="text-red-600 text-glow">CONTACT</span>
          </h2>
          <p className="font-sans text-stone-400 mt-4 leading-relaxed max-w-md mx-auto">
            Ready to ascend? Send us a coordinate message, or connect immediately via secure WhatsApp channels.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct info panels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h3 className="font-display font-extrabold text-2xl text-white uppercase tracking-wider mb-6">
                IRON HOUSE SECURE HQ
              </h3>

              {/* Address card */}
              <div className="flex gap-4 p-5 rounded-2xl bg-neutral-900/40 border border-white/[0.04] hover:border-red-500/10 transition-colors">
                <div className="p-3 bg-neutral-900 rounded-xl max-h-12 flex items-center justify-center text-red-500 border border-white/[0.05]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs tracking-widest uppercase text-neutral-400">Headquarters</h4>
                  <p className="font-sans text-stone-300 text-sm mt-1 leading-relaxed">
                    747 Strength Plaza, Luxury District, Delhi 110001, India
                  </p>
                </div>
              </div>

              {/* Phone card */}
              <div className="flex gap-4 p-5 rounded-2xl bg-neutral-900/40 border border-white/[0.04] hover:border-red-500/10 transition-colors">
                <div className="p-3 bg-neutral-900 rounded-xl max-h-12 flex items-center justify-center text-red-500 border border-white/[0.05]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs tracking-widest uppercase text-neutral-400">Call Dispatch</h4>
                  <p className="font-sans text-stone-300 text-sm mt-1">
                    +91 78917 72709
                  </p>
                  <p className="font-sans text-neutral-500 text-xs mt-0.5">Toll free verification support</p>
                </div>
              </div>

              {/* Email card */}
              <div className="flex gap-4 p-5 rounded-2xl bg-neutral-900/40 border border-white/[0.04] hover:border-red-500/10 transition-colors">
                <div className="p-3 bg-neutral-900 rounded-xl max-h-12 flex items-center justify-center text-red-500 border border-white/[0.05]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs tracking-widest uppercase text-neutral-400">Secure Dispatch</h4>
                  <p className="font-sans text-stone-300 text-sm mt-1">
                    membership@ironhousegym.com
                  </p>
                  <p className="font-sans text-neutral-500 text-xs mt-0.5">Responses guaranteed under 24 hours</p>
                </div>
              </div>

              {/* Operations Clock card */}
              <div className="flex gap-4 p-5 rounded-2xl bg-neutral-900/40 border border-white/[0.04] hover:border-red-500/10 transition-colors">
                <div className="p-3 bg-neutral-900 rounded-xl max-h-12 flex items-center justify-center text-red-500 border border-white/[0.05]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs tracking-widest uppercase text-neutral-400">Operating Clock</h4>
                  <p className="font-sans text-stone-300 text-sm mt-1">
                    Monday - Friday: 05:00 AM - 11:00 PM <br />
                    Saturday - Sunday: 06:00 AM - 09:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Aesthetic Brand Sigil */}
            <div className="hidden lg:flex items-center gap-3 py-6 opacity-35">
              <Dumbbell className="h-5 w-5 text-red-600" />
              <span className="font-display font-black text-sm tracking-widest text-neutral-500 uppercase">
                IRON HOUSE SANCTUARY EST. 2026
              </span>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-10 rounded-3xl border border-white/[0.05]">
              <h3 className="font-display font-extrabold text-2xl text-white uppercase tracking-wider mb-6">
                Transmit SECURE MESSAGE
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold font-display uppercase text-neutral-400 tracking-wider mb-2">
                      Your Identity Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-red-600 focus:outline-none rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold font-display uppercase text-neutral-400 tracking-wider mb-2">
                      Secure Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. john@domain.com"
                      className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-red-600 focus:outline-none rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 transition-colors"
                    />
                  </div>
                </div>

                {/* Phone number */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold font-display uppercase text-neutral-400 tracking-wider mb-2">
                    Contact Phone Number (Optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-red-600 focus:outline-none rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 transition-colors"
                  />
                </div>

                {/* Message area */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold font-display uppercase text-neutral-400 tracking-wider mb-2">
                    Detailed Inquiry / Targets
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us what you want to achieve (Strength, hypertrophy, conditioning, etc.)..."
                    className="w-full bg-neutral-900/60 border border-neutral-800 focus:border-red-600 focus:outline-none rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 transition-colors resize-none"
                  />
                </div>

                {/* Actions Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                  <p className="text-[11px] text-neutral-500 leading-tight text-center sm:text-left">
                    By submitting, your request will be securely forwarded directly to Iron House Member Services.
                  </p>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-neutral-800 text-white font-display font-extrabold tracking-widest uppercase text-xs flex items-center justify-center gap-2 transition-all shadow-[0_4px_15px_rgba(239,68,68,0.25)] hover:shadow-[0_0_20px_#ef4444] hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        TRANSMITTING...
                      </>
                    ) : (
                      <>
                        TRANSMIT SECURELY
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Success Banner */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    className="mt-6 p-4 rounded-xl bg-green-950/40 border border-green-500/35 text-green-400 flex items-center gap-3 text-sm"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <div>
                      <strong className="font-display uppercase tracking-wider text-xs block">Transmission Completed</strong>
                      Your signal has reached our desk. A strength-onboarding specialist will coordinate with you shortly.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* FLOATING ACTION UTILITIES CHASSIS */}

      {/* 1. ANIMATED GLOWING FLOATING WHATSAPP BUTTON (Bottom Right) */}
      <a
        href="https://wa.me/917891772709"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[#25d366] text-white hover:bg-[#20ba5a] active:scale-90 shadow-[0_0_20px_rgba(37,211,102,0.4)] animate-pulse-glow flex items-center justify-center group cursor-pointer transition-transform duration-300"
        title="Connect live with Iron House Support on WhatsApp"
        aria-label="WhatsApp Chat Connection"
      >
        <MessageSquare className="h-6 w-6 relative z-10" />
        {/* Subtle sliding pill caption on hover */}
        <span className="absolute right-14 bg-[#0d0d0d] border border-neutral-800 text-stone-200 text-[11px] font-sans font-extrabold tracking-wider uppercase px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Live WhatsApp Support
        </span>
      </a>

      {/* 2. CHIC GLASSMOPRHIC BACK TO TOP BUTTON */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-40 p-3.5 rounded-full bg-neutral-900/80 backdrop-blur-md text-neutral-400 hover:text-white border border-neutral-800 hover:border-red-600 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all duration-300 active:scale-90"
            title="Ascend to peak viewport"
            aria-label="Back to Top Scroll Button"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
