import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useParallax } from './hooks/useParallax';

// ─── Section divider component ────────────────────────────────────────────────
function SectionDivider({ accent = false }) {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div
        className="h-px"
        style={{
          background: accent
            ? 'linear-gradient(to right, transparent, rgba(99,102,241,0.3) 30%, rgba(139,92,246,0.2) 70%, transparent)'
            : 'linear-gradient(to right, transparent, rgba(255,255,255,0.06) 30%, rgba(255,255,255,0.06) 70%, transparent)',
        }}
      />
    </div>
  );
}

// ─── Parallax ambient blob ─────────────────────────────────────────────────────
function ParallaxBlob({ className, style, speed }) {
  const ref = useParallax(speed);
  return <div ref={ref} className={className} style={style} />;
}

// ─── Scroll-reveal section wrapper ───────────────────────────────────────────
function RevealSection({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <div
      className="relative min-h-screen bg-background text-zinc-300 font-sans overflow-x-hidden"
      style={{ overflowX: 'hidden' }}
    >
      {/* ── Global grid background ── */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.022) 1px, transparent 1px)',
          backgroundSize: '4rem 4rem',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, black 60%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, black 60%, transparent 100%)',
        }}
      />

      {/* ── Global parallax ambient glows (fixed, so they shift with scroll) ── */}
      <ParallaxBlob
        speed={-0.06}
        className="fixed top-[-5%] left-[-12%] w-[700px] h-[700px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.09) 0%, transparent 70%)' }}
      />
      <ParallaxBlob
        speed={0.05}
        className="fixed top-[45%] right-[-15%] w-[650px] h-[650px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)' }}
      />
      <ParallaxBlob
        speed={-0.04}
        className="fixed bottom-[10%] left-[15%] w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)' }}
      />

      {/* ── Navbar ── */}
      <Navbar />

      {/* ── Main content ── */}
      <div className="relative z-10">

        {/* Hero — full screen 3D scene, no reveal wrapper */}
        <Hero />

        {/* Services */}
        <SectionDivider accent />
        <RevealSection>
          <Services />
        </RevealSection>

        {/* Process */}
        <SectionDivider />
        <RevealSection delay={0.05}>
          <Process />
        </RevealSection>

        {/* Case Studies */}
        <SectionDivider accent />
        <RevealSection delay={0.05}>
          <CaseStudies />
        </RevealSection>

        {/* Testimonials */}
        <SectionDivider />
        <RevealSection delay={0.05}>
          <Testimonials />
        </RevealSection>

        {/* Pricing */}
        <SectionDivider accent />
        <RevealSection delay={0.05}>
          <Pricing />
        </RevealSection>

        {/* FAQ */}
        <SectionDivider />
        <RevealSection delay={0.05}>
          <FAQ />
        </RevealSection>

        {/* Contact */}
        <SectionDivider accent />
        <RevealSection delay={0.05}>
          <Contact />
        </RevealSection>

        {/* Footer */}
        <SectionDivider />
        <Footer />
      </div>
    </div>
  );
}
