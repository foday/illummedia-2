/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Play, TrendingUp, Sparkles, AlertCircle, X, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onStartJourney: () => void;
}

export default function Hero({ onStartJourney }: HeroProps) {
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0C0C0C] py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 border-b border-white/10 dot-pattern">
      {/* Absolute Decorative elements representing Editorial aesthetic */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[550px] h-[300px] bg-white/[0.02] -rotate-12 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Brand Statement & Primary CTA */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-8 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-white/5 border border-white/10 shadow-xs">
            <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-white/50">
              Enlightened SEO Data Edition
            </span>
          </div>

          <div className="relative">
            {/* Giant Faint Backdrop */}
            <div className="font-serif font-black text-white/[0.03] select-none pointer-events-none absolute -left-10 -top-16 text-[120px] sm:text-[180px] leading-none">
              GEO
            </div>
            
            <h1 className="font-serif text-5xl sm:text-7xl font-light leading-[0.95] text-white tracking-tight relative z-10">
              Understand AI. <br />
              <span className="italic font-normal text-white/75">Dominate Discovery.</span>
            </h1>
          </div>

          <p className="font-sans text-white/60 text-base leading-relaxed max-w-xl">
            The discovery landscape is shifting from traditional keyword searches to Generative Engine Optimization (GEO). We provide elegant data mapping to ensure your brand is cited and recognized by top language models.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              id="hero-start-journey"
              onClick={onStartJourney}
              className="bg-white hover:bg-white/90 text-black font-sans text-xs font-bold uppercase tracking-[0.2em] px-8 py-4.5 rounded-none transition-all shadow-md cursor-pointer"
            >
              Start Diagnostic Audit
            </button>

            <button
              id="hero-watch-demo"
              onClick={() => setShowDemoModal(true)}
              className="flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-sans text-xs font-bold uppercase tracking-[0.2em] px-7 py-4 rounded-none transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 text-white/80" />
              Watch Demo Edition
            </button>
          </div>
        </div>

        {/* Right Side: High-contrast Live Dashboard Previews */}
        <div className="lg:col-span-5 relative">
          <div className="space-y-6 lg:pl-4">
            
            {/* Component: LLM Visibility Score Card */}
            <div className="glass-card rounded-none p-8 transform hover:-translate-y-1 transition-transform duration-300 relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="font-sans text-[9px] uppercase tracking-[0.25em] text-white/50">
                  LLM Visibility Score
                </span>
                <TrendingUp className="w-4 h-4 text-white/80" />
              </div>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-serif font-light text-6xl text-white">
                  92%
                </span>
                <span className="text-white/40 text-[10px] font-sans font-bold tracking-wider">
                  +12.4% QTR OVER QTR
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-white/10 h-[2px] rounded-none overflow-hidden mb-4">
                <div className="bg-white h-full w-[92%] transition-all duration-1000" />
              </div>

              <span className="font-sans text-xs text-white/40 block leading-relaxed">
                Highly recognized entity mapping across 42 key industrial LLM categories.
              </span>
            </div>

            {/* Component: Alert Card */}
            <div className="glass-card border-l-2 border-l-white rounded-none p-6 relative z-0 left-4 lg:left-8 -mt-2 transform hover:translate-x-1 duration-200">
              <div className="flex gap-4">
                <AlertCircle className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold text-white mb-1.5">
                    Brand Recognition Alert
                  </h4>
                  <p className="font-sans text-xs text-white/50 leading-relaxed">
                    Entity recognized across top indices. Competitor cited in recent test dataset for <span className="underline decoration-white/35 font-medium text-white/80">"enterprise marketing automation"</span>. Immediate graph deployment suggested.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Watch Demo Modal (Popup Overlay) */}
      {showDemoModal && (
        <div id="demo-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="bg-[#0C0C0C] w-full max-w-2xl rounded-none border border-white/10 overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <span className="font-serif text-lg italic text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white/70" />
                GEO & Citation Architecture
              </span>
              <button 
                id="close-demo-modal"
                onClick={() => setShowDemoModal(false)}
                className="text-white/40 hover:text-white rounded-full p-1.5 hover:bg-white/5 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Interactive Simulated Video Player content */}
            <div className="p-6">
              <div className="bg-white/5 border border-white/10 aspect-video rounded-none relative flex flex-col items-center justify-center p-6 text-center text-white/90 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent)] pointer-events-none" />
                
                {/* Simulated playback visual */}
                <div className="w-16 h-16 rounded-full border border-white/20 hover:border-white hover:bg-white/5 flex items-center justify-center mb-4 transition-all cursor-pointer shadow-md">
                  <Play className="w-5 h-5 text-white fill-current ml-0.5" />
                </div>
                
                <h3 className="font-serif text-xl text-white mb-2">
                  What is Generative Engine Optimization?
                </h3>
                <p className="font-sans text-xs text-white/45 max-w-md leading-relaxed mb-6">
                  Traditional indexing relies on directory databases. AI models synthesise responses dynamically, looking for authoritativeness scoring.
                </p>

                {/* Subtitle track simulation */}
                <div className="bg-black/90 px-4 py-3 rounded-none border border-white/10 text-[10px] font-mono max-w-sm">
                  <span className="text-white/70 font-bold">[Voiceover]:</span> "...if you lack crawl-ready structured JSON-LD entities, LLMs will omit your brand..."
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="p-4 bg-white/[0.02] border border-white/5">
                  <span className="block font-serif text-xs italic text-white/75 mb-1 text-[11px]">Chapter 01</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-mono">Entity Mapping</span>
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5">
                  <span className="block font-serif text-xs italic text-white/75 mb-1 text-[11px]">Chapter 02</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-mono">JSON Schemas</span>
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5">
                  <span className="block font-serif text-xs italic text-white/75 mb-1 text-[11px]">Chapter 03</span>
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-mono">Co-Citations</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-white/[0.01] border-t border-white/10 flex justify-end gap-3">
              <button 
                onClick={() => {
                  setShowDemoModal(false);
                  onStartJourney();
                }}
                className="bg-white text-black font-sans text-xs uppercase tracking-wider font-bold py-2.5 px-5 hover:bg-white/90 transition-colors cursor-pointer"
              >
                Scan Your Site Now &rarr;
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
