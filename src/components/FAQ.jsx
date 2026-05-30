import React, { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "What exactly is an AI Agent and how does it integrate into our systems?",
    answer: "An AI Agent is an autonomous software program powered by LLMs (Large Language Models) that can reason, plan, use tools, and communicate. Unlike traditional chatbots, agents can read database entries, trigger emails, fetch web searches, update CRM statuses, and coordinate with other agents. We build secure Webhook connections that bridge these agents directly with your existing tech stack (HubSpot, Slack, databases, email client APIs, ERP systems, etc.)."
  },
  {
    question: "How do you ensure our proprietary corporate data remains secure?",
    answer: "Data protection is our highest priority. All API connections are encrypted via SSL/TLS. We build custom RAG (Retrieval-Augmented Generation) pipelines that search your knowledge base securely, ensuring none of your confidential files are ever sent to train public foundation models. For hyper-secure enterprises, we deploy open-source models (like Llama-3 or Mistral) on local, air-gapped server environments (AWS VPC, GCP, or private physical networks) so no data ever leaves your company borders."
  },
  {
    question: "How long does a typical custom AI implementation project take?",
    answer: "A standard AI Pilot or single Chatbot workflow takes between 3 to 4 weeks from audit to launch. More comprehensive systems, such as a multi-agent backend operating entire administrative processes, take between 6 to 12 weeks. Every project goes through a mandatory 1-week safety audit and guardrail check prior to release."
  },
  {
    question: "Do we own the intellectual property (IP) and custom code?",
    answer: "Yes, absolutely. Once the implementation scope is completed and retainers are fully cleared, complete intellectual property ownership is transferred to your organization. This includes all custom prompt templates, database vector indexing scripts, agent logic workflows, and application code bases."
  },
  {
    question: "How do models stay accurate over time? What is post-launch support like?",
    answer: "Foundation models are updated, and users can inputs new phrasing that tests model limits. Under our Scale and Enterprise tiers, we deploy observability dashboards (like LangSmith or Arize) that track agent traces and token usage. We perform continuous bi-weekly auditing to identify user queries that returned low confidence, and then update prompt weights, context windows, and vector indexes to maintain 99%+ accuracy targets."
  }
];

// Single Accordion Item Component
const AccordionItem = ({ faq, isOpen, toggleOpen }) => {
  return (
    <div className="border border-zinc-900 bg-zinc-950/80 rounded-2xl overflow-hidden transition-colors hover:border-zinc-800">
      <button
        onClick={toggleOpen}
        className="w-full flex items-center justify-between p-6 text-left transition-colors focus:outline-none"
      >
        <span className="text-sm sm:text-base font-semibold text-white pr-4">
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 p-1 rounded-lg bg-zinc-900 border border-zinc-850 text-zinc-400"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="p-6 pt-0 text-xs sm:text-sm text-zinc-450 border-t border-zinc-900/50 leading-relaxed">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(prev => prev === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-background relative overflow-hidden">
      
      {/* Glow overlays */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-brand-indigo" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Answers for Enterprise Leaders
          </h2>
        </div>

        {/* Accordions Stack */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              toggleOpen={() => toggleFAQ(index)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
