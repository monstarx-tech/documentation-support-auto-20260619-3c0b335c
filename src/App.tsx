import React, { useState } from 'react';
import { siteContent } from './lib/siteContent';
import HeroSupportNarrativeSplit from './components/sections/hero-support-narrative-split';
import SupportFrictionDiagnosticSteps from './components/sections/support-friction-diagnostic-steps';
import MethodologyIaGrid from './components/sections/methodology-ia-grid';
import KnowledgeBaseBeforeAfterGallery from './components/sections/knowledge-base-before-after-gallery';
import ServiceModesSupportMenu from './components/sections/service-modes-support-menu';
import MetricsAndStorySnippets from './components/sections/metrics-and-story-snippets';
import SupportAuditRequestStrip from './components/sections/support-audit-request-strip';

import { Menu, X, BookOpen, Compass, Search, HelpCircle, ArrowRight, ShieldCheck, Milestone } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F4] text-[#222222] font-sans selection:bg-[#F0C36C]/40 selection:text-[#222222]">
      
      {/* Persistant Global Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#F7F7F4]/90 backdrop-blur-md border-b border-[#E8E8E3]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand Brandmark */}
          <div 
            onClick={() => scrollTo('root')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-sm bg-[#2D6BFF] flex items-center justify-center text-white font-serif font-bold text-sm">
              C
            </div>
            <div>
              <span className="font-serif text-base font-semibold tracking-tight text-[#222222] group-hover:text-[#2D6BFF] transition-colors block">
                {siteContent.brandName}
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#555555] uppercase block -mt-1">
                SUPPORT NATIVE DOCS
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-wider uppercase font-semibold text-stone-600">
            <button onClick={() => scrollTo('diagnostic-flow')} className="hover:text-[#2D6BFF] transition-colors py-2">
              Diagnostic
            </button>
            <span className="text-stone-300">/</span>
            <button onClick={() => scrollTo('methodology-framework')} className="hover:text-[#2D6BFF] transition-colors py-2">
              Framework
            </button>
            <span className="text-stone-300">/</span>
            <button onClick={() => scrollTo('before-after-gallery')} className="hover:text-[#2D6BFF] transition-colors py-2">
              Gallery & Proof
            </button>
            <span className="text-stone-300">/</span>
            <button onClick={() => scrollTo('engagement-menu')} className="hover:text-[#2D6BFF] transition-colors py-2">
              Service Modes
            </button>
            <span className="text-stone-300">/</span>
            <button onClick={() => scrollTo('outcomes-evidence')} className="hover:text-[#2D6BFF] transition-colors py-2">
              Metrics
            </button>
          </nav>

          {/* Header Action Button */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href={`mailto:${siteContent.contactEmail}`}
              className="text-xs font-mono font-semibold text-stone-600 hover:text-[#222222]"
            >
              {siteContent.contactEmail}
            </a>
            <button
              onClick={() => scrollTo('contact-audit')}
              className="px-4 py-2 bg-[#2D6BFF] hover:bg-blue-700 text-white transition-colors text-xs font-mono font-semibold uppercase tracking-wider rounded-sm shadow-sm"
            >
              Get Free Audit
            </button>
          </div>

          {/* Mobile Hamburguer trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#222222] hover:text-[#2D6BFF]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F7F7F4] border-b border-[#E8E8E3] animate-fadeIn">
            <div className="px-6 py-6 space-y-4 flex flex-col font-mono text-sm tracking-wider uppercase">
              <button 
                onClick={() => scrollTo('diagnostic-flow')} 
                className="text-left py-2 hover:text-[#2D6BFF] border-b border-[#E8E8E3]"
              >
                Diagnostic Steps
              </button>
              <button 
                onClick={() => scrollTo('methodology-framework')} 
                className="text-left py-2 hover:text-[#2D6BFF] border-b border-[#E8E8E3]"
              >
                Our Framework
              </button>
              <button 
                onClick={() => scrollTo('before-after-gallery')} 
                className="text-left py-2 hover:text-[#2D6BFF] border-b border-[#E8E8E3]"
              >
                Before/After Gallery
              </button>
              <button 
                onClick={() => scrollTo('engagement-menu')} 
                className="text-left py-2 hover:text-[#2D6BFF] border-b border-[#E8E8E3]"
              >
                Service Modes
              </button>
              <button 
                onClick={() => scrollTo('outcomes-evidence')} 
                className="text-left py-2 hover:text-[#2D6BFF] border-b border-[#E8E8E3]"
              >
                Metrics & Proofs
              </button>

              <div className="pt-4 flex flex-col gap-4">
                <a 
                  href={`mailto:${siteContent.contactEmail}`}
                  className="text-xs text-stone-500 lowercase font-sans text-center"
                >
                  Direct email support: {siteContent.contactEmail}
                </a>
                <button
                  onClick={() => scrollTo('contact-audit')}
                  className="w-full py-3 bg-[#2D6BFF] text-white text-xs font-mono font-bold uppercase tracking-widest rounded-sm shadow-sm"
                >
                  Book Free Audit
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Structural Section Sequence */}
      <main className="pt-16 pb-12">
        {/* Narrative Intro Hero Segment */}
        <HeroSupportNarrativeSplit />

        {/* Diagnostic Steppers */}
        <SupportFrictionDiagnosticSteps />

        {/* System Framework Map */}
        <MethodologyIaGrid />

        {/* Visual Transformations Showcase */}
        <KnowledgeBaseBeforeAfterGallery />

        {/* Pricing/Service Mode Stack */}
        <ServiceModesSupportMenu />

        {/* Hard data and client story notebooks */}
        <MetricsAndStorySnippets />

        {/* Closing Audit intake strip */}
        <SupportAuditRequestStrip />
      </main>

      {/* High-trust professional documentation footer */}
      <footer className="bg-stone-900 text-stone-400 py-16 px-4 md:px-8 border-t border-stone-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-sm bg-[#2D6BFF] flex items-center justify-center text-white font-serif font-bold text-sm">
                C
              </div>
              <span className="font-serif text-lg font-semibold tracking-tight text-white">
                {siteContent.brandName}
              </span>
            </div>
            
            <p className="text-xs text-stone-400 font-sans leading-relaxed max-w-sm">
              {siteContent.description}
            </p>
            
            <div className="pt-2 text-stone-500 text-[10px] uppercase font-mono">
              SYSTEM REVISION: 24.11 • AMSTERDAM HQ
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-stone-300 font-mono text-xs uppercase tracking-widest font-semibold">
              Primary Capability Layers
            </h4>
            <ul className="space-y-2 text-xs">
              <li>• Help Center Taxonomy Refinement</li>
              <li>• Dual-Pane API Developer Guidelines</li>
              <li>• In-Product Alert Context Snippets</li>
              <li>• Support Backlog Ticket-to-Doc Analytics</li>
              <li>• Release Sync Continuity</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-stone-300 font-mono text-xs uppercase tracking-widest font-semibold">
              Contact Channels
            </h4>
            <p className="text-xs leading-normal">
              Amsterdam office serving B2B SaaS teams remote-first across European & US Eastern time zones.
            </p>
            <a 
              href={`mailto:${siteContent.contactEmail}`}
              className="block text-xs font-mono font-semibold text-[#2D6BFF] hover:underline"
            >
              {siteContent.contactEmail}
            </a>
          </div>

          <div className="md:col-span-2 space-y-4 text-xs font-mono">
            <div className="border border-stone-800 p-4 rounded-sm bg-stone-950/40">
              <span className="block text-[#F0C36C] font-semibold text-[10px] tracking-widest uppercase mb-1">
                NDA METRIC SAFEGUARD
              </span>
              <p className="text-[11px] text-stone-500 leading-relaxed font-sans">
                Confidential telemetry, architecture layouts, and client ticketing datasets are secured by default.
              </p>
            </div>
          </div>

        </div>

        {/* Base copyright sub-footer */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500">
          <span>&copy; {new Date().getFullYear()} {siteContent.brandName}. All rights and codebases reserved.</span>
          <div className="flex gap-4 mt-4 sm:mt-0 font-mono">
            <span>MUTUAL NDA SYSTEM</span>
            <span>•</span>
            <span>TERMS OF ENGAGEMENT</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
