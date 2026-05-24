import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProgramsSection from "./components/ProgramsSection";
import TrainersSection from "./components/TrainersSection";
import PricingSection from "./components/PricingSection";
import TestimonialsSection from "./components/TestimonialsSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="iron-house-root" className="min-h-screen bg-[#050505] text-[#e5e5e5] font-sans antialiased overflow-x-hidden selection:bg-red-650 selection:text-white">
      {/* Premium background grid overlay */}
      <div className="fixed inset-0 bg-[radial-gradient(rgba(239,68,68,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-[10]" />

      {/* Sticky Top Navigation Bar */}
      <Navbar />

      {/* Main Structural Page Flow */}
      <main className="relative z-20">
        {/* 1. Hero Spotlight Block */}
        <HeroSection />

        {/* 2. Structured Dynamic Programs */}
        <ProgramsSection />

        {/* 3. Trainers / Master Coaches Profile Grid */}
        <TrainersSection />

        {/* 4. Tiered Pricing Plans */}
        <PricingSection />

        {/* 5. Interactive Filterable Visual Gallery */}
        <GallerySection />

        {/* 6. Glowing Customer Testimonials */}
        <TestimonialsSection />

        {/* 7. Detailed Contact Section + Floating WhatsApp & Scroll controls */}
        <ContactSection />
      </main>

      {/* Corporate Luxury Footer */}
      <Footer />
    </div>
  );
}

