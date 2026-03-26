"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Building2 } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#properties", label: "Properties" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-strong shadow-luxury py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative">
            <Building2
              className={`w-8 h-8 transition-transform duration-300 group-hover:scale-110 ${
                isScrolled ? "text-gold" : "text-white"
              }`}
              strokeWidth={1.5}
            />
          </div>
          <div className="flex flex-col">
            <span
              className={`text-lg font-semibold tracking-wide leading-5 transition-colors duration-300 ${
                isScrolled ? "text-luxury-black" : "text-white"
              }`}
            >
              PRESTIGE
            </span>
            <span
              className={`text-[10px] tracking-[0.3em] font-medium transition-colors duration-300 ${
                isScrolled ? "text-gold" : "text-white/80"
              }`}
            >
              ESTATES
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium transition-colors duration-300 group ${
                isScrolled
                  ? "text-luxury-black/70 hover:text-luxury-black"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 w-0 h-[1.5px] transition-all duration-300 group-hover:w-full ${
                  isScrolled ? "bg-gold" : "bg-white"
                }`}
              />
            </a>
          ))}
          <a
            href="#contact"
            className={`ml-2 px-6 py-2.5 text-sm font-medium rounded-full transition-colors duration-300 shadow-luxury ${
              isScrolled
                ? "bg-luxury-black text-white hover:bg-deep-blue"
                : "bg-white text-luxury-black hover:bg-white/90"
            }`}
          >
            Get Started
          </a>
        </div>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`md:hidden p-2 transition-colors duration-300 ${
            isScrolled ? "text-luxury-black" : "text-white"
          }`}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-strong border-t border-gold/10 mt-2"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block text-base font-medium text-luxury-black/80 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileOpen(false)}
                className="block w-full text-center px-6 py-3 bg-luxury-black text-white text-sm font-medium rounded-full hover:bg-deep-blue transition-colors duration-300"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
