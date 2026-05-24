import React from "react";
import { motion } from "motion/react";
import { Play, Flame, Shield, Users, Clock, Terminal, ChevronRight } from "lucide-react";
import ThreeDumbbell from "./ThreeDumbbell";

export default function HeroSection() {
  const stats = [
    { value: "15k+", label: "Active Members", icon: Users },
    { value: "35+", label: "Elite Masters", icon: Flame },
    { value: "150+", label: "Dynamic Rigs", icon: Shield },
    { value: "24/7", label: "House Access", icon: Clock },
  ];

  const handleActionClick = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030303] pt-28 pb-16 md:pb-32 cyber-grid scanline"
    >
      {/* High-quality Cinematic Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
          alt="Iron House Luxury Gym Background"
          className="w-full h-full object-cover object-center opacity-40 scale-105 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        {/* Multilayered radial and linear dark gradients for premium cinematic contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-[#030303]/90 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-black/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(239,68,68,0.18)_0%,transparent_60%)]" />
      </div>

      {/* Hero Visual Contours Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Text Grid Block */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Subtle Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-950/40 border border-red-600/35 text-red-500 font-cyber text-xs font-bold tracking-[0.25em] uppercase mb-6 w-fit shadow-[0_0_15px_rgba(239,68,68,0.15)]"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]" />
            SECURE ACCESS // PORTAL OPEN
          </motion.div>

          {/* Big Majestic Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white uppercase leading-none mb-6"
          >
            TRAIN LIKE A <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800 drop-shadow-[0_0_35px_rgba(239,68,68,0.45)]">
              [BEAST]
              {/* Futuristic small corner visual lines */}
              <span className="absolute -top-1 -left-2 w-3 h-3 border-t-2 border-l-2 border-red-500 opacity-60" />
              <span className="absolute -bottom-1 -right-2 w-3 h-3 border-b-2 border-r-2 border-red-500 opacity-60" />
            </span>
          </motion.h1>

          {/* Subtitle text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-stone-300 text-lg md:text-xl leading-relaxed max-w-xl mb-10 text-glow-white font-light"
          >
            An ultra-premium, high-velocity conditioning sanctuary engineered for athletes who demand supreme physical evolution. Master compound kinematics, incinerate baseline limitations, and forge an elite chassis.
          </motion.p>

          {/* Action buttons with animated glow and scales */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-16"
          >
            <button
              onClick={() => handleActionClick("#pricing")}
              className="px-8 py-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-display font-black text-sm tracking-widest uppercase transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.85)] hover:scale-105 active:scale-95 text-center cursor-pointer cyber-btn-clip"
            >
              INITIALIZE WORKOUTS
            </button>
            <button
              onClick={() => handleActionClick("#programs")}
              className="px-8 py-4 rounded-xl transparent border border-red-500/20 hover:border-red-500/60 bg-white/[0.01] hover:bg-red-950/20 text-white font-display font-semibold text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Play className="h-4 w-4 text-red-500 fill-red-500/40" />
              DISCOVER CIRCUITS
            </button>
          </motion.div>
        </div>

        {/* Right side graphical badge (3D Holographic Dumbbell & floating glass card) */}
        <div className="lg:col-span-5 flex flex-col gap-6 items-center lg:items-end justify-center w-full">
          <ThreeDumbbell />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="glass-panel p-6 rounded-2xl w-full max-w-sm border border-red-500/10 relative hover:border-red-500/40 transition-all duration-500 animate-float-heavy shadow-[0_0_30px_rgba(239,68,68,0.1)] hover:shadow-[0_0_40px_rgba(239,68,68,0.25)] flex flex-col justify-between"
          >
            <div className="absolute top-0 right-10 -translate-y-1/2 bg-red-600/95 text-white font-cyber text-[10px] font-black tracking-widest px-4 py-1.5 rounded-lg uppercase glow-accent shadow-lg animate-pulse">
              VIP SPECIALTY
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-3 text-red-500 font-cyber text-[11px] tracking-widest">
                <Terminal className="h-4 w-4" />
                SYSTEM STATUS: ACTIVE
              </div>
              <h3 className="font-display font-black text-2xl text-white tracking-wide uppercase mb-3">IRON ETHOS</h3>
              <p className="font-sans text-stone-300 text-sm leading-relaxed mb-6 font-light">
                "We reject compromise. Every metric represents dynamic visual progression. True performance is born out of calculated load, absolute form precision, and supreme athletic focus."
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-red-500/10 flex-wrap gap-2">
              <span className="font-cyber text-[10px] text-neutral-400">CLASS: HYPER-RIG</span>
              <span className="font-sans text-[11px] font-bold text-red-500 uppercase tracking-widest flex items-center gap-1">
                SECURE SIGNIN <ChevronRight className="h-3 w-3 animate-ping" />
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Horizontal Stats Strip with premium horizontal lasers */}
      <div className="absolute bottom-0 left-0 right-0 py-8 bg-gradient-to-t from-black via-black/80 to-transparent border-t border-red-500/10 shadow-[inset_0_1px_15px_rgba(239,68,68,0.05)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-4 py-2 border-r border-red-500/5 last:border-none"
              >
                <div className="p-3 bg-[#110505] rounded-xl border border-red-500/10 text-glow-subtle">
                  <stat.icon className="h-5 w-5 text-red-500 animate-pulse" />
                </div>
                <div>
                  <div className="font-cyber text-3xl md:text-4xl font-black text-white leading-none tracking-tight">
                    {stat.value}
                  </div>
                  <div className="font-sans text-neutral-400 text-xs font-semibold uppercase tracking-widest mt-1">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
