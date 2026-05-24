/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Mail, CheckCircle2, Bookmark, Flame } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Landscape from './components/Landscape';
import FaqSection from './components/FaqSection';
import ConsultationForm from './components/ConsultationForm';
import GeoScanner from './components/GeoScanner';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [subscribed, setSubscribed] = useState<boolean>(false);
  const [showSubAlert, setShowSubAlert] = useState<boolean>(false);

  const handleSubscribeToggle = () => {
    const nextSub = !subscribed;
    setSubscribed(nextSub);
    if (nextSub) {
      setShowSubAlert(true);
      setTimeout(() => {
        setShowSubAlert(false);
      }, 4000);
    }
  };

  const handleStartJourney = () => {
    setActiveTab('scanner');
    // Scroll window smoothly to container top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#E5E5E5] font-sans antialiased selection:bg-white/25 selection:text-white">
      
      {/* Slide-down subscription toast notification */}
      {showSubAlert && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#121212]/95 text-white rounded-none py-4 px-6 border border-white/20 shadow-2xl flex items-center gap-3 animate-slideDown max-w-sm sm:max-w-md w-11/12 backdrop-blur-md">
          <Bookmark className="w-4 h-4 text-white/80 shrink-0" />
          <div className="text-left">
            <span className="block text-[10px] uppercase font-mono tracking-widest font-bold">Weekly Dispatch Linked</span>
            <span className="text-[11px] text-white/60 leading-normal block mt-0.5">Welcome to the inner circle of language graph optimization.</span>
          </div>
        </div>
      )}

      {/* Main Header navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        showScanner={handleStartJourney}
        onSubscribe={handleSubscribeToggle}
        subscribed={subscribed}
      />

      {/* Tab/View router container */}
      <main className="transition-all duration-300">
        
        {/* VIEW 1: AGENCY LANDING HOME */}
        {activeTab === 'home' && (
          <div className="animate-fadeIn">
            <Hero onStartJourney={handleStartJourney} />
            <Features onStartJourney={handleStartJourney} />
            <Landscape />
            <FaqSection />
            <ConsultationForm />
          </div>
        )}

        {/* VIEW 2: COLLABORATIVE ADVANCED FRAMEWORK */}
        {activeTab === 'collaborate' && (
          <div className="animate-fadeIn py-20">
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-none">
                <Flame className="w-3.5 h-3.5 text-white/70" />
                <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-white/50">
                  01 / System Setup
                </span>
              </div>
              <h1 className="font-serif font-light text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
                Partner-Driven <br /><span className="italic font-normal">Intelligence Integrations</span>
              </h1>
              <p className="font-sans text-white/60 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
                We embed custom schemas, scraper adapters, and neural entity weight coordinates directly into your digital asset library.
              </p>
            </div>
            
            <Features onStartJourney={handleStartJourney} />

            <div className="max-w-md mx-auto pt-16 text-center">
              <button
                onClick={() => setActiveTab('consult')}
                className="inline-flex items-center gap-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest py-4 px-8 rounded-none cursor-pointer hover:bg-white/90 transition-all shadow-md"
              >
                Schedule Framework Roadmap Meeting
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* VIEW 3: FAQs & PHILOSOPHY */}
        {activeTab === 'faq' && (
          <div className="animate-fadeIn py-20">
            <div className="max-w-4xl mx-auto px-4 text-center space-y-4 mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-none">
                <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-white/50">
                  02 / Philosophy
                </span>
              </div>
              <h1 className="font-serif font-light text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
                Our Research & <br /><span className="italic font-normal">Methodological Position</span>
              </h1>
              <p className="font-sans text-white/60 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
                Models operate on complex semantic probability profiles. Read our breakdown on how to prevent co-citation dilution scenarios.
              </p>
            </div>

            <FaqSection />
          </div>
        )}

        {/* VIEW 4: STRATEGIST CONSULTATION FORM */}
        {activeTab === 'consult' && (
          <div className="animate-fadeIn py-8">
            <ConsultationForm />
          </div>
        )}

        {/* VIEW 5: DYNAMIC GEO SCAN SERVICE */}
        {activeTab === 'scanner' && (
          <div className="animate-fadeIn">
            <GeoScanner />
          </div>
        )}

      </main>

      {/* Global Agency Footer */}
      <footer className="bg-[#0C0C0C] border-t border-white/10 pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-xs font-sans text-white/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-5 text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-none bg-white/5 border border-white/15 flex items-center justify-center text-white/80">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-serif text-lg text-white font-medium tracking-tight">
                Illummedia
              </span>
            </div>
            <p className="text-white/60 max-w-sm leading-relaxed">
              Transitioning digital entities from simple directories into the era of machine learning co-citation standing.
            </p>
          </div>

          {/* Legal link list column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h5 className="font-sans text-[9px] uppercase tracking-[0.2em] text-white font-bold">
              LEGAL DIRECTORY
            </h5>
            <ul className="space-y-3">
              <li>
                <a onClick={() => alert('Simulated Document: Privacy Policy matches generative indexing requirements.')} className="hover:text-white transition-colors cursor-pointer block text-xs">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a onClick={() => alert('Simulated Document: Terms of Service.')} className="hover:text-white transition-colors cursor-pointer block text-xs">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Ethics link list column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h5 className="font-sans text-[9px] uppercase tracking-[0.2em] text-white font-bold">
              ETHICAL FRAMEWORKS
            </h5>
            <ul className="space-y-3">
              <li>
                <a onClick={() => alert('Simulated Document: Neural Model ethics guidelines.')} className="hover:text-white transition-colors cursor-pointer block text-xs">
                  AI Ethics
                </a>
              </li>
              <li>
                <a onClick={() => alert('Simulated Document: Web crawler agent opt-outs.')} className="hover:text-white transition-colors cursor-pointer block text-xs">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Base Copyright row */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-left">
          <span>
            © 2026 illummedia. All rights reserved.
          </span>
          <div className="flex gap-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-white/35">
              SEMANTIC CREDENTIAL VERIFIED
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
