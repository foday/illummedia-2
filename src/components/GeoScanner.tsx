/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  Globe, 
  Cpu, 
  Sparkles, 
  Play, 
  Terminal, 
  ArrowRight, 
  RotateCcw, 
  FileText, 
  AlertCircle, 
  Check, 
  TrendingUp, 
  Compass, 
  Server,
  HelpCircle,
  Code2
} from 'lucide-react';
import { GeoScanRequest, GeoScanResult } from '../types';

export default function GeoScanner() {
  const [inputs, setInputs] = useState<GeoScanRequest>({
    websiteUrl: '',
    companyName: '',
    companyDescription: '',
    targetKeywords: '',
  });

  const [loading, setLoading] = useState(false);
  const [scanResult, setScanResult] = useState<GeoScanResult | null>(null);
  const [isSimulatedReport, setIsSimulatedReport] = useState(false);
  const [apiErrorMsg, setApiErrorMsg] = useState<string | null>(null);
  
  // Scraper console simulator logs
  const [logs, setLogs] = useState<string[]>([]);
  const [currentLogIdx, setCurrentLogIdx] = useState(0);

  // Active sub-tab inside audit results
  const [activeReportTab, setActiveReportTab] = useState<'optimizations' | 'rag' | 'intent'>('optimizations');
  const [activePlaygroundQueryIdx, setActivePlaygroundQueryIdx] = useState<number>(0);

  const simulationLogs = [
    'Initializing Illummedia crawl sequence...',
    'Injecting sandboxed entity scraper protocols...',
    'Mapping raw HTML DOM tree topology...',
    'Inspecting corporate identity schema blocks (JSON-LD)...',
    'Analyzing semantic headings consistency (h1/h2 tags)...',
    'Querying LLM semantic proximity metrics...',
    'Testing entity salience in vector embedding clusters...',
    'Running predictive query intent simulation matrix...',
    'Synthesizing ultimate GEO audit benchmarks...',
  ];

  useEffect(() => {
    let logInterval: NodeJS.Timeout;
    if (loading) {
      setLogs([simulationLogs[0]]);
      setCurrentLogIdx(0);
      
      logInterval = setInterval(() => {
        setCurrentLogIdx((prev) => {
          const next = prev + 1;
          if (next < simulationLogs.length) {
            setLogs((prevLogs) => [...prevLogs, simulationLogs[next]]);
            return next;
          } else {
            clearInterval(logInterval);
            return prev;
          }
        });
      }, 350);
    }
    return () => clearInterval(logInterval);
  }, [loading]);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputs.websiteUrl || !inputs.companyName) {
      alert('Website URL and Company Name are required.');
      return;
    }

    setLoading(true);
    setScanResult(null);
    setApiErrorMsg(null);
    setIsSimulatedReport(false);

    try {
      const response = await fetch('/api/geo-scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inputs),
      });

      const data = await response.json();
      if (data && data.result) {
        // Wait a slight buffer so the cool crawl logs can finish animating
        setTimeout(() => {
          setScanResult(data.result);
          setIsSimulatedReport(data.isSimulated);
          if (data.apiError) {
            setApiErrorMsg(data.apiError);
          }
          setLoading(false);
        }, 1500);
      } else {
        throw new Error(data.error || 'Diagnostic crawl failed');
      }
    } catch (err: any) {
      console.error(err);
      setLoading(false);
      alert('Crawl audit error: ' + err.message);
    }
  };

  const loadDemoSettings = () => {
    setInputs({
      websiteUrl: 'https://vanguardlogistics.io',
      companyName: 'Vanguard Logistics',
      companyDescription: 'We provide next-generation autonomous fleet logistics and freight clearing for global shipping lines using robotic sorting.',
      targetKeywords: 'automated shipping, marine routing, cloud logistics',
    });
  };

  const handleReset = () => {
    setScanResult(null);
    setIsSimulatedReport(false);
    setApiErrorMsg(null);
    setLogs([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
      
      {/* Intro Header */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-none">
          <span className="font-sans text-[9px] uppercase tracking-[0.4em] text-white/50">
            05 / Diagnostic System
          </span>
        </div>
        <h2 className="font-serif font-light text-3xl sm:text-5xl text-white tracking-tight">
          Establish Your <span className="italic font-normal">AI Citation Standing</span>
        </h2>
        <p className="font-sans text-white/60 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Sift raw metadata indicators. Pinpoint precisely where neural systems citation logic registers your brand, and trigger strategic modifications.
        </p>
      </div>

      {!scanResult && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Scanner Input Settings */}
          <div className="lg:col-span-8 glass-card rounded-none p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="font-serif text-lg text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-white/70" />
                Audit Configuration
              </h3>
              <button
                type="button"
                onClick={loadDemoSettings}
                className="text-[10px] font-sans font-bold text-white uppercase tracking-wider border border-white/20 rounded-none px-3 py-1.5 bg-white/5 hover:bg-white/10 cursor-pointer transition-colors"
              >
                Load Demo Default
              </button>
            </div>

            <form onSubmit={handleScan} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">
                    Website URL
                  </label>
                  <div className="flex rounded-none border border-white/15 overflow-hidden bg-white/5 focus-within:border-white">
                    <span className="bg-white/5 text-white/40 text-xs px-3 py-2.5 border-r border-white/10 flex items-center">
                      https://
                    </span>
                    <input
                      type="text"
                      required
                      value={inputs.websiteUrl.replace(/^(https?:\/\/)?(www\.)?/, '')}
                      onChange={(e) => setInputs({ ...inputs, websiteUrl: e.target.value })}
                      placeholder="vanguardlogistics.io"
                      className="px-3 py-2.5 text-xs font-sans w-full outline-none text-white bg-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">
                    Company / Brand Name
                  </label>
                  <input
                    type="text"
                    required
                    value={inputs.companyName}
                    onChange={(e) => setInputs({ ...inputs, companyName: e.target.value })}
                    placeholder="Vanguard Logistics"
                    className="w-full bg-white/5 border border-white/15 rounded-none focus:border-white px-3 py-2.5 text-xs font-sans outline-none text-white transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">
                  Business & Product Description
                </label>
                <textarea
                  rows={3}
                  value={inputs.companyDescription}
                  onChange={(e) => setInputs({ ...inputs, companyDescription: e.target.value })}
                  placeholder="Explain briefly what services or high ticket goods your business offers..."
                  className="w-full bg-white/5 border border-white/15 rounded-none focus:border-white px-3 py-2.5 text-xs font-sans outline-none text-white min-h-[80px]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">
                  Target Search Keywords / Industrial Themes
                </label>
                <input
                  type="text"
                  value={inputs.targetKeywords}
                  onChange={(e) => setInputs({ ...inputs, targetKeywords: e.target.value })}
                  placeholder="e.g., cloud robotics, freight forwarding, shipping software"
                  className="w-full bg-white/5 border border-white/15 rounded-none focus:border-white px-3 py-2.5 text-xs font-sans outline-none text-white"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-white hover:bg-white/90 cursor-pointer text-black font-sans text-xs font-bold py-4 px-6 rounded-none uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <Play className="w-3 h-3 text-black fill-current" />
                  Initiate AI Search Audit Scrape &rarr;
                </button>
              </div>
            </form>
          </div>

          {/* Right Block: GEO Methodologies Guide (Sidebar) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card rounded-none p-6 space-y-4">
              <h4 className="font-serif text-sm text-white flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-white/80" />
                Diagnostic Calculus
              </h4>
              <p className="font-sans text-xs text-white/60 leading-relaxed">
                Generative AI models synthesize answers from public scrapers and authoritative entity index files. Our lab conducts three diagnostic passes:
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-bold text-white/80 shrink-0 mt-0.5">
                    1
                  </div>
                  <p className="font-sans text-xs text-white/50 leading-relaxed">
                    <span className="font-bold text-white/80">Entity Integrity</span>: Scans head tag configurations to see if scrapers can derive clean attributes.
                  </p>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-bold text-white/80 shrink-0 mt-0.5">
                    2
                  </div>
                  <p className="font-sans text-xs text-white/50 leading-relaxed">
                    <span className="font-bold text-white/80">Proximity Vectoring</span>: Models thematic salience inside simulated transformer attention graphs.
                  </p>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-bold text-white/80 shrink-0 mt-0.5">
                    3
                  </div>
                  <p className="font-sans text-xs text-white/50 leading-relaxed">
                    <span className="font-bold text-white/80">Crossover Indexing</span>: Assesses competitor listing mentions to map capture deficits.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Loading Scanning State Panel */}
      {loading && (
        <div className="max-w-2xl mx-auto bg-black/60 rounded-none p-8 text-white border border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white">
                <Terminal className="w-4 h-4 text-white/60 animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif text-sm text-white">Active Scraper Console</h4>
                <span className="text-[10px] font-mono text-white/40 block">CRAWLING WEB NODE</span>
              </div>
            </div>
            <div className="w-3.5 h-3.5 rounded-full border border-white/30 border-t-white animate-spin" />
          </div>

          {/* Console logs output */}
          <div className="bg-black/80 rounded-none p-6 font-mono text-xs text-white/80 min-h-[180px] flex flex-col justify-end space-y-2 overflow-hidden relative border border-white/5">
            <div className="absolute top-3 right-3 text-[9px] text-white/60 font-mono bg-white/5 px-2 py-0.5 rounded-none">
              GEO DIAGNOSTICS LAB v4.0
            </div>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto text-left">
              {logs.map((log, index) => (
                <div key={index} className="flex gap-2 items-start animate-fadeIn">
                  <span className="text-white/40 shrink-0">&gt;</span>
                  <span className="leading-tight text-white/80">{log}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center font-sans text-xs text-white/45 leading-relaxed pt-2 italic">
            Running strategic model crawler calculations. Citations data structure compiles shortly.
          </div>
        </div>
      )}

      {/* Success Diagnostic Output Report Dashboard */}
      {scanResult && !loading && (
        <div className="space-y-8 animate-scaleUp">
          
          {/* Header Action section */}
          <div className="bg-white/[0.01] rounded-none p-6 border border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white">
                <Check className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="font-serif text-white text-base">
                  Diagnostic Scan Completed: {scanResult.companyName}
                </h3>
                <span className="text-white/40 font-sans text-xs block mt-0.5">
                  {isSimulatedReport ? 'Benchmark matrix calibrated successfully' : 'Live analytics graphs computed'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  alert('Generating PDF Diagnostic... Simulated report downloaded.');
                }}
                className="flex items-center gap-1.5 font-sans font-bold text-xs border border-white/20 rounded-none px-4 py-2.5 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer text-white"
              >
                <FileText className="w-3.5 h-3.5" />
                Export Draft Graph
              </button>
              
              <button
                type="button"
                onClick={handleReset}
                className="flex items-center gap-1.5 font-sans font-bold text-xs bg-white text-black rounded-none px-4 py-2.5 hover:bg-white/90 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3 text-black" />
                Audit New Domain
              </button>
            </div>
          </div>

          {/* Fallback Simulator helper note */}
          {isSimulatedReport && (
            <div className="p-5 bg-white/[0.02] border border-white/20 text-white/70 rounded-none text-xs font-sans leading-relaxed flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-white/60 shrink-0 mt-0.5" />
              <div>
                <span className="font-serif text-white block mb-0.5">Active Simulation Engine Active</span>
                Since no custom GEMINI_API_KEY secret is applied to the project context, fallback calculations loaded. Secure an API credentials key inside <span className="font-bold underline">Settings &gt; Secrets</span> to run deep live semantic predictions instantly.
              </div>
            </div>
          )}

          {/* Master Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Speedometer Gauge Box */}
            <div className="md:col-span-4 glass-card rounded-none p-6 shadow-sm flex flex-col justify-between space-y-4 text-center items-center">
              <div className="text-center w-full">
                <span className="font-sans font-bold text-white/40 text-[10px] uppercase tracking-widest block">
                  LLM Visibility Score
                </span>
                <span className="text-white/60 text-xs font-sans block mt-1">
                  Synthetic citation weight across target parameters
                </span>
              </div>

              {/* Graphical Circular gauge */}
              <div className="relative flex items-center justify-center py-4">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="64"
                    fill="transparent"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="64"
                    fill="transparent"
                    stroke="#ffffff"
                    strokeWidth="8"
                    strokeDasharray={402}
                    strokeDashoffset={402 - (402 * scanResult.llmVisibilityScore) / 100}
                    strokeLinecap="square"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>

                <div className="absolute flex flex-col items-center justify-center">
                  <span className="font-serif text-3xl text-white">
                    {scanResult.llmVisibilityScore}%
                  </span>
                  <span className="font-sans font-semibold text-[9px] text-white/40 uppercase tracking-wider mt-1">
                    MODERATE
                  </span>
                </div>
              </div>

              <div className="font-sans text-xs text-white/50 leading-relaxed max-w-xs">
                Advice: elevate explicit markup schema parameters by 3.2x to increase visibility depth.
              </div>
            </div>

            {/* Core overview & alerts metrics card */}
            <div className="md:col-span-8 glass-card rounded-none p-6 shadow-sm flex flex-col justify-between space-y-6">
              
              {/* Stats badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-white/[0.02] rounded-none border border-white/10 text-left">
                  <span className="text-[9px] font-bold font-sans uppercase tracking-[0.2em] text-white/40">
                    CITATION FREQUENCY
                  </span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="font-serif text-4xl text-white">
                      {scanResult.citationsCount}x
                    </span>
                    <span className="text-[10px] text-white/60 font-sans font-bold">Relative benchmark</span>
                  </div>
                </div>

                <div className="p-5 bg-white/[0.02] rounded-none border border-white/10 text-left">
                  <span className="text-[9px] font-bold font-sans uppercase tracking-[0.2em] text-white/40">
                    ENTITY SALIENCE SCORE
                  </span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="font-serif text-4xl text-white">
                      {scanResult.entitySalienceScore}%
                    </span>
                    <span className="text-[10px] text-white/60 font-sans font-bold">Search target maps</span>
                  </div>
                </div>
              </div>

              {/* Status synthesis alert */}
              <div className="bg-white/[0.02] border-l border-white/80 p-5 text-left">
                <div className="flex gap-4">
                  <Bot className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-white text-xs uppercase tracking-wider mb-1">
                      Synthesized Brand Standing Analysis
                    </h4>
                    <p className="font-sans text-xs text-white/60 leading-relaxed">
                      {scanResult.brandStatusAlert}
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Chapters section for Audit Findings and the Chat playground */}
          <div className="bg-black/40 rounded-none border border-white/10 shadow-sm overflow-hidden text-white">
            
            {/* Tabs Selector Bar */}
            <div className="flex border-b border-white/10 bg-white/[0.01]">
              <button
                onClick={() => setActiveReportTab('optimizations')}
                className={`flex-1 sm:flex-none font-sans text-[10px] uppercase tracking-wider font-bold px-6 py-4 border-r border-white/10 transition-colors cursor-pointer ${
                  activeReportTab === 'optimizations'
                    ? 'bg-white/5 text-white border-b border-white'
                    : 'text-white/40 hover:bg-white/[0.02]'
                }`}
              >
                1. Cite-ability Modifiers
              </button>

              <button
                onClick={() => setActiveReportTab('rag')}
                className={`flex-1 sm:flex-none font-sans text-[10px] uppercase tracking-wider font-bold px-6 py-4 border-r border-white/10 transition-colors cursor-pointer ${
                  activeReportTab === 'rag'
                    ? 'bg-white/5 text-white border-b border-white'
                    : 'text-white/40 hover:bg-white/[0.02]'
                }`}
              >
                2. RAG Chunk Analysis
              </button>

              <button
                onClick={() => setActiveReportTab('intent')}
                className={`flex-1 sm:flex-none font-sans text-[10px] uppercase tracking-wider font-bold px-6 py-4 transition-colors cursor-pointer ${
                  activeReportTab === 'intent'
                    ? 'bg-white/5 text-white border-b border-white'
                    : 'text-white/40 hover:bg-white/[0.02]'
                }`}
              >
                3. Grounded Simulator
              </button>
            </div>

            {/* Findings Display Content panels */}
            <div className="p-8 text-left">
              
              {/* TAB 1: LLM SEO CITATION OPTIMIZATIONS */}
              {activeReportTab === 'optimizations' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-base text-white">
                      Authoritative Cite-ability recommendations
                    </h4>
                    <span className="text-[10px] text-white/40 font-mono">
                      Category: Knowledge Graph Entities
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {scanResult.llmCitationOptimizations?.map((opt, i) => (
                      <div key={i} className="border border-white/10 rounded-none p-6 bg-white/[0.01] flex flex-col justify-between relative space-y-5">
                        <div className="absolute top-0 right-0 w-8 h-8 bg-white/5 border-b border-l border-white/10 flex items-center justify-center text-[10px] font-mono text-white/50">
                          0{i + 1}
                        </div>

                        <div className="space-y-3">
                          <h5 className="font-serif text-sm text-white pr-4">
                            {opt.title}
                          </h5>
                          
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono uppercase tracking-widest text-[#e0a6a6] block">
                              CRITICAL GAP:
                            </span>
                            <span className="text-xs text-white/50 block leading-relaxed">
                              {opt.current}
                            </span>
                          </div>
                        </div>

                        <div className="bg-white/5 p-4 border-l border-white rounded-none">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-white/70 block font-bold">
                            RECOMMENDED MODIFICATION:
                          </span>
                          <p className="text-xs text-white/90 leading-relaxed mt-2 font-sans">
                            {opt.recommendation}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: RAG READINESS AUDIT */}
              {activeReportTab === 'rag' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-base text-white">
                      Retrieval-Augmented Generation Scoring audits
                    </h4>
                    <span className="text-[10px] text-white/40 font-mono">
                      Category: Content Embeddings Alignment
                    </span>
                  </div>

                  <div className="space-y-4">
                    {scanResult.ragReadinessAudit?.map((rag, i) => (
                      <div key={i} className="p-5 rounded-none border border-white/10 bg-white/[0.01] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        {/* Audit Item label */}
                        <div className="md:col-span-3">
                          <span className="font-serif text-sm text-white block">
                            {rag.item}
                          </span>
                        </div>

                        {/* Visual score slider bar */}
                        <div className="md:col-span-5">
                          <div className="flex items-center gap-3">
                            <div className="bg-white/10 flex-1 h-[2px] rounded-none overflow-hidden">
                              <div
                                className="h-full bg-white transition-all duration-1000"
                                style={{ width: `${rag.score}%` }}
                              />
                            </div>
                            <span className="text-xs font-mono w-10 text-right">
                              {rag.score}/100
                            </span>
                          </div>
                        </div>

                        {/* Status badge */}
                        <div className="md:col-span-1.5 flex justify-start md:justify-center">
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-none border text-center block ${
                            rag.status === 'Ready'
                              ? 'border-white/40 bg-white/5 text-white'
                              : 'border-white/15 text-white/40'
                          }`}>
                            {rag.status}
                          </span>
                        </div>

                        {/* Advice narrative */}
                        <div className="md:col-span-2.5">
                          <p className="font-sans text-xs text-white/50 leading-relaxed">
                            {rag.advice}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: CONVERSATIONAL AI GROUNDED PLAYGROUND */}
              {activeReportTab === 'intent' && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-serif text-base text-white">
                      Predictive Intent Mapping Simulations
                    </h4>
                    <p className="font-sans text-xs text-white/40 max-w-xl leading-relaxed">
                      Select typical prompts user prompts inside neural networks to identify citation capture deficits and suggestions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Prompt Selectors */}
                    <div className="lg:col-span-5 space-y-3">
                      {scanResult.predictiveIntentMap?.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActivePlaygroundQueryIdx(idx)}
                          className={`w-full p-4 rounded-none border text-left flex flex-col justify-between transition-all cursor-pointer ${
                            activePlaygroundQueryIdx === idx
                              ? 'border-white bg-white/10'
                              : 'border-white/10 bg-transparent hover:bg-white/[0.02]'
                          }`}
                        >
                          <span className="text-[9px] font-mono text-white/40 uppercase font-bold block mb-1">
                            INTENT: {item.intent}
                          </span>
                          <span className="font-serif text-sm text-white tracking-tight leading-normal">
                            "{item.query}"
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* Chat Emulation Display */}
                    <div className="lg:col-span-7 bg-black rounded-none p-5 text-white border border-white/10 space-y-5">
                      
                      {/* Terminal header */}
                      <div className="flex items-center gap-1.5 border-b border-white/10 pb-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                        <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                        <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                        <span className="text-[9px] font-mono text-white/40 ml-2">Neural Engine Interface Emulator / dynamic</span>
                      </div>

                      {/* Chat message bubbles */}
                      <div className="space-y-4 font-sans text-xs text-left">
                        <div className="bg-white/5 p-3.5 rounded-none max-w-sm ml-auto border border-white/15">
                          <span className="block font-mono text-[9px] text-white/50 uppercase tracking-widest mb-1 font-bold">USER INPUT</span>
                          <p className="italic text-white/90">
                            "{scanResult.predictiveIntentMap?.[activePlaygroundQueryIdx]?.query}"
                          </p>
                        </div>

                        <div className="bg-white/[0.02] p-4 rounded-none max-w-lg mr-auto border border-white/10">
                          <div className="flex justify-between items-center mb-2 border-b border-white/5 pb-1">
                            <span className="font-mono text-[9px] text-white/50 uppercase tracking-widest font-bold">SYNTHESIZED ANSWER SUMMARY</span>
                            <span className="text-[9px] text-white/40 font-mono">180 parameters</span>
                          </div>
                          <p className="text-white/80 leading-relaxed font-sans">
                            {scanResult.predictiveIntentMap?.[activePlaygroundQueryIdx]?.simulatedResponse}
                          </p>
                        </div>
                      </div>

                      {/* Recommendation block */}
                      <div className="bg-white text-black p-5 rounded-none space-y-2 text-left">
                        <div className="flex items-center gap-1.5 text-black text-[9px] uppercase font-mono font-bold tracking-widest">
                          <Code2 className="w-4 h-4 text-black" />
                          CITATION ACQUISITION FIX:
                        </div>
                        <p className="text-xs font-sans text-black/85 leading-relaxed font-medium">
                          {scanResult.predictiveIntentMap?.[activePlaygroundQueryIdx]?.recommendation}
                        </p>
                      </div>

                    </div>

                  </div>
                </div>
              )}

            </div>
          </div>
          
        </div>
      )}

    </div>
  );
}
