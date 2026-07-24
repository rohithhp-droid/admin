import React, { useState } from 'react';
import { KeyRound, ArrowLeft, Mail, CheckCircle2 } from 'lucide-react';
import { ScreenType } from '../../types';

interface ForgotPasswordViewProps {
  onNavigate: (screen: ScreenType) => void;
}

export const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] flex items-center justify-center p-6 text-[#0b1c30]">
      <div className="bg-white p-8 rounded-2xl border border-[#e2e8f0] shadow-xl w-full max-w-md text-center">
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
          style={{ 
            backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))',
            color: 'var(--brand-primary, #2563eb)'
          }}
        >
          <KeyRound className="w-6 h-6" />
        </div>

        <h1 className="text-xl font-bold tracking-tight text-[#0b1c30] mb-1">
          Forgot password?
        </h1>
        <p className="text-xs text-slate-500 mb-6">
          No worries, we'll send you reset instructions to your email address.
        </p>

        {submitted ? (
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-800 text-xs font-medium flex flex-col items-center gap-2 mb-6">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <p>Reset link sent to <span className="font-bold">{email}</span>!</p>
            <p className="text-[11px] text-emerald-600">Please check your inbox or spam folder.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left mb-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-2.5 border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full text-white font-semibold text-xs py-3 rounded-lg shadow-md transition-all cursor-pointer"
              style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
            >
              Send Reset Link
            </button>
          </form>
        )}

        <button
          onClick={() => onNavigate('login')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#0b1c30] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to login</span>
        </button>
      </div>
    </div>
  );
};
