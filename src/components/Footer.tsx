import React from "react";
import { Dumbbell, ArrowRight } from "lucide-react";

export default function Footer() {
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/[0.03] pt-16 pb-12 relative overflow-hidden">
      {/* Decorative gradient stripes */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-4/5 h-[1px] bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/[0.04]">
          
          {/* Column 1: Brand details */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={handleLogoClick}
              className="flex items-center gap-2 group cursor-pointer w-fit"
            >
              <div className="p-2 bg-gradient-to-br from-red-600 to-red-900 rounded-lg flex items-center justify-center">
                <Dumbbell className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-black tracking-wider text-xl text-white uppercase">
                IRON<span className="text-red-600 text-glow-subtle">HOUSE</span>
              </span>
            </a>
            
            <p className="font-sans text-neutral-400 text-sm leading-relaxed max-w-sm pt-2">
              The premier hyper-performance conditioning space for elite strength athletes. Designed with pristine equipment and glowing red focus environments.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 lg:col-start-6 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#ef4444] text-glow-subtle">
              House Directory
            </h4>
            <ul className="space-y-2 font-sans text-sm text-neutral-400">
              <li>
                <a href="#home" className="hover:text-white hover:pl-1 transition-all">Home Base</a>
              </li>
              <li>
                <a href="#programs" className="hover:text-white hover:pl-1 transition-all">Training Programs</a>
              </li>
              <li>
                <a href="#trainers" className="hover:text-white hover:pl-1 transition-all">Certified Masters</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white hover:pl-1 transition-all">Membership Pricing</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Inquire box */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-[#ef4444] text-glow-subtle">
              Relentless Transmission
            </h4>
            <p className="font-sans text-stone-400 text-xs leading-relaxed">
              Subscribe to obtain limited edition seminar dates, local lifting matches, and nutrition bio-updates.
            </p>
            
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter elite email"
                className="w-full bg-neutral-900 border border-neutral-800 focus:border-red-600 focus:outline-none rounded-xl px-4 py-2.5 text-xs text-white placeholder-stone-600"
              />
              <button className="px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-colors">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row: copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p className="font-sans text-center sm:text-left">
            &copy; {currentYear} IRON HOUSE Luxury Gym. All rights reserved.
          </p>
          
          <div className="flex gap-6 font-sans">
            <a href="#contact" className="hover:text-[#ef4444] transition-colors">Security Rules</a>
            <a href="#contact" className="hover:text-[#ef4444] transition-colors">Operational Terms</a>
            <a href="#contact" className="hover:text-[#ef4444] transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
