import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY } from "../gymData";
import { Eye, Plus } from "lucide-react";

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterCategories = ["all", "Powerlifting", "CrossFit", "Strength Area", "Conditioning", "Elite Equipment", "Metabolic Cardio"];

  const filteredItems = GALLERY.filter((item) => {
    if (activeFilter === "all") return true;
    return item.category.toLowerCase().includes(activeFilter.toLowerCase()) || 
           item.title.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-[#050505] overflow-hidden">
      {/* Absolute glow filters */}
      <div className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-red-600/[0.01] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-red-500 font-sans text-xs font-black tracking-widest uppercase mb-3 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
            VISUAL DOMINANCE
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase mt-1">
            HOUSE <span className="text-red-600 text-glow">GALLERY</span>
          </h2>
          <p className="font-sans text-stone-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Take a dynamic look into our elite conditioning fields, raw lifting platforms, and customized premium interior infrastructure.
          </p>
        </div>

        {/* Dynamic Filter Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full font-display text-xs font-bold tracking-widest uppercase transition-all duration-300 pointer-events-auto cursor-pointer ${
                activeFilter === category
                  ? "bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.45)] scale-105"
                  : "bg-neutral-900/60 text-stone-400 hover:text-white border border-neutral-800 hover:border-neutral-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group relative rounded-2xl overflow-hidden bg-neutral-950 aspect-[4/3] border border-white/[0.04]"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-50"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid caption detail box */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  {/* Category label */}
                  <span className="text-red-500 font-sans text-xs font-extrabold tracking-widest uppercase mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    {item.category}
                  </span>
                  
                  {/* Title of standard graphic frame */}
                  <h3 className="font-display font-black text-xl text-white uppercase tracking-wider">
                    {item.title}
                  </h3>

                  {/* Plus layout trigger */}
                  <div className="absolute top-4 right-4 p-2 bg-red-600 rounded-full text-white scale-75 group-hover:scale-100 transition-transform duration-300">
                    <Plus className="h-4 w-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
