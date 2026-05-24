import React from "react";
import { motion } from "motion/react";
import { PLANS } from "../gymData";
import { Check, Flame, HelpCircle, ShieldAlert } from "lucide-react";

export default function PricingSection() {
  const handleCheckoutClick = (planName: string) => {
    // Generate a beautiful preset WhatsApp redirection text based on the plan selected!
    const waText = encodeURIComponent(
      `Hi there! I would love to register and activate the "${planName}" membership at IRON HOUSE. Please guide me through the onboarding process!`
    );
    window.open(`https://wa.me/917891772709?text=${waText}`, "_blank");
  };

  return (
    <section id="pricing" className="relative py-24 md:py-32 bg-[#030303] overflow-hidden cyber-grid scanline">
      {/* Dynamic neon grids behind pricing */}
      <div className="absolute left-10 top-1/3 w-[500px] h-[500px] rounded-full bg-red-600/[0.04] blur-[150px] pointer-events-none" />
      <div className="absolute right-10 bottom-1/3 w-[500px] h-[500px] rounded-full bg-red-600/[0.04] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-red-500 font-cyber text-[10px] font-bold tracking-[0.25em] uppercase mb-4 justify-center text-glow-subtle">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
            INVEST IN YOUR POWER // DECRYPTING VALUES
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight text-white uppercase mt-1">
            MEMBERSHIP <span className="text-red-600 text-glow">PLANS</span>
          </h2>
          <p className="font-sans text-stone-400 mt-4 leading-relaxed max-w-md mx-auto font-light">
            Choose your level of commitment. Structured with transparent high-fidelity attributes. Upgrade, cancel, or modify anytime.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan, index) => {
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-[#110505]/95 border-2 border-red-600 shadow-[0_0_50px_rgba(239,68,68,0.35)] scale-105 z-10 lg:-translate-y-2"
                    : "bg-neutral-950/90 border border-red-500/10 hover:border-red-500/35 hover:shadow-[0_0_25px_rgba(239,68,68,0.08)]"
                }`}
              >
                {/* Recommended Badge on Pro Plan */}
                {plan.highlighted && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white font-cyber text-[9px] font-bold tracking-[0.2em] px-5 py-2 rounded-lg uppercase flex items-center gap-1.5 shadow-[0_0_20px_#ef4444]">
                    <Flame className="h-3.5 w-3.5 animate-pulse" />
                    MOST POPULAR // UNIT-02
                  </div>
                )}

                <div>
                  {/* Plan Identifier */}
                  <div className="font-cyber text-[11px] font-bold tracking-[0.25em] text-neutral-400 uppercase mb-4 flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${plan.highlighted ? "bg-red-500 animate-ping" : "bg-neutral-600"}`} />
                    {plan.name} // SUBSYSTEM
                  </div>

                  {/* Pricing Rate */}
                  <div className="flex items-baseline gap-1 text-white mb-6">
                    <span className="font-cyber text-lg font-black text-red-500">$</span>
                    <span className="font-cyber text-6xl font-black tracking-tighter text-glow-subtle">{plan.price}</span>
                    <span className="font-cyber text-[#ef4444]/60 text-xs font-bold uppercase ml-2 tracking-widest">{plan.period}</span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div
                          className={`p-1 rounded-full flex-shrink-0 mt-0.5 ${
                            plan.highlighted ? "bg-red-950 text-red-500" : "bg-neutral-900 text-neutral-400"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </div>
                        <span className="font-sans text-sm text-stone-300 leading-tight font-light">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  {/* Pricing Buy Action CTA Button */}
                  <button
                    onClick={() => handleCheckoutClick(plan.name)}
                    className={`w-full py-4 rounded-xl font-cyber font-bold tracking-[0.15em] uppercase text-xs transition-all duration-300 cursor-pointer ${
                      plan.highlighted
                        ? "bg-red-600 hover:bg-red-500 text-white shadow-[0_4px_25px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.7)] hover:scale-[1.03]"
                        : "bg-[#110505] hover:bg-[#1a0808] text-white border border-red-500/10 hover:border-red-500/35 active:scale-95"
                    }`}
                  >
                    {plan.buttonText}
                  </button>

                  {/* Secure checkout assurances */}
                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-neutral-500 mt-4 text-center font-cyber tracking-wider">
                    <ShieldAlert className="h-3.5 w-3.5 text-red-500/60 animate-pulse" />
                    <span>ENCRYPTED SECURE DIRECT WHATSAPP PROVISIONING</span>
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
