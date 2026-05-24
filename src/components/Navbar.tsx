/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Eye, Shield, Globe, Terminal, LogIn, Bell } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showScanner: () => void;
  onSubscribe: () => void;
  subscribed: boolean;
}

export default function Navbar({ activeTab, setActiveTab, showScanner, onSubscribe, subscribed }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#0C0C0C]/90 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <button 
          id="nav-logo"
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center shadow-xs group-hover:scale-105 transition-all">
            <Eye className="w-4.5 h-4.5 text-white/80" />
          </div>
          <span className="font-serif italic text-2xl tracking-tighter text-white">
            Illummedia
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-10">
          <button
            id="nav-home"
            onClick={() => setActiveTab('home')}
            className={`font-sans text-[10px] uppercase tracking-[0.34em] font-semibold transition-all relative py-2.5 cursor-pointer ${
              activeTab === 'home' 
                ? 'text-white' 
                : 'text-white/40 hover:text-white'
            }`}
          >
            Understand AI
            {activeTab === 'home' && (
              <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white rounded-full" />
            )}
          </button>
          <button
            id="nav-collaborate"
            onClick={() => setActiveTab('collaborate')}
            className={`font-sans text-[10px] uppercase tracking-[0.34em] font-semibold transition-all relative py-2.5 cursor-pointer ${
              activeTab === 'collaborate' 
                ? 'text-white' 
                : 'text-white/40 hover:text-white'
            }`}
          >
            Collaborate
            {activeTab === 'collaborate' && (
              <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/80 rounded-full" />
            )}
          </button>
          <button
            id="nav-faq"
            onClick={() => setActiveTab('faq')}
            className={`font-sans text-[10px] uppercase tracking-[0.34em] font-semibold transition-all relative py-2.5 cursor-pointer ${
              activeTab === 'faq' 
                ? 'text-white' 
                : 'text-white/40 hover:text-white'
            }`}
          >
            About & FAQ
            {activeTab === 'faq' && (
              <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/80 rounded-full" />
            )}
          </button>
          <button
            id="nav-consult"
            onClick={() => setActiveTab('consult')}
            className={`font-sans text-[10px] uppercase tracking-[0.34em] font-semibold transition-all relative py-2.5 cursor-pointer ${
              activeTab === 'consult' 
                ? 'text-white' 
                : 'text-white/40 hover:text-white'
            }`}
          >
            Contact
            {activeTab === 'consult' && (
              <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/80 rounded-full" />
            )}
          </button>
        </nav>

        {/* Extra buttons */}
        <div className="flex items-center gap-4">
          {/* GEO Scan Trigger CTA */}
          <button
            id="nav-geo-scan-btn"
            onClick={showScanner}
            className={`font-sans font-bold text-[10px] tracking-[0.15em] uppercase px-4 py-2.5 rounded-none border transition-all cursor-pointer ${
              activeTab === 'scanner'
                ? 'bg-white text-black border-white'
                : 'bg-transparent text-white border-white/20 hover:bg-white/5 hover:border-white'
            } shadow-xs`}
          >
            GEO scan
          </button>

          {/* Log in label */}
          <button 
            id="nav-login-btn"
            onClick={() => alert("Simulated Partner Portal Login. GEO Audit Lab does not require an account.")}
            className="hidden sm:flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.2em] font-semibold text-white/50 hover:text-white py-2 px-3 rounded-none transition-all cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            Log in
          </button>

          {/* Subscribe Switch */}
          <div className="flex items-center gap-2">
            <span className="hidden lg:inline text-[10px] uppercase tracking-[0.2em] font-semibold font-sans text-white/40">
              Subscribe
            </span>
            <button
              id="nav-subscribe-switch"
              onClick={onSubscribe}
              className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-all outline-none cursor-pointer ${
                subscribed ? 'bg-white/40' : 'bg-white/10'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-all duration-300 ${
                  subscribed ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
