import React, { useState } from 'react';
import { Search, Compass, Terminal, ShieldAlert, Rocket, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  {
    id: 1,
    icon: <Search className="w-5 h-5" />,
    title: "Discovery & Audit",
    duration: "Week 1",
    subtitle: "We analyze your operations and identify high-value AI opportunities.",
    description: "Our AI architects map out your manual workflows, software stacks, and team interactions. We calculate clear ROI margins and analyze data safety requirements before writing a single line of code.",
    deliverables: [
      "Process Bottleneck Map",
      "AI ROI Feasibility Report",
      "Data Compliance Evaluation"
    ],
    accent: "text-brand-indigo bg-brand-indigo/10 border-brand-indigo/30"
  },
  {
    id: 2,
    icon: <Compass className="w-5 h-5" />,
    title: "System Architecture",
    duration: "Week 2",
    subtitle: "We design a comprehensive blueprint of your custom AI engine.",
    description: "We define the model topologies (GPT-4, Claude 3.5, or local open-source models), Vector Database schemas (Pinecone, Qdrant), pipeline prompts, and orchestration networks (LangChain, CrewAI) required for your custom stack.",
    deliverables: [
      "Technical System Blueprint",
      "Model & LLM Selection Guide",
      "Vector DB & RAG Schema Layout"
    ],
    accent: "text-brand-blue bg-brand-blue/10 border-brand-blue/30"
  },
  {
    id: 3,
    icon: <Terminal className="w-5 h-5" />,
    title: "Engineering & Integration",
    duration: "Weeks 3-6",
    subtitle: "We build, integrate, and stitch your autonomous agents together.",
    description: "Our developers build your AI web platforms, custom agent structures, API sync processes, and RAG databases. We construct clean dashboards allowing you to track agent runs, costs, and token consumption in real time.",
    deliverables: [
      "Custom React App / Web Portal",
      "Engineered Multi-Agent Chains",
      "Webhook & CRM Synchronization"
    ],
    accent: "text-brand-purple bg-brand-purple/10 border-brand-purple/30"
  },
  {
    id: 4,
    icon: <ShieldAlert className="w-5 h-5" />,
    title: "Guardrails & QA",
    duration: "Week 7",
    subtitle: "We implement safety guardrails, evaluate accuracy, and stress test.",
    description: "AI can drift or hallucinate if unchecked. We implement rigid safety guardrails (LlamaGuard, NeMo), restrict system access scopes, and run recursive agent loop stress tests to assure error-free behavior.",
    deliverables: [
      "LlamaGuard / Prompt Safety Auditing",
      "Infinite Agent Loop Protection",
      "Accuracy Benchmarking (99%+ targets)"
    ],
    accent: "text-brand-emerald bg-brand-emerald/10 border-brand-emerald/30"
  },
  {
    id: 5,
    icon: <Rocket className="w-5 h-5" />,
    title: "Launch & Optimization",
    duration: "Continuous",
    subtitle: "We deploy to production and fine-tune models based on live logs.",
    description: "We push systems live to secure servers (AWS, GCP, Vercel) and establish active logging. As models receive inputs, we analyze usage logs to continuously optimize prompt weights and agent reasoning speeds.",
    deliverables: [
      "Secure Production Deployment",
      "Real-Time Usage Observability Suite",
      "Bi-Weekly Prompt Optimization"
    ],
    accent: "text-pink-400 bg-pink-500/10 border-pink-500/30"
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(1);

  const currentStep = steps.find(s => s.id === activeStep);

  return (
    <section id="process" className="py-24 bg-background relative overflow-hidden">
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-dot-glow pointer-events-none opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
            How We Build
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Interactive Implementation Journey
          </h2>
          <p className="text-base text-zinc-450 leading-relaxed">
            Click through our structured, enterprise-grade engineering timeline to explore how we scale your company's automation.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Interactive Timeline Navigation */}
          <div className="lg:col-span-5 flex flex-col gap-4 relative">
            
            {/* Visual connecting line */}
            <div className="absolute left-[26px] top-6 bottom-6 w-[2px] bg-zinc-900 -z-10 hidden md:block"></div>
            
            {steps.map((step) => {
              const isActive = step.id === activeStep;
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex items-center gap-5 text-left p-4 rounded-xl border transition-all duration-300 relative group ${
                    isActive
                      ? 'bg-zinc-950 border-zinc-800 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
                      : 'bg-transparent border-transparent hover:bg-zinc-950/40 hover:border-zinc-900'
                  }`}
                >
                  {/* Step active bar indicator */}
                  {isActive && (
                    <motion.div 
                      layoutId="activeBar" 
                      className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-brand-indigo rounded-r"
                    />
                  )}

                  {/* Icon Indicator */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? step.accent
                      : 'text-zinc-500 bg-zinc-950 border-zinc-900 group-hover:text-zinc-400'
                  }`}>
                    {step.icon}
                  </div>

                  {/* Text */}
                  <div>
                    <span className="text-[10px] font-mono text-zinc-550 uppercase tracking-wider block mb-0.5">
                      Stage {step.id}
                    </span>
                    <h3 className={`text-base font-semibold transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-350'
                    }`}>
                      {step.title}
                    </h3>
                  </div>

                  {/* Duration Badge */}
                  <div className="ml-auto text-xs text-zinc-550 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {step.duration}
                  </div>

                </button>
              );
            })}
          </div>

          {/* Right: Detailed Card Content */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glassmorphism-premium rounded-2xl p-8 sm:p-10 border-zinc-800/80 flex flex-col justify-between min-h-[420px]"
              >
                <div>
                  
                  {/* Step Badge */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-xs font-semibold text-brand-indigo uppercase tracking-wider bg-brand-indigo/10 border border-brand-indigo/20 px-3 py-1 rounded-full">
                      Stage 0{currentStep.id} Details
                    </span>
                    <span className="text-sm font-mono text-zinc-500">
                      Duration: {currentStep.duration}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {currentStep.title}
                  </h3>
                  <p className="text-zinc-400 font-medium text-sm sm:text-base mb-6">
                    {currentStep.subtitle}
                  </p>

                  <hr className="border-zinc-900 mb-6" />

                  {/* Full Description */}
                  <p className="text-sm text-zinc-450 leading-relaxed mb-8">
                    {currentStep.description}
                  </p>

                </div>

                {/* Deliverables */}
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">
                    Key Deliverables:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentStep.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-350">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
