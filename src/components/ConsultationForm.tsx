/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { ConsultaForm } from '../types';

export default function ConsultationForm() {
  const [formData, setFormData] = useState<ConsultaForm>({
    firstName: '',
    lastName: '',
    corporateEmail: '',
    primaryObjective: 'GEO Assessment',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.corporateEmail) {
      alert('First Name and Corporate Email are required.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      corporateEmail: '',
      primaryObjective: 'GEO Assessment',
    });
    setSubmitted(false);
  };

  return (
    <section id="consultation" className="bg-[#0C0C0C] py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 dot-pattern">
      <div className="max-w-7xl mx-auto bg-black/40 rounded-none p-8 sm:p-12 lg:p-16 text-white border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative reflection background */}
        <div className="absolute bottom-0 right-0 -mr-48 -mb-48 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
          
          {/* Left Column: Direct Agency Contact Info */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/50 block">
                04 / Alliance
              </span>
              <h2 className="font-serif font-light text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
                Illuminate Your <br /><span className="italic font-normal">Strategy</span>
              </h2>
              <p className="font-sans text-white/60 text-sm leading-relaxed max-w-md">
                Ready to calibrate your assets for language crawlers? Request a detailed consultation to audit your knowledge graphs.
              </p>
            </div>

            {/* Direct Channels list */}
            <div className="space-y-6 pt-6">
              <a 
                href="mailto:strategy@illummedia.ai" 
                className="flex items-center gap-4 group cursor-pointer w-fit"
              >
                <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail className="w-4 h-4 text-white/80" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono text-white/40 uppercase tracking-widest">EMAIL US</span>
                  <span className="text-sm font-sans font-medium text-white/90 group-hover:text-white transition-all">
                    strategy@illummedia.ai
                  </span>
                </div>
              </a>

              <a 
                href="tel:+18005553282" 
                className="flex items-center gap-4 group cursor-pointer w-fit"
              >
                <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Phone className="w-4 h-4 text-white/80" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono text-white/40 uppercase tracking-widest">CALL STRATEGIST</span>
                  <span className="text-sm font-sans font-medium text-white/90 group-hover:text-white transition-all">
                    +1 (800) 555-DATA
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white/80" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono text-white/40 uppercase tracking-widest">STUDIO HEADQUARTERS</span>
                  <span className="text-sm font-sans text-white/60">
                    100 Innovation Way, Suite 400, San Francisco, CA 94105
                  </span>
                </div>
              </div>
            </div>

            {/* Visual credential badge */}
            <div className="hidden lg:block text-white/40 text-[10px] font-mono pt-4 leading-relaxed max-w-sm">
              <span>99.8% semantic classification status certified under open neural cooccurance metrics.</span>
            </div>
          </div>

          {/* Right Column: Modern High-Contrast White box form container */}
          <div className="lg:col-span-6 bg-[#0c0c0c] rounded-none p-8 text-white border border-white/10 shadow-lg">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <h3 className="font-serif text-lg text-white border-b border-white/10 pb-4 flex items-center justify-between">
                  <span>Request Advisor Consultation</span>
                  <Sparkles className="w-4 h-4 text-white/70 animate-pulse" />
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold font-sans uppercase tracking-[0.2em] text-white/50">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Jane"
                      className="w-full bg-white/5 border-b border-white/20 focus:border-white px-3 py-2.5 text-xs font-sans outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold font-sans uppercase tracking-[0.2em] text-white/50">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Doe"
                      className="w-full bg-white/5 border-b border-white/20 focus:border-white px-3 py-2.5 text-xs font-sans outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold font-sans uppercase tracking-[0.2em] text-white/50">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.corporateEmail}
                    onChange={(e) => setFormData({ ...formData, corporateEmail: e.target.value })}
                    placeholder="jane@enterprise.com"
                    className="w-full bg-white/5 border-b border-white/20 focus:border-white px-3 py-2.5 text-xs font-sans outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold font-sans uppercase tracking-[0.2em] text-white/50">
                    Primary Objective
                  </label>
                  <select
                    value={formData.primaryObjective}
                    onChange={(e) => setFormData({ ...formData, primaryObjective: e.target.value })}
                    className="w-full bg-white/5 border-b border-white/20 focus:border-white px-3 py-3 text-xs font-sans outline-none cursor-pointer text-white"
                  >
                    <option value="GEO Assessment" className="bg-black text-white">GEO Assessment</option>
                    <option value="RAG Alignment Audit" className="bg-black text-white">RAG Alignment Audit</option>
                    <option value="Knowledge Graph Setup" className="bg-black text-white">Knowledge Graph Setup</option>
                    <option value="AI Threat Containment" className="bg-black text-white">AI Threat Containment</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-white hover:bg-white/90 cursor-pointer text-black font-sans text-xs font-bold py-4 px-4 rounded-none flex items-center justify-center gap-2 uppercase tracking-[0.2em] transition-all"
                  >
                    {isSubmitting ? (
                      <span>Analyzing credentials...</span>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Request Consultation
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4 animate-scaleUp">
                <div className="w-16 h-16 rounded-none bg-white/5 border border-white/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-xl text-white">
                  Consulation Logged
                </h3>
                <p className="font-sans text-xs text-white/60 leading-relaxed max-w-sm mx-auto">
                  Thank you, <span className="font-semibold text-white">{formData.firstName}</span>. Our Enterprise Strategy Team has logged your interest in <span className="font-semibold text-white">{formData.primaryObjective}</span>.
                </p>
                <div className="bg-white/5 border border-white/10 p-5 rounded-none text-xs font-mono leading-relaxed text-left text-white/50">
                  <span className="font-bold text-white block mb-1">AUTOMATED ACTIONS SCHEDULED:</span>
                  - Diagnostic scrape of <span className="underline italic text-white/85">{formData.corporateEmail.split('@')[1]}</span> domain. <br />
                  - Generation of LLM-cooccurance proximity benchmarks.
                </div>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="text-xs font-sans font-bold uppercase tracking-wider underline text-white/40 hover:text-white cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
