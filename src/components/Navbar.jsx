import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Process', href: '#process' },
  { name: 'Case Studies', href: '#case-studies' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'py-4' : 'py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`relative flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 ${
            scrolled 
              ? 'glassmorphism border-zinc-800/80' 
              : 'bg-transparent border-transparent'
          } border`}>
            
            {/* Logo */}
            <a 
              href="#hero" 
              onClick={(e) => scrollToSection(e, '#hero')}
              className="flex items-center gap-2 text-white font-semibold text-lg tracking-tight group"
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-indigo via-brand-purple to-emerald-400 opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <Sparkles className="w-4 h-4 text-brand-indigo group-hover:text-white transition-colors duration-500" />
              </div>
              <span className="font-semibold tracking-wide font-sans text-xl text-white">NEXUS<span className="text-brand-indigo font-bold font-sans">.</span>AI</span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors duration-300 relative py-1"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="relative group overflow-hidden px-5 py-2 rounded-full border border-zinc-800 bg-zinc-950 text-sm font-medium text-white transition-all duration-300 hover:border-zinc-700"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-brand-indigo/10 to-brand-purple/10 transition-transform duration-500"></div>
                <span className="relative flex items-center gap-1.5">
                  Book a Call
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </span>
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1 text-zinc-400 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute top-20 left-0 w-full px-6 md:hidden z-40"
            >
              <div className="glassmorphism rounded-2xl p-6 border border-zinc-850 flex flex-col gap-5">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-base font-medium text-zinc-450 hover:text-white transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                ))}
                <hr className="border-zinc-800" />
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-brand-indigo to-brand-purple hover:from-brand-indigo/90 hover:to-brand-purple/90 text-sm font-semibold text-white transition-all duration-300"
                >
                  Book a Call
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
