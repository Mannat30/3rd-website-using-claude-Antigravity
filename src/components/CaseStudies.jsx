import React, { useState } from 'react';
import { TrendingUp, Clock, AlertCircle, ArrowUpRight, ShieldCheck, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ["All", "Agents", "Websites", "Workflows"];

const caseStudies = [
  {
    id: 1,
    title: "Autonomous Dispatch Fleet for Veridian Logistics",
    category: "Agents",
    metrics: {
      primary: "82%",
      label: "Operational Cost Cut",
      secondary: "12,000+",
      subLabel: "Calls Handled/Mo"
    },
    challenge: "Dispatch routing and client check-calls took up 80% of staff hours, resulting in slow responses during peak times.",
    solution: "Built a swarm of three AI Agents syncing through Slack, Twilio, and internal database layers, dealing with customer updates autonomously.",
    details: [
      "24/7 client dispatch call automation",
      "Dynamic routing and schedule updating",
      "Sub-2 second response latency"
    ],
    glow: "rgba(99, 102, 241, 0.2)"
  },
  {
    id: 2,
    title: "AI E-Commerce App for Apex Retail",
    category: "Websites",
    metrics: {
      primary: "+45%",
      label: "Conversion Jump",
      secondary: "+$1.2M",
      subLabel: "New Sales Generated"
    },
    challenge: "Traditional static shop search resulted in high drop-off rates due to irrelevance and long click pathways.",
    solution: "Developed a custom React/Next.js store interface with semantic LLM search and real-time user recommendation profiles.",
    details: [
      "Natural language search index",
      "Dynamic real-time personalization",
      "Fully headless serverless deployment"
    ],
    glow: "rgba(16, 185, 129, 0.2)"
  },
  {
    id: 3,
    title: "Cognitive CRM Syncing for Novatech Systems",
    category: "Workflows",
    metrics: {
      primary: "140 hrs",
      label: "Saved / Employee / Mo",
      secondary: "0%",
      subLabel: "Human Data Entry Errors"
    },
    challenge: "Sales executives spent hours manually copying client notes, PDFs, and invoices into multiple hub platforms.",
    solution: "Engineered secure n8n + Python pipelines with layout LLM parsers to process invoices and update databases automatically.",
    details: [
      "Document parsing with GPT-4o-mini",
      "Cross-platform webhook syncs",
      "Proactive error logging & alerting"
    ],
    glow: "rgba(124, 58, 237, 0.2)"
  }
];

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredStudies = activeCategory === "All"
    ? caseStudies
    : caseStudies.filter(study => study.category === activeCategory);

  return (
    <section id="case-studies" className="py-24 bg-background relative overflow-hidden">
      
      {/* Background gradients */}
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
              <TrendingUp className="w-3.5 h-3.5 text-brand-blue" />
              Proven Impact
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
              Real Impact, Hard Metrics
            </h2>
            <p className="text-sm sm:text-base text-zinc-450 leading-relaxed">
              Explore how we translate cutting-edge AI technologies into massive efficiency increases and bottom-line savings for enterprise clients.
            </p>
          </div>

          {/* Categories Tab Swiper */}
          <div className="flex flex-wrap gap-2.5 bg-zinc-950 border border-zinc-900 rounded-full p-1.5 self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 relative ${
                  activeCategory === cat
                    ? 'text-white bg-zinc-800'
                    : 'text-zinc-550 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study) => (
              <motion.div
                key={study.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glassmorphism-premium rounded-2xl border-zinc-850 hover:border-zinc-800 flex flex-col justify-between overflow-hidden shadow-2xl relative group min-h-[500px]"
              >
                {/* Radial Glow on Card Hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(400px circle at 50% 50%, ${study.glow}, transparent 80%)`
                  }}
                />

                <div className="p-8">
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest border border-zinc-850 px-2.5 py-0.5 rounded bg-zinc-900/40">
                      {study.category}
                    </span>
                    <a href="#contact" className="p-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-white group-hover:border-zinc-700 transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-4 leading-snug group-hover:text-brand-blue transition-colors">
                    {study.title}
                  </h3>

                  <hr className="border-zinc-900 mb-6" />

                  {/* Challenge & Solution */}
                  <div className="flex flex-col gap-4 text-xs text-left mb-6">
                    <div>
                      <span className="font-semibold text-zinc-400 block mb-1">Challenge</span>
                      <p className="text-zinc-500 leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-zinc-400 block mb-1">Solution</span>
                      <p className="text-zinc-500 leading-relaxed">{study.solution}</p>
                    </div>
                  </div>
                </div>

                {/* Metrics Footer Section */}
                <div className="p-8 bg-zinc-950/90 border-t border-zinc-900 mt-auto flex flex-col gap-6">
                  
                  {/* Huge Statistics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-3xl font-extrabold text-white tracking-tight">
                        {study.metrics.primary}
                      </p>
                      <p className="text-[10px] text-zinc-550 uppercase tracking-wider font-semibold mt-0.5 leading-tight">
                        {study.metrics.label}
                      </p>
                    </div>
                    <div>
                      <p className="text-3xl font-extrabold text-white tracking-tight">
                        {study.metrics.secondary}
                      </p>
                      <p className="text-[10px] text-zinc-550 uppercase tracking-wider font-semibold mt-0.5 leading-tight">
                        {study.metrics.subLabel}
                      </p>
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div className="flex flex-col gap-2">
                    {study.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[10px] text-zinc-400">
                        <Check className="w-3.5 h-3.5 text-emerald-450 flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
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
