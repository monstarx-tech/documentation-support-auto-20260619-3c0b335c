import React from 'react';
import { siteContent } from '../../lib/siteContent';
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function MetricsAndStorySnippets() {
  const outcomes = siteContent?.outcomes;
  const metrics = outcomes?.metrics ?? [];
  const stories = outcomes?.stories ?? [];

  const scrollToIntake = () => {
    const el = document.getElementById('contact-audit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="outcomes-evidence" className="relative py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto border-b border-[#E8E8E3]">
      {/* Decorative vertical line margin spine */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-[#2D6BFF] opacity-10 pointer-events-none" />

      {/* Header */}
      <div className="pl-0 md:pl-8 mb-16 max-w-3xl">
        <span className="text-[#2D6BFF] text-xs font-mono tracking-widest uppercase block mb-2">
          MODULE 06 / STATISTICAL EVALUATION & CASE EXCERPTS
        </span>
        <h2 className="text-3xl md:text-5xl text-[#222222] font-normal tracking-tight mb-4">
          {outcomes?.title ?? "Tangible Support Deflection."}
        </h2>
        <p className="text-base md:text-lg text-[#555555] font-light font-sans">
          {outcomes?.intro ?? "We don't count vanity metrics. We measure documentation performance by how it unburdens your human support specialists."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pl-0 md:pl-8">
        
        {/* Left column: Large high-trust metric blocks wrapped by bracket-like decorations */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-6">
            <span className="block text-xs font-mono text-stone-500 uppercase tracking-widest mb-2">
              OBSERVED AGENT DEFLECTION METRICS
            </span>

            {metrics.map((metric, i) => (
              <div 
                key={i}
                className="border border-[#E8E8E3] bg-white p-6 rounded-sm relative shadow-sm"
              >
                {/* Visual Bracket Hooks around Big Metrics */}
                <div className="flex items-start gap-4">
                  <div className="text-4xl md:text-5xl font-light text-[#222222] font-serif leading-none shrink-0 flex items-center">
                    <span className="text-[#F0C36C] mr-0.5 font-light">[</span>
                    <span className="font-semibold text-[#2D6BFF] tracking-tight">{metric.value}</span>
                    <span className="text-[#F0C36C] ml-0.5 font-light">]</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold tracking-wider text-[#222222] uppercase mb-1 font-sans">
                      {metric.label}
                    </h4>
                    <p className="text-xs text-[#555555] leading-relaxed">
                      {metric.explanation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-stone-50 border border-[#E8E8E3] rounded-sm text-xs text-stone-600 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              {outcomes?.ndaReassurance ?? "All enterprise metrics are anonymized under strict NDAs."}
            </span>
          </div>
        </div>

        {/* Right column: Detailed Notebook-like Story Snippets */}
        <div className="lg:col-span-7 space-y-6">
          <span className="block text-xs font-mono text-stone-500 uppercase tracking-widest mb-2">
            CLIENT WORKBOOK INTELLIGENCE NOTES
          </span>

          <div className="space-y-6">
            {stories.map((story, idx) => (
              <div 
                key={idx}
                className="border border-[#E8E8E3] bg-[#FBFBFA] p-6 rounded-sm relative group hover:border-[#F0C36C] transition-colors"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-stone-500 uppercase bg-stone-200/50 px-2.5 py-0.5 rounded-sm">
                    Excerpts dossier 0{idx + 1}
                  </span>
                  <span className="text-[#2D6BFF] font-mono text-xs font-semibold">
                    {story.clientType.split(',')[0]}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-red-600 uppercase tracking-wider block">SUPPORT FRICTION DIAGNOSED:</span>
                    <p className="text-xs text-stone-700 leading-normal font-medium">
                      "{story.challenge}"
                    </p>
                  </div>

                  <div className="pl-3 border-l-2 border-[#2D6BFF]/40">
                    <span className="text-[10px] font-mono text-[#2D6BFF] uppercase tracking-wider block">CLEARLINE STRUCTURAL INTERVENTION:</span>
                    <p className="text-xs text-[#555555] leading-normal font-sans">
                      {story.intervention}
                    </p>
                  </div>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-sm font-semibold font-mono">
                      <span>✓ RESULT:</span>
                      <span>{story.result}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex justify-between items-center text-xs text-stone-500">
            <span>Want to run ticket calculations for your team?</span>
            <button 
              onClick={scrollToIntake}
              className="font-semibold text-[#2D6BFF] hover:underline flex items-center gap-1"
            >
              <span>Get custom impact formula</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
