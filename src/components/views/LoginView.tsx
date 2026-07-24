import React, { useState } from 'react';
import { Network, Eye, EyeOff, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScreenType, BrandGuidelines } from '../../types';

interface LoginViewProps {
  onLoginSuccess: () => void;
  onNavigate: (screen: ScreenType) => void;
  brandGuidelines?: BrandGuidelines;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onNavigate, brandGuidelines }) => {
  const [email, setEmail] = useState('alex.rivers@enterprise.io');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const brandName = brandGuidelines?.brandName || 'Customer Engagement Platform';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-[#f8f9ff] flex flex-col lg:flex-row text-slate-900 font-sans">
      {/* Left Column - Dark Brand Showcase */}
      <div 
        className="lg:w-1/2 text-white p-8 lg:p-16 flex flex-col justify-between relative overflow-hidden"
        style={{ backgroundColor: 'var(--brand-secondary, #0b1c30)' }}
      >
        {/* Top Brand Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            <Network className="w-6 h-6" />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            {brandName}
          </span>
        </div>


        {/* Center Headline & Visual Showcase */}
        <div className="my-12 relative z-10 max-w-lg">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Orchestrate meaningful customer journeys at scale.
          </h1>
          <p className="text-slate-400 text-sm mt-4 leading-relaxed">
            Real-time omnichannel dispatches, AI-driven workflows, and end-to-end campaign analytics built for high-performance teams.
          </p>

          {/* Interactive Preview Card */}
          <div className="mt-8 p-5 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-2xl">
            <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-800 text-slate-400">
              <span>Active WhatsApp Broadcast</span>
              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                98.4% Delivered
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold">Q3_Flash_Campaign</span>
              <span className="text-blue-400 font-mono">44.8K Sent</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-xs text-slate-500 relative z-10">
          Trusted by enterprise leaders worldwide.
        </div>
      </div>

      {/* Right Column - White Sign In Card */}
      <div className="lg:w-1/2 p-8 lg:p-16 flex items-center justify-center bg-white">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-[#0b1c30]">Welcome back</h2>
            <p className="text-xs text-slate-500 mt-1">
              Please enter your details to sign in to your administrator portal.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full text-xs pl-9 pr-3 py-2.5 border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none text-slate-900 font-medium"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-xs font-semibold hover:underline"
                  style={{ color: 'var(--brand-primary, #2563eb)' }}
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full text-xs pl-9 pr-9 py-2.5 border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-blue-200 outline-none text-slate-900 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-brand-primary focus:ring-brand-primary"
              />
              <label htmlFor="remember" className="text-xs text-slate-600 cursor-pointer">
                Remember for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full text-white font-semibold text-xs py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Social Logins */}
            <div className="my-4 flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-200"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Or continue with</span>
              <div className="flex-1 h-px bg-slate-200"></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onLoginSuccess}
                className="py-2.5 px-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={onLoginSuccess}
                className="py-2.5 px-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <span>Microsoft</span>
              </button>
            </div>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500">
            Need Help?{' '}
            <button
              onClick={() => alert("Contact support at support@engagementplatform.io")}
              className="font-semibold text-[#2563eb] hover:underline"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
