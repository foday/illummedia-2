/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Eye, Network, Cpu, ArrowUpRight, CheckCircle, Database } from 'lucide-react';

export default function Landscape() {
  const [activeModelNode, setActiveModelNode] = useState<string>('gemini');

  const nodes = [
    { id: 'gemini', name: 'Gemini Engine', status: 'Grounded CITATION', score: '94%', ping: '12ms', color: 'border-white/30 bg-white/5 text-white' },
    { id: 'gpt4', name: 'GPT-4 Synthesis', status: 'Entity Matched', score: '88%', ping: '18ms', color: 'border-white/30 bg-white/5 text-white' },
    { id: 'claude3', name: 'Claude Crawler', status: 'RAG Chunk Checked', score: '91%', ping: '15ms', color: 'border-white/30 bg-white/5 text-white' },
  ];

  return (
    <section className="bg-[#0C0C0C] py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 text-[#E5E5E5] dot-pattern">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Premium Interactive Entity Graph Mockup */}
        <div className="lg:col-span-6 flex flex-col space-y-4">
          <div className="glass-card rounded-none p-6 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-white/[0.01] blur-2xl pointer-events-none" />
            
            {/* Header of Visual */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="font-sans text-[10px] uppercase tracking-widest text-white/50">
                  Entity Graph Registry
                </span>
              </div>
              <span className="font-sans text-[10px] text-white/80 px-2.5 py-0.5 rounded-none uppercase border border-white/20 text-xs tracking-wider">
                ACTIVE MONITOR
              </span>
            </div>

            {/* Central Node Illustration */}
            <div className="relative h-64 bg-black/60 rounded-none border border-white/5 flex flex-col justify-between p-4 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)] pointer-events-none" />

              <div className="flex items-center justify-between text-[10px] font-mono text-white/40">
                <span>Domain: Strategy Hub</span>
                <span>Entities: 14 mapped</span>
              </div>

              {/* Dynamic Interactive Node Connector */}
              <div className="flex justify-around items-center my-auto relative z-10">
                {/* Brand Source Node */}
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full border border-white/20 p-[2px] shadow-lg">
                    <div className="w-full h-full bg-white/5 rounded-full flex items-center justify-center">
                      <Database className="w-5 h-5 text-white/80" />
                    </div>
                  </div>
                  <span className="text-[9px] text-white/60 font-mono mt-2.5 uppercase tracking-wider">
                    Our Agency API
                  </span>
                </div>

                {/* Connection Line */}
                <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 via-white/50 to-white/10 relative mx-2">
                  <div className="absolute -top-1 w-2 h-2 rounded-full bg-white left-1/2 -translate-x-1/2 animate-bounce" />
                </div>

                {/* target selection */}
                <div className="text-center">
                  <div className="w-20 h-20 rounded-none bg-white/[0.02] border border-white/10 p-2 flex flex-col justify-center items-center">
                    <Network className="w-5 h-5 text-white/70 mb-1 animate-spin" style={{ animationDuration: '30s' }} />
                    <span className="text-[9px] font-mono text-white/90">GEO Synced</span>
                  </div>
                </div>
              </div>

              {/* Status footer inside card */}
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                {nodes.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => setActiveModelNode(node.id)}
                    className={`p-2 rounded-none border text-left cursor-pointer transition-all ${
                      activeModelNode === node.id
                        ? 'border-white bg-white/10 text-white'
                        : 'border-white/5 bg-transparent hover:bg-white/5 text-white/40'
                    }`}
                  >
                    <span className="block text-[10px] font-bold tracking-tight truncate">{node.name}</span>
                    <span className="text-[9px] font-mono block text-white/60 whitespace-nowrap">{node.score} citation</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Caption matching photo styling */}
            <div className="mt-4 flex items-center justify-between text-xs">
              <div className="font-sans text-[10px] uppercase tracking-widest text-white/40">
                02 / ARCHIVE
              </div>
              <span className="font-serif italic text-xs text-white/60">
                Pioneering the Post-Search Era
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Key Copy & Metric statistics */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-8 lg:pl-6 text-[#E5E5E5]">
          <div className="space-y-4">
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/40 block">02 / Transformation</span>
            <h2 className="font-serif font-light text-3xl sm:text-5xl text-white tracking-tight leading-[1.1]">
              The Search Layout <br />
              Has Evolved. <span className="italic font-normal">Have You?</span>
            </h2>
            
            <p className="font-sans text-white/60 text-sm leading-relaxed">
              Ten blue list blocks have faded. Today's demanding enterprise buyers request fully-synthesized, multi-turn answers. Generative Engine Optimization is the modern frontier, requiring high-contrast entity authority.
            </p>
            
            <p className="font-sans text-white/60 text-sm leading-relaxed">
              At Illummedia, we inspect the backend algorithms of large language crawlers to ensure your digital documents are properly structured, cited, and cited instantly.
            </p>
          </div>

          {/* 2 high-contrast stats side-by-side */}
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
            <div className="space-y-1">
              <span className="font-serif font-light text-5xl text-white block tracking-tight">
                3x
              </span>
              <span className="font-sans font-semibold text-[10px] uppercase tracking-wider text-white/50 block leading-tight">
                Increase in AI citations
              </span>
              <p className="text-[11px] text-white/40 leading-normal">
                Achieved through customized entity graph alignment.
              </p>
            </div>

            <div className="space-y-1">
              <span className="font-serif font-light text-5xl text-white block tracking-tight">
                85%
              </span>
              <span className="font-sans font-semibold text-[10px] uppercase tracking-wider text-white/50 block leading-tight">
                Entity Salience Improvement
              </span>
              <p className="text-[11px] text-white/40 leading-normal">
                Enables LLM scrapers to match brand with keywords in milliseconds.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
