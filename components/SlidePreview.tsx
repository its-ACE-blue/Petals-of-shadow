
import React from 'react';
import { SlideData, SlideTheme } from '../types';

interface SlidePreviewProps {
  slide: SlideData;
  theme: SlideTheme;
  slideNumber: number;
  id?: string;
}

const SlidePreview: React.FC<SlidePreviewProps> = ({ slide, theme, slideNumber, id }) => {
  const renderLayout = () => {
    switch (slide.layoutType) {
      case 'TITLE':
        return (
          <div className="relative h-full w-full flex items-center justify-center p-12 overflow-hidden">
            <div className="absolute inset-0 z-0">
               <img src={slide.imageUrl} className="w-full h-full object-cover opacity-40 scale-110 blur-[2px]" alt="" />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
            </div>
            <div className="relative z-10 text-center space-y-8 max-w-4xl">
              <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold uppercase tracking-[0.3em]">
                Masterclass Presentation
              </div>
              <h1 className={`text-6xl md:text-7xl ${theme.fonts.heading} drop-shadow-2xl`} style={{ color: theme.colors.heading }}>
                {slide.title}
              </h1>
              <div className="h-1 w-24 mx-auto bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
              <p className={`text-xl opacity-80 ${theme.fonts.body} max-w-2xl mx-auto`} style={{ color: theme.colors.text }}>
                {slide.content[0]}
              </p>
            </div>
          </div>
        );

      case 'SECTION_HEADER':
        return (
          <div className="relative h-full w-full flex items-center p-16 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full z-0">
               <img src={slide.imageUrl} className="w-full h-full object-cover opacity-30" alt="" />
               <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black"></div>
            </div>
            <div className="relative z-10 max-w-2xl space-y-6">
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-serif text-purple-500 opacity-50">0{slideNumber}</span>
                <div className="h-px w-12 bg-purple-500/30"></div>
              </div>
              <h2 className={`text-6xl ${theme.fonts.heading}`} style={{ color: theme.colors.heading }}>
                {slide.title}
              </h2>
              <p className={`text-lg italic opacity-60 ${theme.fonts.body}`} style={{ color: theme.colors.text }}>
                Navigating the depths of theoretical frameworks and applied research.
              </p>
            </div>
          </div>
        );

      case 'TWO_COLUMN':
        return (
          <div className="h-full flex flex-col p-12">
            <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
              <h2 className={`text-4xl ${theme.fonts.heading}`} style={{ color: theme.colors.heading }}>
                {slide.title}
              </h2>
              <span className="text-xs uppercase tracking-widest text-purple-500 font-bold">Comparative Analysis</span>
            </div>
            <div className="grid grid-cols-2 gap-12 flex-grow">
              <div className="space-y-6">
                {slide.content.slice(0, Math.ceil(slide.content.length / 2)).map((item, i) => (
                  <div key={i} className="group flex items-start space-x-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-purple-500/30 transition-all">
                    <span className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></span>
                    <p className={`text-sm md:text-base ${theme.fonts.body}`} style={{ color: theme.colors.text }}>{item}</p>
                  </div>
                ))}
              </div>
              <div className="relative rounded-2xl overflow-hidden group">
                 <img src={slide.imageUrl} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                 <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
                    <p className="text-xs font-bold text-white uppercase tracking-wider mb-1">Contextual Insight</p>
                    <p className="text-[10px] text-gray-300 line-clamp-2 italic">{slide.sidebarText || "Visual evidence supporting the primary hypothesis."}</p>
                 </div>
              </div>
            </div>
          </div>
        );

      case 'CONCLUSION':
        return (
          <div className="relative h-full w-full flex flex-col items-center justify-center text-center p-16">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500 via-transparent to-transparent"></div>
            <div className="relative z-10 max-w-3xl space-y-8">
              <div className="w-16 h-16 bg-purple-600/20 border border-purple-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              </div>
              <h2 className={`text-5xl ${theme.fonts.heading}`} style={{ color: theme.colors.heading }}>
                {slide.title}
              </h2>
              <div className="grid grid-cols-1 gap-4 text-left">
                {slide.content.map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 bg-white/5 p-5 rounded-2xl border border-white/10">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold">{i+1}</div>
                    <p className={`text-lg leading-relaxed ${theme.fonts.body}`} style={{ color: theme.colors.text }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default: // CONTENT
        return (
          <div className="h-full flex flex-col p-12">
            <div className="flex items-center space-x-4 mb-8">
              <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className={`text-4xl ${theme.fonts.heading}`} style={{ color: theme.colors.heading }}>
                {slide.title}
              </h2>
            </div>
            <div className="grid grid-cols-12 gap-8 flex-grow overflow-hidden">
              <div className="col-span-7 space-y-6">
                {slide.content.map((item, i) => (
                  <div key={i} className="relative pl-8">
                    <div className="absolute left-0 top-3 w-4 h-[2px] bg-purple-500"></div>
                    <p className={`text-lg ${theme.fonts.body}`} style={{ color: theme.colors.text }}>{item}</p>
                  </div>
                ))}
              </div>
              <div className="col-span-5 relative">
                <div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 purple-glow">
                  <img src={slide.imageUrl} className="w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 to-transparent"></div>
                  {slide.sidebarText && (
                    <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/60 backdrop-blur-lg rounded-xl border border-white/10">
                      <p className="text-[11px] text-purple-200 uppercase font-bold tracking-[0.2em] mb-1">Expert Note</p>
                      <p className={`text-xs text-gray-300 italic ${theme.fonts.body}`}>{slide.sidebarText}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div 
      id={id}
      className="relative aspect-[16/9] w-full shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden rounded-2xl border border-white/10"
      style={{ backgroundColor: theme.colors.background }}
    >
      <div className="h-full w-full">
        {renderLayout()}
      </div>
      <div className="absolute bottom-4 left-12 right-12 flex justify-between items-center text-[9px] uppercase tracking-widest text-white/30 font-bold border-t border-white/5 pt-4">
        <div className="flex items-center space-x-3">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
          <span>Petals of Shadow AI</span>
        </div>
        <span>{slide.footer || `Chapter ${Math.ceil(slideNumber/4)} • Page ${slideNumber}`}</span>
      </div>
    </div>
  );
};

export default SlidePreview;
