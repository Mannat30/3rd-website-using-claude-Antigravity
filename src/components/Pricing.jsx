import React, { useState } from 'react';
import { Check, ArrowRight, Zap, Shield, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const plans = [
  {
    name: "AI Pilot",
    tag: "Start Here",
    description: "For teams exploring automation for the first time.",
    price: { monthly: 1900, annual: 1500 },
    features: [
      "1 Custom AI Agent or Chatbot",
      "Standard LLM integrations (GPT-4o)",
      "Database schema synchronization",
      "Standard accuracy evaluations",
      "Email & Slack support (24hr SLA)",
      "Basic monitoring dashboard",
    ],
    cta: "Start Pilot",
    popular: false,
    icon: Zap,
    accentColor: 'rgba(99,102,241,0.08)',
    borderColor: 'rgba(255,255,255,0.06)',
  },
  {
    name: "AI Scale",
    tag: "Most Popular",
    description: "For scaling teams that need multi-agent orchestration.",
    price: { monthly: 4900, annual: 3900 },
    features: [
      "Up to 4 Custom AI Agents / Chatbots",
      "Cognitive workflow triggers (n8n/Python)",
      "Vector DB setup & dynamic RAG updates",
      "Safety guardrails implementation",
      "Bi-weekly prompt tuning & optimization",
      "Enterprise analytics dashboard",
      "Priority Slack (sub-2hr response)",
      "Dedicated AI Architect",
    ],
    cta: "Accelerate Now",
    popular: true,
    icon: Star,
    accentColor: 'rgba(99,102,241,0.12)',
    borderColor: 'rgba(99,102,241,0.45)',
  },
  {
    name: "Enterprise",
    tag: "Custom SLA",
    description: "Bespoke intelligence infrastructure at any scale.",
    price: { monthly: null, annual: null },
    features: [
      "Unlimited agents & event pipelines",
      "Local open-source model fine-tuning",
      "Air-gapped on-premise installation",
      "Dedicated GPU cluster configuration",
      "Continuous optimization audits",
      "99.9% uptime SLA guarantee",
      "24/7 emergency phone support",
      "Full IP ownership transfer",
    ],
    cta: "Speak to Founders",
    popular: false,
    icon: Shield,
    accentColor: 'rgba(16,185,129,0.07)',
    borderColor: 'rgba(255,255,255,0.06)',
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState('annual');

  const handleCtaClick = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="section-divider mx-auto max-w-5xl" />

      <section id="pricing" className="py-24 bg-background relative overflow-hidden">

        <div className="absolute top-1/2 left-[-8%] w-[500px] h-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-[-8%] w-[400px] h-[400px] rounded-full bg-emerald-500/4 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-zinc-800 bg-zinc-950 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.15em] mb-5">
              Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-5 leading-[1.1]">
              Flat-Rate Retainers.<br />
              <span className="text-gradient">Zero Surprises.</span>
            </h2>
            <p className="text-base text-zinc-500 mb-10">
              No hidden fees. Custom AI systems built and maintained under a structured monthly retainer.
            </p>

            {/* Billing Toggle — fixed with proper Tailwind classes */}
            <div className="inline-flex items-center gap-4 bg-zinc-950 border border-zinc-900 rounded-full px-5 py-2.5">
              <span className={`text-xs font-semibold transition-colors duration-300 ${billing === 'monthly' ? 'text-white' : 'text-zinc-600'}`}>
                Monthly
              </span>

              <button
                onClick={() => setBilling(p => p === 'monthly' ? 'annual' : 'monthly')}
                aria-label="Toggle billing period"
                className="relative w-11 h-6 rounded-full border border-zinc-800 bg-zinc-900 focus:outline-none flex-shrink-0"
              >
                <motion.div
                  layout
                  transition={{ type: 'spring', stiffness: 600, damping: 35 }}
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md"
                  style={{ left: billing === 'annual' ? 'calc(100% - 22px)' : '2px' }}
                />
              </button>

              <span className={`text-xs font-semibold transition-colors duration-300 flex items-center gap-1.5 ${billing === 'annual' ? 'text-white' : 'text-zinc-600'}`}>
                Annually
                <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-full">
                  −20%
                </span>
              </span>
            </div>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan, index) => {
              const PlanIcon = plan.icon;
              const price = billing === 'annual' ? plan.price.annual : plan.price.monthly;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative rounded-2xl border flex flex-col justify-between p-8 transition-all duration-300 ${
                    plan.popular ? 'scale-[1.025]' : 'hover:border-zinc-800'
                  }`}
                  style={{
                    background: `linear-gradient(135deg, rgba(12,12,18,0.95) 0%, rgba(8,8,12,0.98) 100%)`,
                    borderColor: plan.borderColor,
                    boxShadow: plan.popular
                      ? '0 0 0 1px rgba(99,102,241,0.4), 0 24px 60px rgba(99,102,241,0.14), 0 4px 20px rgba(0,0,0,0.5)'
                      : '0 4px 20px rgba(0,0,0,0.3)',
                  }}
                >
                  {/* Popular glow top bar */}
                  {plan.popular && (
                    <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent rounded-full" />
                  )}

                  {/* Badge */}
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-600 text-[10px] font-bold text-white uppercase tracking-widest shadow-lg shadow-indigo-500/30">
                      Most Popular
                    </div>
                  )}

                  <div>
                    {/* Plan Icon & Name */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800">
                        <PlanIcon className="w-4 h-4 text-zinc-400" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{plan.tag}</p>
                        <h3 className="text-lg font-bold text-white leading-tight">{plan.name}</h3>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-500 mb-7 leading-relaxed">{plan.description}</p>

                    {/* Price */}
                    <div className="mb-7 flex items-baseline gap-1.5 min-h-[50px]">
                      <AnimatePresence mode="wait">
                        {price !== null ? (
                          <motion.div
                            key={`${price}-${billing}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-baseline gap-1.5"
                          >
                            <span className="text-4xl font-black text-white tracking-tight">
                              ${price.toLocaleString()}
                            </span>
                            <span className="text-xs text-zinc-500 font-medium">/mo</span>
                          </motion.div>
                        ) : (
                          <motion.span
                            key="custom"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-4xl font-black text-white tracking-tight"
                          >
                            Custom
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="h-px bg-zinc-900 mb-7" />

                    {/* Features */}
                    <ul className="flex flex-col gap-3.5 text-left mb-8">
                      {plan.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs text-zinc-400">
                          <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <a
                    href="#contact"
                    onClick={handleCtaClick}
                    className={`btn-shimmer w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-bold tracking-wide transition-all duration-300 ${
                      plan.popular
                        ? 'text-black'
                        : 'bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800 hover:border-zinc-700'
                    }`}
                    style={plan.popular ? {
                      background: 'linear-gradient(135deg, #ffffff 0%, #e0e7ff 100%)',
                      boxShadow: '0 4px 20px rgba(255,255,255,0.15), 0 1px 0 rgba(255,255,255,0.8) inset',
                    } : {}}
                  >
                    {plan.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom trust note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-[11px] text-zinc-600 mt-10"
          >
            All plans include a free discovery call · No contracts · Cancel anytime
          </motion.p>
        </div>
      </section>
    </>
  );
}
