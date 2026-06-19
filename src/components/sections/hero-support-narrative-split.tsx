import React from 'react';
import { siteContent } from '../../lib/siteContent';
import { BookOpen, Search, ArrowRight, HelpCircle } from 'lucide-react';

export default function HeroSupportNarrativeSplit() {
  const hero = siteContent?.hero;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pb-32 px-4 md:px-8 max-w-7xl mx-auto border-b border-[#E8E8E3]">
      {/* Decorative Margin Guideline (Visual Hook) */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-[#2D6BFF] opacity-10 pointer-events-none" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column Content */}
        <div className="lg:col-span-7 flex flex-col justify-center pl-0 md:pl-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E8E8E3] rounded-sm text-xs font-semibold tracking-wider text-[#2D6BFF] uppercase mb-6 self-start">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F0C36C]" />
            {hero?.badge ?? 'DOCUMENTATION REVOLUTION'}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-[#222222] tracking-tight leading-[1.08] mb-6">
            {hero?.headline ?? 'Docs that quietly close your support tickets.'}
          </h1>

          <p className="text-lg md:text-xl text-[#555555] font-light leading-relaxed mb-6 font-sans">
            {hero?.subheadline ?? 'We redesign your knowledge base, API reference, and in-app help so customers find answers before they ever hit ‘Contact support’.'}
          </p>

          <p className="text-sm md:text-base text-[#555555] leading-relaxed mb-8 border-l-2 border-[#2D6BFF] pl-4 italic">
            {hero?.painParagraph ?? 'Most support backlogs are full because documentation is scattered. We fix that.'}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
            <button
              onClick={() => scrollToSection('contact-audit')}
              className="px-6 py-3.5 bg-[#2D6BFF] text-white hover:bg-blue-700 transition-colors font-medium rounded-sm text-center text-sm shadow-sm flex items-center justify-center gap-2"
            >
              <span>{hero?.primaryCtaText ?? 'Book a documentation audit'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('before-after-gallery')}
              className="px-6 py-3.5 bg-white text-[#222222] border border-[#E8E8E3] hover:border-gray-400 transition-colors font-medium rounded-sm text-center text-sm flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4 text-[#2D6BFF]" />
              <span className="border-b border-[#F0C36C]">{hero?.secondaryCtaText ?? 'See how we clean up docs'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-500">
            <HelpCircle className="w-4 h-4 text-[#F0C36C]" />
            <span>{hero?.trustNote ?? 'Built for growing B2B SaaS teams.'}</span>
          </div>
        </div>

        {/* Right column Visuals (Messy vs. Clean Workspace storyboard with timeline aesthetic) */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0">
          <div className="border border-[#E8E8E3] bg-white p-4 md:p-6 rounded-sm shadow-sm relative">
            <div className="absolute top-0 right-12 transform -translate-y-1/2 bg-[#F0C36C] text-[#222222] font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 rounded border border-[#E8E8E3]">
              DIAGNOSTIC VIEW
            </div>
            
            {/* Split visuals */}
            <div className="space-y-6">
              {/* BEFORE */}
              <div className="relative group overflow-hidden border border-[#E8E8E3] rounded-sm p-3 bg-[#FBFBFA]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-mono tracking-wider font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded">
                    {hero?.beforeLabel ?? 'BEFORE'}
                  </span>
                  <span className="text-[10px] text-stone-400 font-mono">Unstructured Stack</span>
                </div>
                <div className="grid grid-cols-3 gap-2 items-center">
                  <img
                    className="col-span-1 h-16 w-full object-cover rounded-sm border border-stone-200 filter grayscale"
                    src={hero?.beforeImage ?? 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400'}
                    alt="Messy workplace"
                  />
                  <div className="col-span-2 text-xs text-stone-500">
                    <p className="font-medium text-stone-700 leading-tight">Repeated generic articles</p>
                    <p className="text-[11px] mt-1 line-clamp-2">{hero?.beforeText ?? 'Long blocks of text trigger user drop-off.'}</p>
                  </div>
                </div>
              </div>

              {/* Connected arrow system */}
              <div className="flex justify-center items-center py-1">
                <div className="h-8 w-[1px] bg-dashed border-l border-dashed border-[#2D6BFF]/40 relative">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-[10px] px-2 text-[#2D6BFF] font-mono uppercase tracking-widest border border-[#E8E8E3] rounded-full scale-90">
                    Clearline Overhaul
                  </div>
                </div>
              </div>

              {/* AFTER */}
              <div className="relative group overflow-hidden border border-[#2D6BFF]/30 rounded-sm p-4 bg-white shadow-sm ring-1 ring-[#2D6BFF]/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-mono tracking-wider font-semibold text-[#2D6BFF] bg-blue-50 px-2 py-0.5 rounded">
                    {hero?.afterLabel ?? 'AFTER'}
                  </span>
                  <span className="text-[10px] text-green-600 font-mono">Documentation-As-A-Service</span>
                </div>
                <div className="grid grid-cols-3 gap-3 items-center">
                  <img
                    className="col-span-1 h-20 w-full object-cover rounded-sm border border-blue-100"
                    src={hero?.afterImage ?? 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400'}
                    alt="Structured online help center interface with clear index navigation"
                  />
                  <div className="col-span-2 text-xs text-[#222222]">
                    <p className="font-semibold text-[#2D6BFF] leading-tight flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      Self-Service Enabled
                    </p>
                    <p className="text-[11px] mt-1 text-[#555555] font-light leading-normal">{hero?.afterText ?? 'Instant answer blocks and clear index navigation.'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom bracket-like annotation */}
            <div className="mt-4 pt-3 border-t border-[#E8E8E3] flex justify-between items-center text-[11px] text-stone-400 font-mono">
              <span>DESIGNATION: CL-DOC-SYS</span>
              <span className="text-[#222222]">OUTPUT ID: KB-7719</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
