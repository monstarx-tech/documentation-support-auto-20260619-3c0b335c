import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { ShieldAlert, ChevronRight, CheckCircle2, Ticket, HelpCircle } from 'lucide-react';

export default function SupportFrictionDiagnosticSteps() {
  const diagnostic = siteContent?.diagnostic;
  const steps = diagnostic?.steps ?? [];
  const summaryCard = diagnostic?.summaryCard;

  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="diagnostic-flow" className="relative py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto border-b border-[#E8E8E3]">
      {/* Decorative vertical manual margin line */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-[#2D6BFF] opacity-10 pointer-events-none" />

      <div className="pl-0 md:pl-8 mb-12 max-w-3xl">
        <div className="flex items-center gap-2 text-stone-500 text-xs font-mono tracking-widest uppercase mb-2">
          <span>MODULE 02 / TICKETING DIAGNOSTIC</span>
        </div>
        <h2 className="text-3xl md:text-4xl text-[#222222] font-normal tracking-tight mb-4">
          {diagnostic?.title ?? "Review Last Week's Tickets."}
        </h2>
        <p className="text-base md:text-lg text-[#555555] font-light font-sans">
          {diagnostic?.description ?? "Here's where your current docs are failing your support team and frustrating users."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pl-0 md:pl-8">
        
        {/* Left/Main Column: Day-by-Day Stepper */}
        <div className="lg:col-span-8 space-y-4">
          <div className="border border-[#E8E8E3] rounded-sm bg-white overflow-hidden shadow-sm">
            
            {/* Header of Stepper */}
            <div className="bg-stone-50 px-4 py-3 border-b border-[#E8E8E3] flex justify-between items-center text-xs font-mono text-stone-500">
              <span className="flex items-center gap-2">
                <Ticket className="w-3.5 h-3.5 text-[#2D6BFF]" />
                WEEKLY SUPPORT INCIDENT DIAGNOSTIC
              </span>
              <span>SELECT WEEKDAY TO DRILL DOWN</span>
            </div>

            {/* Stepper Tabs - Desktop */}
            <div className="hidden sm:grid grid-cols-5 border-b border-[#E8E8E3] bg-[#FBFBFA]">
              {steps.map((step, idx) => (
                <button
                  key={step.day}
                  onClick={() => setActiveStep(idx)}
                  className={`py-3.5 px-2 text-center text-xs font-semibold tracking-wider uppercase border-r border-[#E8E8E3] last:border-r-0 transition-all ${
                    activeStep === idx 
                      ? 'bg-white text-[#2D6BFF] border-b-2 border-b-[#2D6BFF]' 
                      : 'text-stone-500 hover:text-[#222222] hover:bg-stone-100'
                  }`}
                >
                  {step.day}
                </button>
              ))}
            </div>

            {/* Mobile Vertical Tabs Selector */}
            <div className="sm:hidden flex overflow-x-auto whitespace-nowrap bg-[#FBFBFA] border-b border-[#E8E8E3] p-1 gap-1">
              {steps.map((step, idx) => (
                <button
                  key={step.day}
                  onClick={() => setActiveStep(idx)}
                  className={`px-4 py-2 text-xs font-semibold uppercase rounded-sm border ${
                    activeStep === idx 
                      ? 'bg-[#2D6BFF]/10 text-[#2D6BFF] border-[#2D6BFF]' 
                      : 'border-transparent text-stone-500'
                  }`}
                >
                  {step.day}
                </button>
              ))}
            </div>

            {/* Active Card Details */}
            {steps[activeStep] && (
              <div className="p-6 md:p-8 animate-fadeIn">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs uppercase font-mono tracking-widest text-[#2D6BFF] font-bold">
                      {steps[activeStep].day} Problem Case
                    </span>
                    <h3 className="text-xl md:text-2xl text-[#222222] font-normal leading-tight mt-1 font-serif">
                      "{steps[activeStep].problem}"
                    </h3>
                  </div>

                  {/* Metric chip wrapped by bracket-like accents */}
                  <div className="inline-flex items-center gap-1.5 self-start md:self-center">
                    <span className="text-stone-400 font-serif font-light text-xl">[</span>
                    <span className="bg-[#2D6BFF]/10 text-[#2D6BFF] font-mono text-sm px-2.5 py-1 font-bold rounded">
                      {steps[activeStep].metric}
                    </span>
                    <span className="text-stone-400 font-serif font-light text-xl">]</span>
                  </div>
                </div>

                <div className="p-4 bg-amber-50/50 border-l-2 border-[#F0C36C] rounded-sm">
                  <span className="block text-[11px] font-mono text-amber-800 tracking-wider uppercase mb-1">
                    HOW THE DOCUMENTATION FAILED:
                  </span>
                  <p className="text-sm text-stone-700 font-medium">
                    {steps[activeStep].solutionHint}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E8E8E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-stone-400 font-mono">
                    DIAGNOSED BY CLEARLINE AUDIT FRAMEWORK
                  </span>
                  <button 
                    onClick={() => {
                      const next = (activeStep + 1) % steps.length;
                      setActiveStep(next);
                    }}
                    className="text-xs font-medium text-[#2D6BFF] hover:underline flex items-center gap-1 self-end"
                  >
                    <span>Analyze next day</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Inline Quick Stepper indicators */}
          <div className="flex justify-center gap-1.5 py-2">
            {steps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeStep === idx ? 'bg-[#2D6BFF] w-6' : 'bg-stone-300'
                }`}
                aria-label={`Go to step ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Diagnostic Checklist / Sidebar summary */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="border border-[#E8E8E3] bg-[#FBFBFA] p-6 rounded-sm relative">
            <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-[#2D6BFF] text-white font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded">
              VERIFIED CURE
            </div>

            <h4 className="text-base font-semibold text-[#222222] uppercase tracking-wider mb-4 border-b border-[#E8E8E3] pb-2 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#F0C36C]" />
              {summaryCard?.title ?? "The Common Thread"}
            </h4>

            <p className="text-xs text-stone-500 font-mono uppercase tracking-wider mb-4">
              {summaryCard?.triggersTitle ?? "You likely need structured docs as a system, if:"}
            </p>

            <ul className="space-y-3 mb-6">
              {(summaryCard?.triggers ?? []).map((trigger, i) => (
                <li key={i} className="text-xs text-[#555555] leading-relaxed flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2D6BFF] mt-0.5 shrink-0" />
                  <span>{trigger}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E8E8E3]">
              <p className="text-xs italic text-stone-600 leading-normal font-serif">
                "{summaryCard?.footerNote ?? "SaaS support shouldn't be an answering service for issues that can be solved by an elegant, scannable handbook."}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
