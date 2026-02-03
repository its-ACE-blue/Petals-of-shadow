
import React, { useState, useEffect, useMemo } from 'react';
import { ThemeId, SlideTheme, PresentationData } from './types';
import { THEMES } from './constants';
import { GeminiService } from './geminiService';
import SlidePreview from './components/SlidePreview';
import { exportToPpt, exportToPdf } from './utils/exportPpt';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedThemeId, setSelectedThemeId] = useState<ThemeId>(ThemeId.NEBULA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [presentation, setPresentation] = useState<PresentationData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const gemini = useMemo(() => new GeminiService(), []);
  const currentTheme = THEMES[selectedThemeId];

  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 98) return 98;
          return p + Math.random() * 3;
        });
      }, 400);
    } else {
      setProgress(100);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError(null);
    setPresentation(null);

    try {
      const data = await gemini.generatePresentation(prompt, selectedThemeId);
      setPresentation(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadPpt = () => {
    if (presentation) exportToPpt(presentation, currentTheme);
  };

  const handleDownloadPdf = async () => {
    if (presentation) {
      setIsGenerating(true); // Reuse loader for PDF processing
      try {
        await exportToPdf('preview', presentation.topic);
      } finally {
        setIsGenerating(false);
      }
    }
  };

  return (
    <div className="min-h-screen pb-32">
      {/* Decorative Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[150px] -z-10 rounded-full"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-900/10 blur-[150px] -z-10 rounded-full"></div>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#09090b]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="w-10 h-10 bg-purple-600 rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white text-xl font-black -rotate-45 group-hover:-rotate-90 transition-transform duration-500">P</span>
              </div>
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">PETALS OF <span className="text-purple-500">SHADOW</span></span>
          </div>
          <div className="hidden lg:flex items-center space-x-8 text-sm font-bold uppercase tracking-widest text-zinc-500">
            <a href="#" className="hover:text-purple-400 transition-colors">Frameworks</a>
            <a href="#" className="hover:text-purple-400 transition-colors">The Lab</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Archive</a>
          </div>
          <button className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-purple-500 hover:text-white transition-all">
            Connect
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-24">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.4em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              <span>Advanced AI Synthesis Engine</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter">
              BEYOND THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-500">ORDINARY.</span>
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
              A premium generative studio for academic excellence. Transform abstract concepts into cinematic, structured presentations.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="gradient-border group">
            <div className="gradient-border-inner p-2 flex flex-col md:flex-row gap-4">
              <div className="flex-grow p-4">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your thesis, topic, or required structure..."
                  className="w-full h-24 md:h-12 bg-transparent border-none focus:ring-0 text-lg text-white resize-none placeholder:text-zinc-600 font-medium"
                  required
                />
              </div>
              <div className="p-2">
                <button 
                  type="submit"
                  disabled={isGenerating}
                  className={`h-full bg-purple-600 text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center space-x-3 transition-all ${isGenerating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple-700 hover:scale-[1.02] active:scale-95'}`}
                >
                  {isGenerating ? (
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                      <span>Synthesizing</span>
                    </div>
                  ) : (
                    <>
                      <span>Generate</span>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Theme Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(Object.values(THEMES) as SlideTheme[]).map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedThemeId(theme.id)}
                className={`group relative p-6 rounded-2xl border-2 text-left transition-all overflow-hidden ${selectedThemeId === theme.id ? 'border-purple-500 bg-purple-500/5' : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/30'}`}
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <div className="w-20 h-20 rounded-full blur-2xl" style={{ background: theme.colors.accent }}></div>
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-lg ring-2 ring-black" style={{ backgroundColor: theme.colors.primary }}></div>
                    <div className="w-6 h-6 rounded-lg ring-2 ring-black" style={{ backgroundColor: theme.colors.accent }}></div>
                  </div>
                  <h3 className="font-black text-white uppercase tracking-tighter">{theme.name}</h3>
                </div>
                <p className="text-xs text-zinc-500 font-medium">{theme.description}</p>
                {selectedThemeId === theme.id && (
                  <div className="absolute bottom-0 right-0 p-1">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Loading / Progress */}
        {isGenerating && (
          <div className="max-w-2xl mx-auto mt-24 space-y-8 animate-pulse">
            <div className="flex flex-col items-center text-center space-y-4">
               <div className="text-sm font-black text-purple-400 uppercase tracking-[0.5em]">{Math.round(progress)}% Complete</div>
               <div className="text-zinc-500 italic font-medium">Harvesting insights from the digital void...</div>
            </div>
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
               <div className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        )}

        {/* Output Section */}
        {presentation && !isGenerating && (
          <div className="mt-32 space-y-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 border-b border-zinc-800 pb-16">
              <div className="space-y-4">
                <div className="text-purple-500 font-black uppercase tracking-[0.3em] text-xs">Synthesis Result</div>
                <h2 className="text-5xl font-black text-white tracking-tighter">{presentation.topic}</h2>
                <div className="flex items-center space-x-6 text-zinc-500 text-sm font-bold uppercase tracking-widest">
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span> {presentation.slides.length} Slides</span>
                  <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-500 mr-2"></span> {currentTheme.name}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={handleDownloadPpt}
                  className="px-8 py-4 rounded-xl bg-white text-black font-black uppercase tracking-widest text-xs hover:bg-purple-500 hover:text-white transition-all flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Export PPTX</span>
                </button>
                <button 
                  onClick={handleDownloadPdf}
                  className="px-8 py-4 rounded-xl border-2 border-zinc-800 text-zinc-400 font-black uppercase tracking-widest text-xs hover:bg-zinc-800 hover:text-white transition-all flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span>Export PDF</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-24">
              {presentation.slides.map((slide, idx) => (
                <div key={idx} className="space-y-6">
                  <div className="flex items-center space-x-4 px-2">
                    <span className="text-zinc-700 font-black text-6xl tracking-tighter opacity-20">{(idx + 1).toString().padStart(2, '0')}</span>
                    <div className="h-px flex-grow bg-zinc-800/50"></div>
                  </div>
                  <SlidePreview 
                    id={`preview-slide-${idx}`}
                    slide={slide} 
                    theme={currentTheme} 
                    slideNumber={idx + 1} 
                  />
                </div>
              ))}
            </div>
            
            <div className="text-center pt-20">
               <button onClick={handleGenerate} className="text-zinc-600 hover:text-purple-500 font-black uppercase tracking-widest text-sm transition-colors">
                  Regenerate From Scratch
               </button>
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="max-w-xl mx-auto mt-24 p-8 bg-red-950/20 border border-red-500/20 rounded-3xl text-red-400 text-center space-y-2">
            <h4 className="font-black uppercase tracking-widest">Synthesis Error</h4>
            <p className="text-sm font-medium opacity-80">{error}</p>
          </div>
        )}

        {/* Empty State Tips */}
        {!presentation && !isGenerating && !error && (
          <div className="max-w-4xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Deep Research", text: "AI-driven logic ensures every slide is backed by scholarly insights." },
              { title: "Visual Precision", text: "Balance between typography and cinematic imagery for maximum impact." },
              { title: "Instant Export", text: "Zero-latency conversion to production-ready presentation formats." }
            ].map((feature, i) => (
              <div key={i} className="space-y-4 text-center">
                <div className="text-zinc-800 font-black text-4xl">0{i+1}</div>
                <h4 className="font-black text-white uppercase tracking-tighter text-lg">{feature.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed font-medium">{feature.text}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="mt-40 border-t border-zinc-900 pt-12 text-center text-zinc-600 text-xs font-bold uppercase tracking-[0.5em]">
        &copy; 2025 PETALS OF SHADOW &bull; POWERED BY GEMINI 3 PRO
      </footer>
    </div>
  );
};

export default App;
