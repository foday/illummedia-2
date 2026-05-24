/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Share2, Server, HelpCircle, ArrowRight, Zap, Target, BookOpen, Bot } from 'lucide-react';

interface FeaturesProps {
  onStartJourney: () => void;
}

export default function Features({ onStartJourney }: FeaturesProps) {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  const cardsData = [
    {
      id: 1,
      icon: <Share2 className="w-5 h-5 text-white/90" />,
      title: 'LLM Citation Optimization',
      description: 'Structure your content to become the authoritative source referenced by ChatGPT, Claude, and Gemini.',
      deliverables: [
        'Knowledge Graph Alignment',
        'Entity Salience Scoring',
        'Direct Citation Mapping',
      ],
      expandedDetails: 'Our optimization framework directly shapes how LLMs synthesize responses. By raising your entity salience score, your brand transitions from a ignored background concept into an authoritative, direct hyperlinked source.',
    },
    {
      id: 2,
      icon: <Server className="w-5 h-5 text-white/90" />,
      title: 'RAG Readiness Audit',
      description: 'Ensure your digital assets are perfectly formatted for Retrieval-Augmented Generation systems.',
      deliverables: [
        'Semantic Structuring',
        'Vector Embedding Optimization',
        'Hierarchical Markdown Slicing',
      ],
      expandedDetails: 'Retrieval systems query content chunks based on mathematical similarity. Our RAG readiness protocol ensures your pages contain explicit, crawl-safe semantic banners, preventing indexing dilution.',
    },
    {
      id: 3,
      icon: <Bot className="w-5 h-5 text-white/90" />,
      title: 'Predictive Intent Mapping',
      description: 'Anticipate zero-click queries and structure answers that AI models prioritize in synthesized responses.',
      deliverables: [
        'Query Intent Modeling',
        'Conversational UI Prep',
        'Synthesizer Priority Indexing',
      ],
      expandedDetails: 'Zero-click queries resolve completely inside the AI chat screen. We reverse-engineer agent query mechanics, allowing you to feed conversational models the exact, high-density bullet templates they prefer.',
    },
  ];

  return (
    <section className="bg-[#0C0C0C] py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative dot-pattern">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        {/* Caption Intro */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/40 block">01 / Methodology</span>
          <h2 className="font-serif font-light text-3xl sm:text-5xl text-white tracking-tight">
            Collaborative <span className="italic font-normal">Intelligence</span>
          </h2>
          <p className="font-sans text-white/60 text-sm leading-relaxed max-w-xl mx-auto">
            We do not just hand you raw charts. We partner with your executive team to integrate AI-first SEO parameters into your core digital publications.
          </p>
        </div>

        {/* Feature Cards Grid (3 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cardsData.map((card) => {
            const isSelected = selectedCard === card.id;
            return (
              <div
                key={card.id}
                id={`feature-card-${card.id}`}
                onClick={() => setSelectedCard(isSelected ? null : card.id)}
                className={`glass-card rounded-none p-8 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                  isSelected ? 'border-white/45 bg-white/[0.06]' : ''
                }`}
              >
                {/* Visual chapter index mark */}
                <span className="absolute top-6 right-8 text-[11px] font-mono text-white/20 uppercase tracking-widest">
                  EP.0{card.id}
                </span>

                <div className="relative z-10 space-y-6">
                  {/* Icon Box */}
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    {card.icon}
                  </div>

                  <h3 className="font-serif text-lg text-white font-medium tracking-tight">
                    {card.title}
                  </h3>

                  <p className="font-sans text-white/60 text-xs leading-relaxed">
                    {card.description}
                  </p>

                  {/* Bullet deliverables list */}
                  <ul className="space-y-2.5 pt-2">
                    {card.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-white/80 text-[11px] font-semibold tracking-wider font-sans uppercase">
                        <div className="w-1 h-1 rounded-full bg-white/40" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Expanded explanations block */}
                  {isSelected && (
                    <div className="bg-white/[0.02] border-l border-white/40 p-4 rounded-none mt-4 text-xs text-white/70 leading-relaxed transition-all animate-fadeIn font-sans">
                      {card.expandedDetails}
                    </div>
                  )}
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">
                  <span>{isSelected ? 'Hide Chapters' : 'Explore Paradigm'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 text-white/40 transition-transform ${isSelected ? 'rotate-90 text-white' : 'group-hover:translate-x-1'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Scan Recommendation Footer CTA within section */}
        <div className="mt-16 bg-white/[0.01] rounded-none p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          
          <div className="flex gap-4 items-start text-left">
            <Zap className="w-5 h-5 text-white/80 shrink-0 mt-1" />
            <div>
              <h4 className="font-serif text-white text-lg">
                Identify Your Own Citation Strengths Today
              </h4>
              <p className="font-sans text-xs text-white/50 max-w-xl mt-1 leading-relaxed">
                Ready to find where language models see inconsistencies in your company’s semantic structures? Our diagnostic scanner maps site node tags instantly.
              </p>
            </div>
          </div>
          
          <button
            id="features-run-scanner"
            onClick={onStartJourney}
            className="w-full md:w-auto bg-white hover:bg-white/90 text-black font-sans text-xs font-bold uppercase tracking-[0.15em] py-4 px-6 rounded-none whitespace-nowrap transition-all shadow-xs cursor-pointer"
          >
            Launch GEO Lab Diagnostic &rarr;
          </button>
        </div>

      </div>
    </section>
  );
}
