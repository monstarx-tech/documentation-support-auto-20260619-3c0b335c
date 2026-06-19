import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { Sparkles, Maximize2, Minimize2, Eye, CornerDownRight } from 'lucide-react';

export default function KnowledgeBaseBeforeAfterGallery() {
  const gallery = siteContent?.gallery;
  const items = gallery?.items ?? [];
  const thumbnails = gallery?.thumbnails ?? [];

  // Local state for interactive Lightbox/Modal viewer
  const [selectedPhoto, setSelectedPhoto] = useState<typeof items[number] | typeof thumbnails[number] | null>(null);

  return (
    <section id="before-after-gallery" className="relative py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto border-b border-[#E8E8E3]">
      {/* Decorative Spine */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-[#2D6BFF] opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="pl-0 md:pl-8 mb-16 max-w-3xl">
        <span className="text-[#2D6BFF] text-xs font-mono tracking-widest uppercase block mb-2">
          MODULE 04 / INTERACTIVE PORTFOLIO EVIDENCE
        </span>
        <h2 className="text-3xl md:text-5xl text-[#222222] font-normal tracking-tight mb-4">
          {gallery?.title ?? "See the Difference Structure Makes."}
        </h2>
        <p className="text-base md:text-lg text-[#555555] font-light font-sans">
          {gallery?.intro ?? "We transform cluttered, text-heavy support dumps into beautiful, guided knowledge bases."}
        </p>
      </div>

      {/* Primary Transformation Grid (2x2 on Desktop / 1-per-row on Mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pl-0 md:pl-8 mb-12">
        {items.map((item) => (
          <div 
            key={item.id}
            className="border border-[#E8E8E3] rounded-sm bg-white overflow-hidden group shadow-sm flex flex-col justify-between"
          >
            {/* Image Box */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100 border-b border-[#E8E8E3]">
              {/* Category tag */}
              <span className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded text-[10px] font-semibold tracking-wider uppercase shadow-sm ${
                item.type === 'before'
                  ? 'bg-red-50 text-red-700 border border-red-100'
                  : 'bg-green-50 text-emerald-800 border border-emerald-100'
              }`}>
                {item.label}
              </span>

              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-in-out"
              />

              <div className="absolute inset-0 bg-[#222222]/0 group-hover:bg-[#222222]/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button 
                  onClick={() => setSelectedPhoto(item)}
                  className="bg-white/95 text-[#222222] p-2.5 rounded-full shadow-md flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider scale-95 group-hover:scale-100 transition-all"
                >
                  <Eye className="w-4 h-4 text-[#2D6BFF]" />
                  <span>Inspect Code Design</span>
                </button>
              </div>
            </div>

            {/* Explanatory Text Footer */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-semibold text-[#222222] leading-tight mb-2 flex items-start gap-2">
                  <span className="text-stone-300 font-mono text-xs mt-1 shrink-0">#</span>
                  <span>{item.title}</span>
                </h3>
                <p className="text-xs text-stone-600 font-sans leading-relaxed">
                  {item.caption}
                </p>
              </div>

              {/* Bottom decorative bracket metadata */}
              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-400 font-mono">
                <span>FORMAT: WEB KB TEMPLATE</span>
                <span className="text-[#2D6BFF] font-medium underline uppercase tracking-tight">
                  {item.type === 'before' ? 'Legacy Issues' : 'Deflection Verified ✓'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Close-Up Thumbnails Strip below */}
      <div className="pl-0 md:pl-8 border-t border-[#E8E8E3] pt-12">
        <h4 className="text-xs uppercase font-mono tracking-widest text-[#222222] mb-6 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F0C36C]" />
          Pattern Library & System Close-ups (Click to Inspect)
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {thumbnails.map((thumb, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedPhoto(thumb as any)}
              className="bg-white border border-[#E8E8E3] rounded-sm p-4 hover:border-[#2D6BFF] transition-all cursor-pointer flex flex-col sm:flex-row gap-4 items-start"
            >
              <img 
                src={thumb.imageUrl} 
                alt={thumb.title}
                className="w-full sm:w-24 h-24 object-cover rounded-sm border border-stone-100 shrink-0"
              />
              <div className="flex-1">
                <h5 className="text-xs font-semibold text-[#2D6BFF] flex items-center gap-1.5 uppercase tracking-wider mb-1">
                  <CornerDownRight className="w-3.5 h-3.5" />
                  Pattern View 0{idx + 1}
                </h5>
                <h6 className="text-[13px] font-semibold text-stone-800 leading-snug mb-1">
                  {thumb.title}
                </h6>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {thumb.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-[#222222]/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F7F7F4] text-[#222222] max-w-3xl w-full rounded-sm overflow-hidden border border-stone-800 shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="bg-white border-b border-[#E8E8E3] px-4 py-3 flex justify-between items-center text-xs font-mono">
              <span className="text-[#2D6BFF]">INSPECTOR MODE : PREVIEW_FILE.JS</span>
              <button 
                onClick={() => setSelectedPhoto(null)}
                className="text-stone-500 hover:text-stone-800 p-1 font-sans font-bold flex items-center gap-1"
              >
                <Minimize2 className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>

            {/* Modal Image */}
            <div className="max-h-[50vh] overflow-hidden bg-black flex items-center justify-center">
              <img 
                src={selectedPhoto.imageUrl} 
                alt={selectedPhoto.title}
                className="max-h-[50vh] object-contain w-auto h-auto"
              />
            </div>

            {/* Modal Description */}
            <div className="p-6 bg-white border-t border-[#E8E8E3]">
              <h4 className="text-lg font-serif text-[#222222] mb-2 font-medium">
                {selectedPhoto.title}
              </h4>
              <p className="text-xs text-stone-600 font-sans leading-relaxed">
                {(selectedPhoto as any).caption || (selectedPhoto as any).description}
              </p>
              <div className="mt-4 flex justify-between items-center text-[10px] font-mono text-stone-500">
                <span>SYSTEM: CLEARLINE SUPPORT MODULES</span>
                <span>STATUS: STABLE PRODUCTION CODES</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
