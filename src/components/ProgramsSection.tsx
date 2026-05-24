import React from "react";
import { motion } from "motion/react";
import { PROGRAMS } from "../gymData";
import { Dumbbell, Flame, Shield, Heart, Zap, Trophy, ChevronRight } from "lucide-react";

// Helper map to associate icon label strings with physical Lucide elements safely
const iconMap: Record<string, React.ComponentType<any>> = {
  Dumbbell: Dumbbell,
  Flame: Flame,
  Shield: Shield,
  Heart: Heart,
  Zap: Zap,
  Trophy: Trophy,
};

export default function ProgramsSection() {
  return (
    <section id="programs" className="relative py-24 md:py-32 bg-[#050505] overflow-hidden">
      {/* Decorative side spotlight of subtle neon-red glow */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-red-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 rounded-full bg-red-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-red-500 font-cyber text-[10px] font-bold tracking-[0.25em] uppercase mb-3 text-glow-subtle">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              ELITE SELECTION // LEVEL II
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white uppercase">
              Our Training <span className="text-red-600 text-glow">Programs</span>
            </h2>
            <p className="font-sans text-stone-400 mt-4 leading-relaxed max-w-xl font-light">
              From Olympic powerlifting setups to meticulous high-velocity metabolic loops, select a discipline engineered to crush fatigue and elevate human output.
            </p>
          </div>
          <div className="hidden lg:block">
            <span className="font-cyber font-black text-6xl text-white/[0.015] tracking-[0.3em] uppercase select-none pointer-events-none block text-glow-subtle">
              SYSTEM INTEGRATION
            </span>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((program, index) => {
            const IconComponent = iconMap[program.iconName] || Dumbbell;

            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel rounded-2xl overflow-hidden glass-panel-hover group flex flex-col h-full border border-red-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
              >
                {/* Responsive Image Overlay Column with slow zoom on hover */}
                <div className="relative h-48 overflow-hidden z-0">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out brightness-75 group-hover:brightness-90"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle red outline overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                  <div className="absolute inset-0 bg-red-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Category floating icon overlay */}
                  <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-red-600 border border-red-500/30 text-white shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-red-500/20">
                    <IconComponent className="h-5 w-5" />
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-display font-black text-xl text-white tracking-wider uppercase mb-2 group-hover:text-red-500 transition-colors duration-200">
                    {program.title}
                  </h3>
                  <p className="font-sans text-stone-400 text-sm leading-relaxed mb-6 flex-grow font-light">
                    {program.description}
                  </p>

                  <div className="pt-4 border-t border-red-500/10 mt-auto flex items-center justify-between">
                    <span className="font-cyber text-[9px] font-bold tracking-widest text-neutral-500 group-hover:text-red-500/80 transition-colors duration-200 uppercase">
                      Class Level // Available
                    </span>
                    <a
                      href="#pricing"
                      className="inline-flex items-center gap-1 font-cyber text-xs font-bold text-red-500 hover:text-white transition-colors duration-200 tracking-wider uppercase"
                    >
                      Class Access
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
