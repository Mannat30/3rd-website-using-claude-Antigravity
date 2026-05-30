import React, { useState } from 'react';
import { MessageSquare, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    quote: "Nexus AI completely transformed our customer operations. We replaced our manual scheduling system with their autonomous agents and cut down dispatch cycle times from 4 hours to under 60 seconds. Absolutely world-class engineering.",
    author: "Marcus Thorne",
    role: "Chief Technology Officer",
    company: "Aether Dynamics",
    initials: "MT",
    glow: "from-brand-indigo/10 to-brand-purple/10"
  },
  {
    id: 2,
    quote: "Integrating their cognitive workflows was like injecting superpowers into our backend. Our teams saved over 140 hours a month on CRM logs and document entries. Our data entry human error rate literally dropped to zero percent.",
    author: "Elena Rostova",
    role: "VP of Operations",
    company: "Apex Retail Group",
    initials: "ER",
    glow: "from-brand-blue/10 to-brand-emerald/10"
  },
  {
    id: 3,
    quote: "The private LLM engine they designed for our air-gapped system lets our analysts safely query millions of logistics invoices. The efficiency gains and data protection compliance are exactly what our enterprise demanded.",
    author: "Christian Vance",
    role: "Founder & Architect",
    company: "Chrono Global",
    initials: "CV",
    glow: "from-brand-purple/10 to-pink-500/10"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Framer Motion slide variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const current = testimonials[activeIndex];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-dot-glow opacity-30 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-brand-purple" />
            Client Reviews
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            Trusted by Builders & Operators
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          
          <div className="overflow-hidden min-h-[380px] sm:min-h-[300px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="w-full text-center"
              >
                {/* Quotes Icon Background Glow */}
                <div className={`mx-auto w-24 h-24 rounded-full bg-gradient-to-tr ${current.glow} blur-2xl absolute left-1/2 -translate-x-1/2 top-4 -z-10`} />

                {/* Rating stars */}
                <div className="flex items-center justify-center gap-1 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-purple text-brand-purple" />
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote className="text-lg sm:text-xl font-medium text-white leading-relaxed mb-8 max-w-2xl mx-auto italic">
                  "{current.quote}"
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center justify-center gap-3">
                  {/* Glowing Initials Avatar */}
                  <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-850 flex items-center justify-center font-bold text-xs text-white shadow-md relative">
                    <span className="absolute inset-0 rounded-full border border-brand-purple/20 animate-ping"></span>
                    {current.initials}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">{current.author}</p>
                    <p className="text-[11px] text-zinc-550">
                      {current.role} at <span className="text-brand-purple font-medium">{current.company}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons (Floating left/right) */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-2.5 rounded-full border border-zinc-850 bg-zinc-950 text-zinc-400 hover:text-white hover:border-zinc-750 transition-all shadow-lg"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            
            {/* Sliding Dots Indicators */}
            <div className="flex gap-1.5">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? 'bg-brand-purple w-4' : 'bg-zinc-800'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-2.5 rounded-full border border-zinc-850 bg-zinc-950 text-zinc-400 hover:text-white hover:border-zinc-750 transition-all shadow-lg"
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
