import React from 'react';
import { Network, Globe, HelpCircle, ArrowRight, ShieldCheck, Zap, BarChart3, ChevronRight } from 'lucide-react';
import { ScreenType, BrandGuidelines } from '../../types';

interface LandingViewProps {
  onNavigate: (screen: ScreenType) => void;
  brandGuidelines?: BrandGuidelines;
}

export const LandingView: React.FC<LandingViewProps> = ({ onNavigate, brandGuidelines }) => {
  const brandName = brandGuidelines?.brandName || 'Customer Engagement Platform';

  return (
    <div 
      className="min-h-screen text-slate-100 flex flex-col font-sans"
      style={{ backgroundColor: 'var(--brand-secondary, #0b1c30)' }}
    >
      {/* Top Header Bar */}
      <header 
        className="h-20 border-b border-slate-800/80 px-6 lg:px-12 flex items-center justify-between sticky top-0 backdrop-blur-md z-30"
        style={{ backgroundColor: 'var(--brand-secondary, #0b1c30)' }}
      >
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            <Network className="w-6 h-6" />
          </div>
          <div>
            <span className="font-extrabold text-lg text-white tracking-tight">
              {brandName}
            </span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
          <a href="#resources" className="hover:text-white transition-colors">Resources</a>
          <a href="#enterprise" className="hover:text-white transition-colors">Enterprise</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-400 hover:text-white transition-colors hidden sm:block">
            <Globe className="w-5 h-5" />
          </button>
          <button className="p-2 text-slate-400 hover:text-white transition-colors hidden sm:block">
            <HelpCircle className="w-5 h-5" />
          </button>
          <button
            onClick={() => onNavigate('login')}
            className="text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-lg transition-all cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            Sign In
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-16 pb-24 text-center max-w-6xl mx-auto">
        <div 
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold mb-6"
          style={{ 
            backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.15))',
            borderColor: 'var(--brand-primary-border, rgba(37, 99, 235, 0.3))',
            color: 'var(--brand-primary, #3b82f6)' 
          }}
        >
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--brand-primary, #3b82f6)' }}></span>
          <span>Next-Gen Omnichannel Infrastructure</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight max-w-4xl">
          Scale your customer relationships with precision.
        </h1>

        <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          The unified infrastructure for modern engagement. Automate interactions, personalize outreach, and build lasting loyalty with data-driven insights.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => onNavigate('login')}
            className="w-full sm:w-auto text-white font-semibold text-sm px-8 py-3.5 rounded-xl shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            <span>Sign In to Platform</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigate('login')}
            className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-sm px-8 py-3.5 rounded-xl transition-all"
          >
            Contact Administrator
          </button>
        </div>


        {/* Hero Card Preview with Floating Badges */}
        <div className="mt-16 w-full relative">
          {/* Floating Badge 1 */}
          <div className="absolute -top-6 left-6 sm:left-12 bg-emerald-500 text-white px-4 py-2 rounded-2xl shadow-xl text-xs font-bold border border-emerald-400 z-10 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>+24% Conversion Lift</span>
          </div>

          {/* Floating Badge 2 */}
          <div className="absolute -bottom-6 right-6 sm:right-12 bg-blue-600 text-white px-4 py-2 rounded-2xl shadow-xl text-xs font-bold border border-blue-400 z-10 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
            <span>New Engagement • Lead matched: Enterprise Tier</span>
          </div>

          <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 sm:p-10 shadow-2xl text-left overflow-hidden">
            <div className="flex items-center justify-between pb-6 border-b border-slate-800 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-slate-500 font-mono pl-2">https://admin.engagement.io/dashboard</span>
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Live Sync
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/50">
                <div className="text-xs text-slate-400 font-semibold uppercase">Total Messages Sent</div>
                <div className="text-3xl font-black text-white mt-2">1,248,920</div>
                <div className="text-xs text-emerald-400 font-semibold mt-1">+18.4% this month</div>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/50">
                <div className="text-xs text-slate-400 font-semibold uppercase">WhatsApp Read Rate</div>
                <div className="text-3xl font-black text-white mt-2">94.2%</div>
                <div className="text-xs text-emerald-400 font-semibold mt-1">Optimal Delivery</div>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/50">
                <div className="text-xs text-slate-400 font-semibold uppercase">AI Latency</div>
                <div className="text-3xl font-black text-white mt-2">320ms</div>
                <div className="text-xs text-blue-400 font-semibold mt-1">Gemini 2.5 Flash</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Logos */}
        <div className="mt-20 pt-10 border-t border-slate-800 w-full">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
            Trusted by modern enterprise teams
          </div>
          <div className="flex flex-wrap items-center justify-center gap-10 opacity-60 font-black tracking-widest text-sm text-slate-400">
            <span>FINTECH</span>
            <span>SAAS.LY</span>
            <span>MODERN_UI</span>
            <span>CORE_SYSTEMS</span>
          </div>
        </div>

        {/* 3 Bottom Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-left w-full">
          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
            <BarChart3 className="w-8 h-8 text-[#2563eb] mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Predictive Reach</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              AI-driven dispatch algorithms optimize message timing for maximum audience engagement.
            </p>
          </div>

          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
            <Zap className="w-8 h-8 text-[#2563eb] mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Dev-First APIs</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Robust WhatsApp v2.42 API webhooks and SDKs for instantaneous enterprise integration.
            </p>
          </div>

          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
            <ShieldCheck className="w-8 h-8 text-[#2563eb] mb-4" />
            <h3 className="text-base font-bold text-white mb-2">Enterprise Trust</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              SOC2 Type II compliance, role-based access control, and end-to-end encryption by default.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6 text-center text-xs text-slate-500">
        © 2024 Customer Engagement Platform Inc. All rights reserved.
      </footer>
    </div>
  );
};
