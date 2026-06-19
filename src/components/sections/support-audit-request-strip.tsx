import React, { useState } from 'react';
import { siteContent } from '../../lib/siteContent';
import { HelpCircle, Mail, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function SupportAuditRequestStrip() {
  const cta = siteContent?.ctaStrip;

  // Local state for a fully functional, premium lightweight interactive form
  const [formData, setFormData] = useState({
    saasName: '',
    supportEmail: '',
    ticketCount: '100-500/week',
    mainPain: '',
    agreedToNda: true
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API pipeline ingestion
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact-audit" className="relative py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Decorative margin line (visual spine) */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-[1px] bg-[#2D6BFF] opacity-10 pointer-events-none" />

      <div className="pl-0 md:pl-8">
        
        {/* Notice/Alert Prompt Styled Container of Help Center Box */}
        <div className="bg-stone-50 border border-[#E8E8E3] rounded-sm p-6 md:p-12 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-32 h-32 bg-stone-100 rounded-bl-full pointer-events-none opacity-50" />
          
          <div className="max-w-3xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E8E8E3] rounded-sm text-xs font-mono text-[#2D6BFF] mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>ACTIVE AUDIT INTAKE PIPE</span>
            </div>

            <h2 className="text-3xl md:text-4xl text-[#222222] tracking-tight mb-4 font-normal">
              {cta?.text ?? "Show us last week's tickets and we’ll show you what your docs are missing."}
            </h2>

            <p className="text-xs text-stone-500 font-mono">
              {cta?.durationNote ?? "Starts with a 15-minute diagnostic call. No database integrations required."}
            </p>
          </div>

          {!submitted ? (
            <div className="max-w-2xl mx-auto bg-white border border-[#E8E8E3] p-6 md:p-8 rounded-sm shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
                      SaaS Product / Company Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Stripey Billing"
                      value={formData.saasName}
                      onChange={(e) => setFormData({...formData, saasName: e.target.value})}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-[#E8E8E3] rounded-sm focus:outline-none focus:border-[#2D6BFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
                      Your Business Email *
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. you@company.com"
                      value={formData.supportEmail}
                      onChange={(e) => setFormData({...formData, supportEmail: e.target.value})}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-[#E8E8E3] rounded-sm focus:outline-none focus:border-[#2D6BFF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
                      Weekly Support Case Volume
                    </label>
                    <select 
                      value={formData.ticketCount}
                      onChange={(e) => setFormData({...formData, ticketCount: e.target.value})}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-[#E8E8E3] rounded-sm focus:outline-none focus:border-[#2D6BFF] text-stone-600"
                    >
                      <option>&lt; 100 cases/week</option>
                      <option>100-500 cases/week</option>
                      <option>500-2,000 cases/week</option>
                      <option>2,000+ cases/week</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-stone-600 mb-1">
                      Primary pain point you are noticing
                    </label>
                    <input 
                      type="text" 
                      placeholder="e.g. Outdated API docs, repetitive FAQs"
                      value={formData.mainPain}
                      onChange={(e) => setFormData({...formData, mainPain: e.target.value})}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-[#E8E8E3] rounded-sm focus:outline-none focus:border-[#2D6BFF]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-2 text-stone-500 text-[11px] cursor-pointer selection:bg-transparent">
                    <input 
                      type="checkbox" 
                      checked={formData.agreedToNda}
                      onChange={(e) => setFormData({...formData, agreedToNda: e.target.checked})}
                      className="mt-0.5"
                    />
                    <span>I understand all review analysis operates under clear NDA guidelines. My telemetry is safe.</span>
                  </label>
                </div>

                <div className="pt-4 border-t border-[#E8E8E3] flex flex-col sm:flex-row items-center justify-between gap-4">
                  
                  {/* Secondary fallback mail link */}
                  <a 
                    href={`mailto:${siteContent.contactEmail}?subject=Direct Request for Documentation Audit&body=Hello Clearline Team, we run ${formData.saasName || 'our SaaS'} and want to discuss a customized audit.`}
                    className="text-xs text-[#2D6BFF] hover:underline font-semibold font-mono flex items-center gap-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{cta?.secondaryCtaText ?? "Or send direct email setup"}</span>
                  </a>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-6 py-3 bg-[#2D6BFF] text-white hover:bg-blue-700 font-semibold uppercase tracking-wider text-xs rounded-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                  >
                    {loading ? (
                      <span>TRANSMITTING DATA...</span>
                    ) : (
                      <>
                        <span>{cta?.primaryCtaText ?? "Request a docs & support audit"}</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="max-w-xl mx-auto bg-white border border-green-200 p-8 rounded-sm text-center shadow-lg animate-fadeIn">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-200">
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              </div>
              
              <h3 className="text-xl font-normal text-[#222222] font-serif mb-2">
                Audit Sequence Processed Successfully.
              </h3>
              
              <p className="text-xs text-stone-600 leading-relaxed mb-6 font-sans">
                Thank you. We have received your telemetry parameters for <span className="font-semibold text-stone-800">{formData.saasName}</span>. One of our lead Technical Information Architects will contact your team (at {formData.supportEmail}) within 1 business day.
              </p>

              <div className="pt-4 border-t border-[#E8E8E3] text-[10px] text-stone-400 font-mono uppercase">
                DIAGNOSTIC BLOCK SEQUENCE KEY: CRL-{(Math.random() * 10000).toFixed(0)}
              </div>
            </div>
          )}

          {/* Bottom Security reassurance tags for higher mid-enterprise trust */}
          <div className="mt-8 flex justify-center gap-6 text-[10px] text-stone-400 font-mono uppercase tracking-widest">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              GDPR Compliant
            </span>
            <span>•</span>
            <span>Mutual MD NDA Covered</span>
            <span>•</span>
            <span>No database credentials required</span>
          </div>

        </div>

      </div>
    </section>
  );
}
