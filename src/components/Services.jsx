import React, { useRef, useState, useCallback } from 'react';
import { Bot, Globe, MessageSquare, Zap, Database, ArrowRight, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: Bot,
    iconColor: 'text-indigo-400',
    iconBg: 'bg-indigo-500/10',
    title: "Autonomous AI Agents",
    description: "Replace manual operations with agentic teams that execute complex tasks, integrate into CRMs, manage data entries, and run back-office systems with zero human intervention.",
    span: "md:col-span-2",
    badge: "Most Requested",
    glowColor: 'rgba(99,102,241,0.2)',
    techs: ["LangChain", "CrewAI", "AutoGen", "OpenAI API"],
  },
  {
    icon: Globe,
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/10',
    title: "AI-Powered Websites & Apps",
    description: "Sleek, lightning-fast interfaces packed with semantic search, user-specific recommendations, and generative AI features built in Next.js or React.",
    span: "md:col-span-1",
    glowColor: 'rgba(59,130,246,0.2)',
    techs: ["React", "Next.js", "Vercel AI SDK"],
  },
  {
    icon: MessageSquare,
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/10',
    title: "Cognitive Chatbots",
    description: "Enterprise bots that access your knowledge base via secure RAG pipelines, resolving 85%+ of customer issues with human-grade empathy.",
    span: "md:col-span-1",
    glowColor: 'rgba(139,92,246,0.2)',
    techs: ["Vector DBs", "Pinecone", "LlamaIndex"],
  },
  {
    icon: Zap,
    iconColor: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10',
    title: "Workflow Automation & Pipes",
    description: "Bulletproof event pipelines using custom APIs, n8n, or Python scripts that link email, billing, databases, and marketing platforms dynamically.",
    span: "md:col-span-2",
    badge: "10x Productivity",
    glowColor: 'rgba(16,185,129,0.18)',
    techs: ["n8n", "Make", "Custom API", "Python"],
  },
  {
    icon: Database,
    iconColor: 'text-violet-400',
    iconBg: 'bg-violet-500/10',
    title: "Custom LLMs & Enterprise RAG",
    description: "Fine-tune models on your private corporate data. Fully local, air-gapped secure pipelines that protect IP while delivering super-intelligent responses.",
    span: "md:col-span-3",
    glowColor: 'rgba(124,58,237,0.15)',
    techs: ["Llama-3", "Mistral", "Qdrant", "Air-Gap Deploy"],
  },
];

/* Mouse-tracking spotlight card */
const SpotlightCard = ({ service, variants }) => {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const Icon = service.icon;

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, opacity: 1 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSpotlight(prev => ({ ...prev, opacity: 0 }));
  }, []);

  return (
    <motion.div
      ref={cardRef}
      variants={variants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`spotlight-card relative rounded-2xl border border-zinc-900 bg-zinc-950 p-8 flex flex-col justify-between group transition-colors duration-300 hover:border-zinc-800 cursor-default ${service.span}`}
    >
      {/* Mouse spotlight */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
        style={{
          opacity: spotlight.opacity,
          background: `radial-gradient(350px circle at ${spotlight.x}% ${spotlight.y}%, ${service.glowColor}, transparent 70%)`,
        }}
      />

      {/* Top corner glow */}
      <div
        className="absolute -right-16 -top-16 w-40 h-40 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${service.glowColor}, transparent 70%)` }}
      />

      {/* Linear top border shimmer */}
      <div
        className="absolute top-0 left-8 right-8 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-full"
        style={{ background: `linear-gradient(to right, transparent, ${service.glowColor}, transparent)` }}
      />

      <div className="relative z-10">
        {/* Icon & Badge */}
        <div className="flex items-start justify-between mb-6">
          <div className={`flex items-center justify-center w-11 h-11 rounded-xl ${service.iconBg} border border-white/5`}>
            <Icon className={`w-5 h-5 ${service.iconColor}`} />
          </div>
          {service.badge && (
            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
              {service.badge}
            </span>
          )}
        </div>

        <h3 className="text-[1.05rem] font-bold text-white mb-3 leading-snug">{service.title}</h3>
        <p className="text-sm text-zinc-500 mb-6 leading-[1.7]">{service.description}</p>
      </div>

      {/* Footer */}
      <div className="relative z-10">
        <div className="flex flex-wrap gap-1.5 mb-5">
          {service.techs.map((t, i) => (
            <span key={i} className="text-[10px] font-mono text-zinc-600 border border-zinc-800 px-2 py-0.5 rounded-md bg-zinc-900/50">
              {t}
            </span>
          ))}
        </div>
        <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 group-hover:text-white transition-colors duration-300">
          Request Blueprint
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </motion.div>
  );
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: 'spring', stiffness: 90, damping: 18 },
  },
};

export default function Services() {
  return (
    <>
      {/* Section divider */}
      <div className="section-divider mx-auto max-w-5xl" />

      <section id="services" className="py-24 bg-background relative overflow-hidden">

        {/* Background radial */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-brand-indigo/4 blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-950 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.15em] mb-5">
              <Cpu className="w-3 h-3 text-brand-indigo" />
              Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-5 leading-[1.1]">
              Everything You Need to<br />
              <span className="text-gradient">Dominate with AI</span>
            </h2>
            <p className="text-base text-zinc-500 leading-relaxed max-w-lg mx-auto">
              We design, build, and deploy secure AI systems engineered to multiply your business KPIs — not just demos.
            </p>
          </motion.div>

          {/* Bento Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {services.map((service, i) => (
              <SpotlightCard key={i} service={service} variants={cardVariants} />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
