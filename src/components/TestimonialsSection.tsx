import React from "react";
import { motion } from "motion/react";
import { TESTIMONIALS } from "../gymData";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-[#090909] overflow-hidden">
      {/* Visual background splash */}
      <div className="absolute right-0 bottom-10 w-80 h-80 rounded-full bg-red-600/[0.02] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-red-500 font-sans text-xs font-black tracking-widest uppercase mb-3 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            VETTED TRIUMPHS
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase mt-1">
            MEMBER <span className="text-red-600 text-glow">REVIEWS</span>
          </h2>
          <p className="font-sans text-stone-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Read direct experiences from dedicated champions, powerlifters, and athletes who altered their lives through discipline inside the house.
          </p>
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, index) => {
            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-panel p-8 rounded-2xl flex flex-col justify-between relative border border-white/[0.04] hover:border-red-500/20 group transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.2)]"
              >
                {/* Large Background Quote icon */}
                <div className="absolute top-6 right-6 text-neutral-800 group-hover:text-red-900/35 transition-colors duration-300 pointer-events-none">
                  <Quote className="h-8 w-8 rotate-180" />
                </div>

                {/* Stars Row */}
                <div className="flex items-center gap-1 mb-6 text-red-500">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-red-500 text-red-500 text-glow-subtle" />
                  ))}
                </div>

                {/* Content Paragraph */}
                <p className="font-sans text-stone-300 italic leading-relaxed text-sm mb-8 relative z-10">
                  "{review.content}"
                </p>

                {/* Profile bio stripe */}
                <div className="flex items-center gap-4 pt-6 border-t border-white/[0.04] mt-auto">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover border border-white/10 group-hover:border-red-500/50 transition-colors duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-display font-bold text-sm text-white tracking-wide uppercase">
                      {review.name}
                    </h4>
                    <span className="font-sans text-neutral-500 text-xs">
                      {review.role}
                    </span>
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
