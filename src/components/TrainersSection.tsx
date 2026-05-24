import React from "react";
import { motion } from "motion/react";
import { TRAINERS } from "../gymData";
import { Instagram, Twitter, Facebook, ExternalLink, Trophy, Terminal } from "lucide-react";

export default function TrainersSection() {
  return (
    <section id="trainers" className="relative py-24 md:py-32 bg-[#050505] overflow-hidden scanline">
      {/* Background abstract element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-red-600/[0.03] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-red-500 font-cyber text-[10px] font-bold tracking-[0.25em] uppercase mb-3 justify-center text-glow-subtle">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            THE COMMAND CENTER // MASTER BIO-UNITS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white uppercase mt-1">
            MEET THE <span className="text-red-600 text-glow">MASTERS</span>
          </h2>
          <p className="font-sans text-stone-400 mt-4 leading-relaxed max-w-xl mx-auto font-light">
            Align with certified division-I veterans, professional kinesiologists, and dedicated conditioning bio-analysts engineered to construct raw willpower.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, index) => {
            return (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative rounded-2xl overflow-hidden bg-neutral-950/90 border border-red-500/10 hover:border-red-500/45 transition-all duration-500 shadow-2xl"
              >
                {/* Image Container with high quality custom zoom */}
                <div className="relative h-[420px] overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0 filter brightness-90 group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                  />

                  {/* Gradient to darken the portrait bottom so text stands out cleanly */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/25 to-transparent" />

                  {/* Glowing vertical decorative outline */}
                  <div className="absolute inset-0 border border-transparent group-hover:border-red-600/25 rounded-2xl transition-all duration-300 pointer-events-none" />

                  {/* Floating Action Social Box Overlay */}
                  <div className="absolute bottom-6 right-6 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    {trainer.socials.instagram && (
                      <a
                        href={trainer.socials.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-red-600 text-white hover:bg-white hover:text-red-600 transition-all duration-200 border border-transparent shadow-lg text-glow shadow-red-500/20"
                        aria-label="Instagram Profile"
                      >
                        <Instagram className="h-4 w-4" />
                      </a>
                    )}
                    {trainer.socials.twitter && (
                      <a
                        href={trainer.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-red-600 text-white hover:bg-white hover:text-red-600 transition-all duration-200 border border-transparent shadow-lg text-glow shadow-red-500/20"
                        aria-label="Twitter Profile"
                      >
                        <Twitter className="h-4 w-4" />
                      </a>
                    )}
                    {trainer.socials.facebook && (
                      <a
                        href={trainer.socials.facebook}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-red-600 text-white hover:bg-white hover:text-red-600 transition-all duration-200 border border-transparent shadow-lg text-glow shadow-red-500/20"
                        aria-label="Facebook Profile"
                      >
                        <Facebook className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Trainer Content Block */}
                <div className="p-6 relative bg-neutral-950/90 backdrop-blur-md">
                  {/* Specialty tag */}
                  <div className="flex items-center gap-1.5 text-red-500 font-cyber text-[10px] font-bold tracking-widest uppercase mb-2">
                    <Trophy className="h-3.5 w-3.5 text-glow-subtle" />
                    {trainer.specialty}
                  </div>

                  {/* Name */}
                  <h3 className="font-display font-black text-2xl text-white tracking-wider uppercase group-hover:text-red-500 transition-colors duration-200">
                    {trainer.name}
                  </h3>

                  {/* Experience */}
                  <div className="font-cyber text-[10px] text-neutral-400 mt-1 mb-4 tracking-widest uppercase flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-red-500 animate-pulse" />
                    {trainer.experience}
                  </div>

                  <div className="pt-4 border-t border-red-500/10 flex items-center justify-between text-xs text-neutral-400">
                    <span className="font-sans font-medium">1-On-1 High-Velocity Access</span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-red-500 font-cyber text-[10px] font-bold tracking-wider hover:text-white transition-colors duration-200 uppercase"
                    >
                      Book Session
                      <ExternalLink className="h-3.5 w-3.5" />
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
