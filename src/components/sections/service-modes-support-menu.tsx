import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { Layers, Calendar, ChevronDown, Check, Play, Mail, FileText } from 'lucide-react';

export default function ServiceModesSupportMenu() {
  const engagement = siteContent?.engagement;
  const modes = engagement?.modes ?? [];
  const ctaBar = engagement?.ctaBar;

  // Track currently active or hovered mode for styling accents
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(1); // default active highlights the rebuild
  const [showMatrix, setShowMatrix] = useState<boolean>(false);

  return (
    <section id="engagement-menu" className="relative py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto border-b border-[#E8E8E3]">
      {/* Structural Margin Line */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-[#2D6BFF] opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="pl-0 md:pl-8 mb-16 max-w-4xl">
        <span className="text-[#2D6BFF] text-xs font-mono tracking-widest uppercase block mb-2">
          MODULE 05 / ENGAGEMENT ARCHITECTURE
        </span>
        <h2 className="text-3xl md:text-5xl text-[#222222] font-normal tracking-tight mb-4">
          {engagement?.title ?? "Work with us the way your team needs."}
        </h2>
        <p className="text-base md:text-lg text-[#555555] font-light font-sans">
          {engagement?.intro ?? "Choose the documentation service mode that fits your stage, support velocity, and product complexity."}
        </p>
      </div>

      {/* The Mode Cards Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pl-0 md:pl-8 mb-12">
        {modes.map((mode, idx) => {
          const isHighlighted = hoveredIndex === idx;
          return (
            <div
              key={mode.name}
              onMouseEnter={() => setHoveredIndex(idx)}
              className={`relative border rounded-sm bg-white p-6 md:p-8 flex flex-col justify-between transition-all duration-300 ${
                isHighlighted 
                  ? 'border-[#2D6BFF] shadow-md ring-1 ring-[#2D6BFF]/10' 
                  : 'border-[#E8E8E3] hover:border-[#2D6BFF]/40 shadow-sm'
              }`}
            >
              {/* Highlight bar inside card */}
              <div className={`absolute top-0 left-0 bottom-0 w-[3px] transition-all duration-300 ${
                isHighlighted ? 'bg-[#2D6BFF]' : 'bg-transparent'
              }`} />

              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-normal text-[#222222] font-serif">
                    {mode.name}
                  </h3>
                  {mode.recommended && (
                    <span className="text-[9px] font-mono tracking-widest text-[#2D6BFF] bg-blue-50 border border-blue-100 px-2 py-0.5 rounded font-bold uppercase">
                      MOST POPULAR
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#555555] leading-relaxed mb-6 italic h-16 line-clamp-3">
                  {mode.whoFor}
                </p>

                {/* Duration/Timeline marker */}
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#FBFBFA] border border-[#E8E8E3] rounded-sm text-xs font-mono text-stone-600 mb-6 w-fit">
                  <Calendar className="w-3.5 h-3.5 text-[#2D6BFF]" />
                  <span>{mode.timeline}</span>
                </div>

                {/* Scope deliverables */}
                <div className="space-y-3 mb-8">
                  <span className="block text-[11px] font-mono text-stone-400 tracking-wider uppercase">
                    SCOPE OF WORK DELIVERABLES:
                  </span>
                  <ul className="space-y-2">
                    {(mode.deliverables ?? []).map((deliv, dIdx) => (
                      <li key={dIdx} className="text-xs text-stone-700 leading-relaxed flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#F0C36C] shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 border-t border-stone-100">
                <a
                  href={`mailto:${siteContent.contactEmail}?subject=Inquiry about ${mode.name}&body=Hello Clearline Team, we would like to schedule a call regarding the ${mode.name} mode...`}
                  className={`w-full py-2.5 px-4 text-center rounded-sm text-xs font-semibold uppercase tracking-wider block transition-colors ${
                    isHighlighted
                      ? 'bg-[#2D6BFF] text-white hover:bg-blue-700'
                      : 'bg-stone-100 text-[#222222] hover:bg-stone-200'
                  }`}
                >
                  Request {mode.name} info
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Accordion Feature Grid (Compare Deliverables) */}
      <div className="pl-0 md:pl-8">
        <div className="bg-[#FBFBFA] border border-[#E8E8E3] rounded-sm p-4 md:p-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-sm font-semibold text-[#222222] tracking-wider uppercase font-mono">
                {ctaBar?.compareText ?? "Want a clear deliverable matrix compare?"}
              </p>
              <p className="text-xs text-stone-500 mt-1">
                Expand to view side-by-side technical capabilities inside each engagement layer.
              </p>
            </div>
            
            <button
              onClick={() => setShowMatrix(!showMatrix)}
              className="px-4 py-2 bg-white border border-[#E8E8E3] hover:border-[#2D6BFF] transition-all text-xs font-mono font-semibold rounded-sm tracking-wider flex items-center gap-2 text-[#2D6BFF]"
            >
              <span>{showMatrix ? "HIDE MATRIX" : "COMPARE DELIVERABLES"}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showMatrix ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Collapsible table for rigorous industrial vibe & buyer transparency */}
          {showMatrix && (
            <div className="mt-6 border-t border-[#E8E8E3] pt-6 overflow-x-auto animate-fadeIn">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-[#E8E8E3] text-stone-400 font-mono text-[10px] tracking-wider uppercase">
                    <th className="pb-3 font-medium">DOCUMENTATION LAYER SERVICE</th>
                    <th className="pb-3 font-medium text-center">SNAPSHOT AUDIT</th>
                    <th className="pb-3 font-medium text-center">KB REBUILD</th>
                    <th className="pb-3 font-medium text-center">CON. GOVERNANCE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E8E3]/60 text-xs">
                  {(ctaBar?.compareList ?? []).map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-white/60">
                      <td className="py-3 font-semibold text-stone-700">{row.feature}</td>
                      <td className="py-3 text-center text-sm">
                        {row.audit ? (
                          <span className="text-[#2D6BFF] font-bold">✓</span>
                        ) : (
                          <span className="text-stone-300">—</span>
                        )}
                      </td>
                      <td className="py-3 text-center text-sm">
                        {row.rebuild ? (
                          <span className="text-[#2D6BFF] font-bold">✓</span>
                        ) : (
                          <span className="text-stone-300">—</span>
                        )}
                      </td>
                      <td className="py-3 text-center text-sm">
                        {row.governance ? (
                          <span className="text-[#2D6BFF] font-bold">✓</span>
                        ) : (
                          <span className="text-stone-300">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Outer text links for alternative flow trigger */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-stone-500 font-sans mt-4">
          <span>Not sure which aligns with your engineering cycle?</span>
          <a
            href={`mailto:${siteContent.contactEmail}?subject=${ctaBar?.sampleEmailSubject ?? "Information request"}`}
            className="text-[#2D6BFF] hover:underline font-semibold flex items-center gap-1 bg-white px-3 py-1 border border-[#E8E8E3] rounded-sm"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{ctaBar?.sampleText ?? "Request a sample audit report"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
