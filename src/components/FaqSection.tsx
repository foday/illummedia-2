/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Bot, Sparkles, MessageSquareCode } from 'lucide-react';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
  isExpandedByDefault?: boolean;
}

export default function FaqSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(2); // 2 is "How does LLM SEO differ from Traditional SEO?", which is expanded in the screenshot
  const [customQuestion, setCustomQuestion] = useState('');
  const [customAnswer, setCustomAnswer] = useState<string | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const faqs: FaqItem[] = [
    {
      id: 1,
      question: 'What is Generative Engine Optimization (GEO)?',
      answer: 'GEO is the practice of status structuring your digital assets so language models (LLMs) can reliably index, synthesize, and cite your publications. Traditional search returned indexes; conversational tools compile structured references.',
    },
    {
      id: 2,
      question: 'How does LLM SEO differ from Traditional SEO?',
      answer: 'Traditional SEO focuses on directory keyword density to win direct link listings. Conversational SEO targets factual accuracy, schema-graph node salience, and authoritative citations. It shifts priority from keyword volume to entity authority.',
    },
    {
      id: 3,
      question: 'Can you guarantee citation in synthesised responses?',
      answer: 'While AI synthesizers compile on probabilistic weights and cannot buy organic index status, you can tilt the criteria heavily in your favor. By establishing clean metadata entities, you maximize citation probability.',
    },
  ];

  const handleToggle = (id: number) => {
    setExpandedIndex(expandedIndex === id ? null : id);
  };

  const handleAskIllummedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;

    setIsAnswering(true);
    setCustomAnswer(null);

    // Simulate an agency AI consultant response
    setTimeout(() => {
      const answers: { [key: string]: string } = {
        default: `Illummedia GEO Consultant: "To optimize for queries like '${customQuestion}', we suggest asserting a JSON-LD schema block directly in your head header. This provides a direct, highly stable semantic mapping for GPTBot and Gemini-crawler to verify."`,
      };
      setCustomAnswer(answers.default);
      setIsAnswering(false);
    }, 1200);
  };

  return (
    <section className="bg-[#0C0C0C] py-24 px-4 sm:px-6 lg:px-8 border-b border-white/10 dot-pattern">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Topic Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-none">
            <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-white/50">
              03 / FAQ Edition
            </span>
          </div>
          <h2 className="font-serif font-light text-3xl sm:text-5xl text-white tracking-tight">
            Clarity in the <span className="italic font-normal">Synthesis</span>
          </h2>
          <p className="font-sans text-white/60 text-xs sm:text-sm max-w-lg mx-auto">
            Understanding the transition from link indexing to real-time generative citations.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = expandedIndex === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-none border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-white bg-white/[0.04]'
                    : 'border-white/10 bg-white/[0.01] hover:bg-white/[0.03]'
                }`}
              >
                <button
                  onClick={() => handleToggle(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                >
                  <span className="font-serif text-base sm:text-lg text-white font-medium tracking-tight">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-white/70 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/40 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs font-sans text-white/60 leading-relaxed border-t border-white/5">
                    <p className="mt-3">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra: Interactive AI sandbox mock directly under FAQ */}
        <div className="glass-card rounded-none p-8 space-y-5">
          <div className="flex items-center gap-3">
            <Bot className="w-4 h-4 text-white/80" />
            <h4 className="font-serif text-white text-base">
              Interactive GEO Consultation Lab
            </h4>
          </div>
          <p className="font-sans text-xs text-white/50 leading-relaxed max-w-xl">
            Have a specific question about how search agents index your publications? Submit your query to get instant suggestions.
          </p>

          <form onSubmit={handleAskIllummedia} className="flex gap-3">
            <input
              type="text"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="e.g., How can we index our localized branches?"
              className="px-4 py-3.5 text-xs font-sans rounded-none border border-white/10 flex-1 bg-black/40 text-white focus:outline-none focus:border-white transition-all placeholder:text-white/20"
            />
            <button
              type="submit"
              disabled={isAnswering}
              className="bg-white hover:bg-white/90 text-black text-xs font-bold uppercase tracking-widest px-6 py-3 px-6 rounded-none transition-all cursor-pointer disabled:opacity-50"
            >
              {isAnswering ? 'Mapping...' : 'QUERY'}
            </button>
          </form>

          {customAnswer && (
            <div className="bg-white/[0.02] border border-white/25 p-5 rounded-none text-xs font-sans text-white/80 leading-relaxed relative animate-fadeIn">
              <Sparkles className="w-3.5 h-3.5 text-white/60 absolute right-4 top-4" />
              {customAnswer}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
