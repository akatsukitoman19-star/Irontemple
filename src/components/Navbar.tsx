import React, { useState, useEffect } from "react";
import { Dumbbell, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  // Track scroll position to alter styles (solidifying glassmorphic blur)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Very simple active state scroll trigger
      const sections = ["home", "programs", "trainers", "pricing", "gallery", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveTab(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "home", label: "Home", href: "#home" },
    { id: "programs", label: "Programs", href: "#programs" },
    { id: "trainers", label: "Trainers", href: "#trainers" },
    { id: "pricing", label: "Pricing", href: "#pricing" },
    { id: "gallery", label: "Gallery", href: "#gallery" },
    { id: "contact", label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="navbar-main"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 bg-[#030303]/90 backdrop-blur-xl border-b border-red-500/10 shadow-[0_4px_30px_rgba(239,68,68,0.05)]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="p-2 bg-gradient-to-br from-red-600 to-[#1e0303] rounded-lg group-hover:scale-110 transition-transform duration-300 flex items-center justify-center glow-accent border border-red-500/35">
            <Dumbbell className="h-5 w-5 text-white" />
          </div>
          <span className="font-cyber font-black tracking-[0.14em] text-xl md:text-2xl text-white group-hover:text-red-500 transition-colors duration-300">
            IRON<span className="text-red-500 text-glow">HOUSE</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative font-cyber text-xs font-bold tracking-[0.2em] uppercase transition-colors duration-300 py-2 hover:text-red-500 ${
                  activeTab === item.id ? "text-red-500 font-black text-glow-subtle" : "text-neutral-400"
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-600 rounded-full shadow-[0_0_12px_#ef4444]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#pricing");
            }}
            className="px-6 py-2.5 rounded-lg bg-transparent border border-red-500/35 text-white font-cyber text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 hover:bg-neutral-900/60 hover:text-red-500 hover:border-red-500 hover:shadow-[0_0_20px_rgba(239,68,68,0.25)] hover:scale-105 active:scale-95"
          >
            Membership
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors duration-200"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-64 bg-[#030303] border-l border-red-500/10 z-50 transform transition-transform duration-300 cubic-bezier(0.16, 1, 0.3, 1) md:hidden shadow-[0_0_40px_rgba(0,0,0,0.9)] ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <span className="font-cyber font-bold text-xs tracking-wider text-neutral-400">Navigation</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 text-neutral-400 hover:text-white"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <ul className="flex flex-col gap-5">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`block py-2 text-xs font-cyber font-bold tracking-[0.15em] uppercase transition-colors duration-200 ${
                      activeTab === item.id ? "text-red-500 pl-2 border-l-2 border-red-600 text-glow-subtle" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto">
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#pricing");
              }}
              className="block text-center w-full px-6 py-3 rounded-lg bg-red-600 text-white font-cyber text-xs font-bold tracking-[0.25em] uppercase transition-transform hover:scale-105 cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.4)]"
            >
              Get Membership
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}
    </nav>
  );
}
