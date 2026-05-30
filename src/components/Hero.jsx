import React, { useRef, useState, useEffect, lazy, Suspense } from 'react';
import { ArrowRight, Bot, Zap, Shield, ChevronDown } from 'lucide-react';
import { motion, useInView, animate } from 'framer-motion';

// Lazy-load the heavy 3D canvas so it doesn't block first paint
const HeroScene = lazy(() => import('./three/HeroScene'));

// ─── Animated counter ─────────────────────────────────────────────────────────
function useCounter(target, duration, inView) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, target, {
      duration,
      ease: [0.25, 0.46, 0.45, 0.94],
      onUpdate: (v) => setVal(Math.round(v * 10) / 10),
    });
    return () => ctrl.stop();
  }, [inView, target, duration]);
  return val;
}

function StatCounter({ value, suffix = '', prefix = '', label, inView, delay = 0 }) {
  const isFloat  = String(value).includes('.');
  const numeric  = parseFloat(String(value).replace(/[^0-9.]/g, ''));
  const counted  = useCounter(numeric, 1.6, inView);
  const display  = `${prefix}${isFloat ? counted.toFixed(1) : Math.round(counted)}${suffix}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
    >
      <p className="text-2xl sm:text-3xl font-black text-white tracking-tight tabular-nums font-sans">
        {display}
      </p>
      <p className="text-[10px] text-zinc-500 font-semibold uppercase tracking-[0.14em] mt-1">{label}</p>
    </motion.div>
  );
}

// ─── Logos strip ──────────────────────────────────────────────────────────────
const LOGOS = [
  { name: 'Stripe',     color: '#635BFF' },
  { name: 'Notion',     color: '#ffffff' },
  { name: 'Vercel',     color: '#ffffff' },
  { name: 'OpenAI',     color: '#19C37D' },
  { name: 'Linear',     color: '#5E6AD2' },
  { name: 'Anthropic',  color: '#CC9B7A' },
  { name: 'Figma',      color: '#F24E1E' },
  { name: 'Salesforce', color: '#00A1E0' },
];

function LogosStrip() {
  const doubled = [...LOGOS, ...LOGOS];
  return (
    <div className="w-full overflow-hidden logos-fade-mask">
      <div className="logos-track">
        {doubled.map((logo, i) => (
          <span
            key={i}
            className="mx-8 text-sm font-semibold tracking-tight opacity-25 hover:opacity-55 transition-opacity duration-300 whitespace-nowrap select-none"
            style={{ color: logo.color }}
          >
            {logo.name}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Word-by-word animated headline ──────────────────────────────────────────
function AnimatedHeadline() {
  const wordVariants = {
    hidden:  { opacity: 0, y: 28, filter: 'blur(8px)' },
    visible: { opacity: 1, y: 0,  filter: 'blur(0px)',
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.h1
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.08 }}
      className="text-[2.5rem] sm:text-[3.2rem] md:text-[3.8rem] font-black tracking-[-0.03em] leading-[1.06] text-white mb-7"
    >
      {/* Line 1 */}
      <span className="flex flex-wrap gap-x-[0.22em]">
        {['We', 'Build', 'the'].map((w, i) => (
          <motion.span key={i} variants={wordVariants} style={{ display: 'inline-block' }}>{w}</motion.span>
        ))}
      </span>
      {/* Line 2 — animated gradient */}
      <span className="flex flex-wrap gap-x-[0.22em]">
        {['AI', 'Infrastructure'].map((w, i) => (
          <motion.span
            key={i}
            variants={wordVariants}
            className="text-gradient-animated"
            style={{ display: 'inline-block' }}
          >{w}</motion.span>
        ))}
      </span>
      {/* Line 3 */}
      <span className="flex flex-wrap gap-x-[0.22em]">
        {['Your', 'Business', 'Deserves.'].map((w, i) => (
          <motion.span key={i} variants={wordVariants} style={{ display: 'inline-block' }}>{w}</motion.span>
        ))}
      </span>
    </motion.h1>
  );
}

// ─── Hero section ─────────────────────────────────────────────────────────────
export default function Hero() {
  const statsRef  = useRef(null);
  const inView    = useInView(statsRef, { once: true, margin: '-60px' });

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col overflow-hidden bg-background"
    >
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 bg-grid-glow pointer-events-none opacity-60 z-0" />

      {/* Ambient glow blobs */}
      <div className="absolute top-[10%]  left-[-15%] w-[700px] h-[700px] rounded-full glow-sphere-1 pointer-events-none z-0" />
      <div className="absolute bottom-[5%] right-[-15%] w-[700px] h-[700px] rounded-full glow-sphere-2 pointer-events-none z-0" />

      {/* ── Main content grid ── */}
      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-0 items-center pt-28 pb-10">

        {/* LEFT — copy */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center py-8">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border mb-8"
            style={{
              borderColor: 'rgba(99,102,241,0.3)',
              background: 'rgba(99,102,241,0.07)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-indigo animate-pulse flex-shrink-0" />
            <span className="text-[11px] text-indigo-300 font-semibold tracking-wide">
              Enterprise AI Operations Agency · Est. 2022
            </span>
          </motion.div>

          <AnimatedHeadline />

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65 }}
            className="text-base sm:text-[1.05rem] text-zinc-400 max-w-[500px] mb-10 leading-[1.8]"
          >
            Deploy autonomous agent swarms, custom RAG knowledge bases, and
            workflow pipelines that run your business 24/7 — without adding headcount.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-3 mb-14"
          >
            {/* Primary */}
            <a
              href="#contact"
              onClick={scrollTo('#contact')}
              className="btn-shimmer group relative flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-black transition-all duration-300 hover:shadow-[0_8px_30px_rgba(255,255,255,0.2)]"
              style={{
                background: 'linear-gradient(135deg,#ffffff 0%,#e0e7ff 55%,#c7d2fe 100%)',
                boxShadow: '0 4px 20px rgba(255,255,255,0.15), 0 1px 0 rgba(255,255,255,0.8) inset',
              }}
            >
              Consult an AI Architect
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            {/* Secondary */}
            <a
              href="#services"
              onClick={scrollTo('#services')}
              className="group flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-zinc-300 hover:text-white transition-all duration-300"
              style={{
                border: '1px solid rgba(255,255,255,0.09)',
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(10px)',
              }}
            >
              Explore Solutions
              <ArrowRight className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
            </a>
          </motion.div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="grid grid-cols-3 gap-8 border-t pt-8 w-full max-w-[460px]"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            <StatCounter value={99.2} suffix="%"  label="Accuracy Rate"   inView={inView} delay={0}   />
            <StatCounter value={10}   suffix="x"  label="Efficiency Gain" inView={inView} delay={0.1} />
            <StatCounter value={3.4}  prefix="$"  suffix="M+" label="Cost Saved" inView={inView} delay={0.2} />
          </div>
        </div>

        {/* RIGHT — 3D canvas */}
        <div className="lg:col-span-6 relative h-[440px] sm:h-[520px] lg:h-[650px] flex items-center justify-center">

          {/* 3D Scene */}
          <div className="absolute inset-0">
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border border-brand-indigo/30 animate-ping" />
              </div>
            }>
              <HeroScene />
            </Suspense>
          </div>

          {/* Floating glassmorphic cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="absolute top-[14%] -left-2 sm:-left-8 z-20 glassmorphism p-3.5 rounded-2xl max-w-[190px] flex items-start gap-3"
          >
            <div className="p-2 rounded-xl flex-shrink-0" style={{ background: 'rgba(16,185,129,0.12)' }}>
              <Bot className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-white">LeadAgent v4.2</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
                <span className="text-[10px] text-zinc-400 truncate">Processing CRM</span>
              </div>
              <div className="mt-2 w-full h-1 rounded-full bg-zinc-800/80">
                <div className="h-full w-[74%] rounded-full bg-emerald-500/70" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.15 }}
            className="absolute bottom-[22%] -right-2 sm:-right-6 z-20 glassmorphism p-3.5 rounded-2xl max-w-[200px] flex items-start gap-3"
          >
            <div className="p-2 rounded-xl flex-shrink-0" style={{ background: 'rgba(99,102,241,0.12)' }}>
              <Zap className="w-4 h-4 text-brand-indigo" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-white">Throughput</p>
              <p className="text-xl font-black text-white tracking-tight">
                4,812<span className="text-[10px] text-brand-indigo font-normal ml-0.5">tps</span>
              </p>
              <p className="text-[9px] text-emerald-400 font-semibold mt-0.5">↑ 99.98% uptime</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.3 }}
            className="absolute bottom-[8%] left-1/4 z-20 glassmorphism py-2 px-3.5 rounded-full flex items-center gap-2"
          >
            <Shield className="w-3 h-3 text-brand-indigo flex-shrink-0" />
            <span className="text-[9px] font-bold tracking-widest text-zinc-300 uppercase whitespace-nowrap">
              AES-256 · Enterprise Secure
            </span>
          </motion.div>
        </div>
      </div>

      {/* ── Trusted By strip ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="relative z-10 w-full pb-10 pt-10"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <p className="text-center text-[9px] text-zinc-600 uppercase tracking-[0.22em] font-bold mb-5">
          Integrated with Industry Leaders
        </p>
        <LogosStrip />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0 }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1"
      >
        <span className="text-[8px] text-zinc-700 uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown className="w-4 h-4 text-zinc-700" />
        </motion.div>
      </motion.div>
    </section>
  );
}
