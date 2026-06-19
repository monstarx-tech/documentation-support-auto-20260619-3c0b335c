import React from 'react';
import { siteContent } from '../../lib/siteContent';
import { ArrowRight, Layout, Compass, ShieldAlert, Edit3 } from 'lucide-react';

export default function MethodologyIaGrid() {
  const framework = siteContent?.framework;
  const mapCard = framework?.mapCard;
  const detailCard1 = framework?.detailCard1;
  const detailCard2 = framework?.detailCard2;

  // Icon mapping helper based on step numbers or names
  const getPhaseIcon = (index: number) => {
    switch (index) {
      case 0: return <Layout className="w-4 h-4 text-[#2D6BFF]" />;
      case 1: return <Compass className="w-4 h-4 text-[#2D6BFF]" />;
      case 2: return <Edit3 className="w-4 h-4 text-[#2D6BFF]" />;
      case 3: return <ShieldAlert className="w-4 h-4 text-[#2D6BFF]" />;
      default: return <Layout className="w-4 h-4 text-[#2D6BFF]" />;
    }
  };

  const scrollToIntake = () => {
    const el = document.getElementById('contact-audit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="methodology-framework" className="relative py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto border-b border-[#E8E8E3]">
      {/* Visual Spine margin line */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-[#2D6BFF] opacity-10 pointer-events-none" />

      {/* Top Section Header */}
      <div className="pl-0 md:pl-8 mb-16 max-w-3xl">
        <span className="text-[#2D6BFF] text-xs font-mono tracking-widest uppercase block mb-2">
          {framework?.badge ?? "THE CLEARLINE FORMULA"}
        </span>
        <h2 className="text-3xl md:text-5xl text-[#222222] tracking-tight mb-4 font-normal">
          {framework?.title ?? "The Clearline Support-Ready Docs Framework"}
        </h2>
        <p className="text-base md:text-lg text-[#555555] font-light leading-relaxed font-sans">
          {framework?.description ?? "We don't just write copy. We build complete, high-trust documentation systems designed to map human questions to exact solutions."}
        </p>
      </div>

      {/* Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pl-0 md:pl-8">
        
        {/* Left Side: Framework Map representing sitemap connections */}
        <div className="lg:col-span-7">
          <div className="border border-[#E8E8E3] rounded-sm bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-mono tracking-wider font-semibold text-[#222222] uppercase mb-6 border-b border-[#E8E8E3] pb-3 flex items-center justify-between">
              <span>{mapCard?.title ?? "Our Structured Process"}</span>
              <span className="text-xs text-[#2D6BFF] font-light">SYSTEM MAP</span>
            </h3>

            {/* Simulated interactive roadmap or flowchart schema */}
            <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-[1px] before:bg-[#2D6BFF]/20">
              {(mapCard?.phases ?? []).map((phase, i) => (
                <div key={phase.name} className="relative pl-8 group">
                  {/* Decorative bullet point */}
                  <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#2D6BFF] group-hover:bg-[#F0C36C] transition-colors" />
                  
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-[#2D6BFF]">
                      {phase.name}
                    </h4>
                    <p className="text-xs text-stone-600 mt-0.5 leading-normal">
                      {phase.description}
                    </p>

                    {/* Specific outputs tagged with syntax look */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {(phase.outputs ?? []).map((output, outIdx) => (
                        <span key={outIdx} className="text-[10px] font-mono bg-stone-50 border border-stone-200 text-stone-700 px-1.5 py-0.5 rounded-sm">
                          {output}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-[11px] font-mono text-stone-400">INPUT SEQUENCE COMPLETE</span>
              <span className="text-[11px] text-[#2D6BFF] font-medium flex items-center gap-1">
                Designed for self-service deflection
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Stacked detailed deep-dive cards */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Detail Card 1: Taxonomy */}
          <div className="border border-[#E8E8E3] rounded-sm bg-[#FBFBFA] p-6 relative overflow-hidden group hover:border-[#2D6BFF]/50 transition-colors">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#2D6BFF]/5 rounded-bl-full pointer-events-none" />
            
            <div className="text-[9px] font-mono tracking-widest text-[#2D6BFF] bg-blue-50 px-2 py-0.5 rounded inline-block mb-3">
              {detailCard1?.category ?? "TAXONOMY & ARCHITECTURE"}
            </div>

            <h3 className="text-xl font-normal text-[#222222] mb-3 font-serif">
              {detailCard1?.title ?? "Eliminating Search Panic"}
            </h3>

            <ul className="space-y-2.5">
              {(detailCard1?.bullets ?? []).map((bullet, idx) => (
                <li key={idx} className="text-xs text-stone-600 leading-relaxed flex items-start gap-2">
                  <span className="text-[#2D6BFF] font-semibold font-mono">/</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Detail Card 2: Writing standard */}
          <div className="border border-[#E8E8E3] rounded-sm bg-[#FBFBFA] p-6 relative overflow-hidden group hover:border-[#2D6BFF]/50 transition-colors">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#F0C36C]/10 rounded-bl-full pointer-events-none" />
            
            <div className="text-[9px] font-mono tracking-widest text-stone-600 bg-amber-50 px-2 py-0.5 rounded inline-block mb-3">
              {detailCard2?.category ?? "SCANNER-FRIENDLY REWRITES"}
            </div>

            <h3 className="text-xl font-normal text-[#222222] mb-3 font-serif">
              {detailCard2?.title ?? "Writing for the Anxious User"}
            </h3>

            <ul className="space-y-2.5">
              {(detailCard2?.bullets ?? []).map((bullet, idx) => (
                <li key={idx} className="text-xs text-stone-600 leading-relaxed flex items-start gap-2">
                  <span className="text-[#F0C36C] font-semibold font-mono">&#x25AA;</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Micro-Callout block */}
          <div className="p-4 bg-white border border-[#E8E8E3] rounded-sm flex items-center justify-between gap-4">
            <div className="text-xs text-stone-600">
              <span className="font-semibold text-[#2D6BFF]">Ready to define your framework?</span> We diagnose up to 5 custom code or navigation paths in our snapshot audit.
            </div>
            <button 
              onClick={scrollToIntake}
              className="p-2 hover:bg-stone-50 rounded-full transition-colors shrink-0 text-[#2D6BFF]"
              aria-label="View Audit detail"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
