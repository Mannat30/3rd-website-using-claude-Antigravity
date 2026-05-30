import React, { useState } from 'react';
import { Mail, Compass, Sparkles, Send, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$5,000 - $10,000',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.company.trim()) tempErrors.company = "Company is required";
    
    // Email regex check
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.message.trim()) {
      tempErrors.message = "Message detailing automation requirements is required";
    } else if (formData.message.trim().length < 15) {
      tempErrors.message = "Please describe in a bit more detail (min 15 characters)";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear specific error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '$5,000 - $10,000',
        message: ''
      });
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      
      {/* Background gradients */}
      <div className="absolute bottom-[10%] left-[-10%] w-[550px] h-[550px] bg-brand-indigo/5 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-emerald/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct Info & Booking Intro */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-950 text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-6">
                <Sparkles className="w-3.5 h-3.5 text-brand-indigo" />
                Get in Touch
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-6">
                Let's Build Something <span className="text-gradient">Legendary</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 mb-10 leading-relaxed">
                Consult with our AI systems team. Fill out the application, and we'll evaluate your automation viability and send a technical proposal blueprint.
              </p>

              {/* Direct Info list */}
              <div className="flex flex-col gap-6 mb-12">
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center text-brand-indigo">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-550 uppercase tracking-wider font-semibold">Direct Email</p>
                    <a href="mailto:architects@nexus.ai" className="text-sm text-white hover:text-brand-indigo transition-colors mt-0.5 block">
                      architects@nexus.ai
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center text-brand-indigo">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-550 uppercase tracking-wider font-semibold">Global Headquarters</p>
                    <p className="text-sm text-white mt-0.5">
                      San Francisco, California
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center text-brand-indigo">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-550 uppercase tracking-wider font-semibold">Typical Response Rate</p>
                    <p className="text-sm text-emerald-400 mt-0.5 font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Under 4 Hours
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column: Custom Interactive Form */}
          <div className="lg:col-span-7 w-full relative">
            
            <div className="glassmorphism-premium rounded-3xl p-8 sm:p-10 border-zinc-800/80 shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="flex flex-col gap-6 text-left"
                  >
                    {/* Form Fields: Grid row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Full Name</label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl bg-zinc-950 border text-sm text-white focus:outline-none transition-all duration-300 ${
                            errors.name 
                              ? 'border-red-500/50 focus:border-red-500' 
                              : 'border-zinc-900 focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo/35'
                          }`}
                          placeholder="e.g. John Doe"
                        />
                        {errors.name && <span className="text-[10px] text-red-400 mt-0.5">{errors.name}</span>}
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Corporate Email</label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl bg-zinc-950 border text-sm text-white focus:outline-none transition-all duration-300 ${
                            errors.email 
                              ? 'border-red-500/50 focus:border-red-500' 
                              : 'border-zinc-900 focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo/35'
                          }`}
                          placeholder="e.g. john@company.com"
                        />
                        {errors.email && <span className="text-[10px] text-red-400 mt-0.5">{errors.email}</span>}
                      </div>

                    </div>

                    {/* Grid row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Company input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="company" className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Company Name</label>
                        <input
                          id="company"
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl bg-zinc-950 border text-sm text-white focus:outline-none transition-all duration-300 ${
                            errors.company 
                              ? 'border-red-500/50 focus:border-red-500' 
                              : 'border-zinc-900 focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo/35'
                          }`}
                          placeholder="e.g. Acme Corp"
                        />
                        {errors.company && <span className="text-[10px] text-red-400 mt-0.5">{errors.company}</span>}
                      </div>

                      {/* Budget Selector */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="budget" className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">Project Budget</label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-900 text-sm text-white focus:outline-none focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo/35 transition-all duration-300"
                        >
                          <option value="$1,900 - $3,500/mo">AI Pilot ($1,900 - $3,500/mo)</option>
                          <option value="$3,900 - $7,500/mo">AI Scale ($3,900 - $7,500/mo)</option>
                          <option value="$10,000+/mo">Custom Enterprise ($10,000+/mo)</option>
                        </select>
                      </div>

                    </div>

                    {/* Message textarea */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">What processes do you need to automate?</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="4"
                        className={`w-full px-4 py-3 rounded-xl bg-zinc-950 border text-sm text-white focus:outline-none transition-all duration-300 resize-none ${
                          errors.message 
                            ? 'border-red-500/50 focus:border-red-500' 
                            : 'border-zinc-900 focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo/35'
                        }`}
                        placeholder="Detail your manual database entry, document parsing, scheduling, customer emails, or chatbot bottlenecks..."
                      />
                      {errors.message && <span className="text-[10px] text-red-400 mt-0.5">{errors.message}</span>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-white hover:bg-zinc-150 disabled:bg-zinc-800 text-black text-sm font-semibold transition-all duration-300 group shadow-lg"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                          Analyzing compliance viability...
                        </>
                      ) : (
                        <>
                          Submit Inquiry
                          <Send className="w-4 h-4 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  // Success State screen
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    {/* Glowing Checkmark */}
                    <div className="relative w-16 h-16 bg-emerald-500/10 rounded-full border border-emerald-550/20 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      <span className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping"></span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3">Application Received</h3>
                    <p className="text-sm text-zinc-400 max-w-sm mb-8 leading-relaxed">
                      Thank you! An AI Systems Architect will review your manual bottlenecks and draft your custom blueprint proposal packet within 4 hours.
                    </p>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-brand-indigo transition-colors"
                    >
                      Fill out another form
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
