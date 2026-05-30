import React from 'react';
import { Sparkles, MessageSquare } from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleFooterScroll = (e, id) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-background border-t border-zinc-950/70 pt-20 pb-12 relative overflow-hidden">
      
      {/* Visual background separation line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Footer Top Links Row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16 text-left">
          
          {/* Logo & Agency intro column */}
          <div className="col-span-2 flex flex-col items-start pr-0 md:pr-12">
            <a 
              href="#hero" 
              onClick={(e) => handleFooterScroll(e, '#hero')}
              className="flex items-center gap-2 text-white font-semibold text-lg tracking-tight mb-4 group"
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800">
                <Sparkles className="w-4 h-4 text-brand-indigo" />
              </div>
              <span className="font-semibold tracking-wide font-sans text-xl text-white">NEXUS<span className="text-brand-indigo font-bold">.</span>AI</span>
            </a>
            <p className="text-xs text-zinc-550 leading-relaxed mb-6">
              Engineering enterprise-grade AI automation architectures and autonomous agent swarms to scale global business operations.
            </p>
          </div>

          {/* Column 1: Solutions */}
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Solutions</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
              <li><a href="#services" onClick={(e) => handleFooterScroll(e, '#services')} className="hover:text-white transition-colors">Autonomous Agents</a></li>
              <li><a href="#services" onClick={(e) => handleFooterScroll(e, '#services')} className="hover:text-white transition-colors">AI Websites</a></li>
              <li><a href="#services" onClick={(e) => handleFooterScroll(e, '#services')} className="hover:text-white transition-colors">Workflow Piping</a></li>
              <li><a href="#services" onClick={(e) => handleFooterScroll(e, '#services')} className="hover:text-white transition-colors">Enterprise RAG</a></li>
            </ul>
          </div>

          {/* Column 2: Resources */}
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Resources</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
              <li><a href="#process" onClick={(e) => handleFooterScroll(e, '#process')} className="hover:text-white transition-colors">Audit Checklist</a></li>
              <li><a href="#faq" onClick={(e) => handleFooterScroll(e, '#faq')} className="hover:text-white transition-colors">FAQ Support</a></li>
              <li><span className="text-zinc-650 cursor-not-allowed">Observability (Soon)</span></li>
              <li><span className="text-zinc-650 cursor-not-allowed">LLM Security Guide</span></li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-4">Legal</h4>
            <ul className="flex flex-col gap-2.5 text-xs text-zinc-500">
              <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">SLA Uptime Rules</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Data Protection DPA</span></li>
            </ul>
          </div>

        </div>

        <hr className="border-zinc-950/80 mb-8" />

        {/* Footer Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-550">
          <p>© {currentYear} NEXUS AI. All rights reserved. Designed for elite operations.</p>
          
          {/* Socials */}
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-zinc-950 bg-zinc-950 text-zinc-500 hover:text-white hover:border-zinc-800 transition-all" aria-label="GitHub">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-zinc-950 bg-zinc-950 text-zinc-500 hover:text-white hover:border-zinc-800 transition-all" aria-label="Twitter">
              <TwitterIcon className="w-4 h-4" />
            </a>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-zinc-950 bg-zinc-950 text-zinc-500 hover:text-white hover:border-zinc-800 transition-all" aria-label="Discord">
              <MessageSquare className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full border border-zinc-950 bg-zinc-950 text-zinc-500 hover:text-white hover:border-zinc-800 transition-all" aria-label="LinkedIn">
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

