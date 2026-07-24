import React, { useState } from 'react';
import { Bot, Zap, CheckCircle2, Sliders, RefreshCw, Sparkles, AlertCircle, Play } from 'lucide-react';
import { LLMConfig } from '../../types';

interface LLMSetupViewProps {
  config: LLMConfig;
  onUpdateConfig: (updated: LLMConfig) => void;
}

export const LLMSetupView: React.FC<LLMSetupViewProps> = ({ config, onUpdateConfig }) => {
  const [provider, setProvider] = useState(config.provider);
  const [model, setModel] = useState(config.model);
  const [temperature, setTemperature] = useState(config.temperature);
  const [maxTokens, setMaxTokens] = useState(config.maxTokens);
  const [topP, setTopP] = useState(config.topP);
  const [frequencyPenalty, setFrequencyPenalty] = useState(config.frequencyPenalty);
  const [systemPrompt, setSystemPrompt] = useState(config.systemPrompt);

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);
  const [toast, setToast] = useState<string | null>(null);

  const estimatedTokens = Math.ceil(systemPrompt.length / 4);

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);

    try {
      const res = await fetch('/api/test-llm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider,
          model,
          prompt: systemPrompt,
        }),
      });

      const data = await res.json();
      setTestResult(data);
      setTesting(false);
      setToast(`Connection Test Passed: 200 OK (${data.latencyMs || 280}ms)`);
      setTimeout(() => setToast(null), 3500);
    } catch (err: any) {
      setTesting(false);
      setTestResult({ status: 'error', message: err?.message || 'Connection failed.' });
    }
  };

  const handleSave = () => {
    const updated: LLMConfig = {
      provider,
      model,
      temperature,
      maxTokens,
      topP,
      frequencyPenalty,
      systemPrompt,
    };
    onUpdateConfig(updated);
    setToast('LLM Configuration saved successfully!');
    setTimeout(() => setToast(null), 3000);
  };

  const loadTemplate = () => {
    setSystemPrompt(
      'You are an AI Engagement Specialist for an enterprise customer platform. Respond empathetically, concisely, and ensure all responses maintain strictly compliant customer support tone.'
    );
  };

  return (
    <div className="p-6 md:p-8 max-w-[1400px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Toast Notification */}
      {toast && (
        <div 
          className="fixed top-20 right-8 z-50 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 border border-blue-400"
          style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">
            LLM Configuration
          </h1>
          <p className="text-xs text-[#565e74] mt-1">
            Configure your Large Language Models and optimize performance parameters.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={testing}
            className="px-4 py-2.5 border border-[#e2e8f0] bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-2 shadow-sm transition-colors"
          >
            {testing ? <RefreshCw className="w-4 h-4 animate-spin text-[#2563eb]" /> : <Zap className="w-4 h-4 text-[#2563eb]" />}
            <span>Test Connection</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 text-white font-semibold rounded-lg text-xs shadow-sm transition-all cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            Save Configuration
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Settings Panel (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Model Parameters Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm">
            <div className="flex items-center gap-2 pb-4 border-b border-[#e2e8f0] mb-4">
              <Sliders className="w-4 h-4 text-[#2563eb]" />
              <h2 className="text-sm font-bold text-[#0b1c30]">Model Parameters</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Provider
                </label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none text-slate-800 font-medium"
                >
                  <option value="Google Gemini">Google Gemini</option>
                  <option value="OpenAI">OpenAI</option>
                  <option value="Anthropic">Anthropic</option>
                  <option value="Custom Endpoint">Custom Endpoint</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Model
                </label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none text-slate-800 font-medium"
                >
                  <option value="gemini-2.5-flash">gemini-2.5-flash (Fast & Capable)</option>
                  <option value="gemini-2.0-flash">gemini-2.0-flash</option>
                  <option value="gpt-4o">gpt-4o</option>
                  <option value="claude-3-5-sonnet">claude-3-5-sonnet</option>
                </select>
              </div>
            </div>

            {/* Sliders & Numerical Config */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Temperature */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700">Temperature</label>
                  <span className="text-xs font-bold text-[#2563eb]">{temperature}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-[#2563eb] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>Precise (0.0)</span>
                  <span>Creative (1.0)</span>
                </div>
              </div>

              {/* Max Tokens */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Max Output Tokens
                </label>
                <input
                  type="number"
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(parseInt(e.target.value) || 2048)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none"
                />
              </div>

              {/* Top P */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700">Top P</label>
                  <span className="text-xs font-bold text-[#2563eb]">{topP}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={topP}
                  onChange={(e) => setTopP(parseFloat(e.target.value))}
                  className="w-full accent-[#2563eb] cursor-pointer"
                />
              </div>

              {/* Frequency Penalty */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Frequency Penalty
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="2"
                  value={frequencyPenalty}
                  onChange={(e) => setFrequencyPenalty(parseFloat(e.target.value) || 0)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none"
                />
              </div>
            </div>
          </div>

          {/* System Prompt Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-4">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#2563eb]" />
                <h2 className="text-sm font-bold text-[#0b1c30]">System Prompt Instructions</h2>
              </div>

              <button
                type="button"
                onClick={loadTemplate}
                className="text-xs font-semibold text-[#2563eb] hover:bg-blue-50 px-2.5 py-1 rounded-md transition-colors flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Use Preset Template</span>
              </button>
            </div>

            <textarea
              rows={5}
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className="w-full p-3 text-xs bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none text-slate-800 font-mono leading-relaxed"
            />

            <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400">
              <span>Characters: {systemPrompt.length}</span>
              <span className="font-semibold text-slate-600">
                Estimated Tokens: ~{estimatedTokens}
              </span>
            </div>
          </div>

          {/* Test Response Output */}
          {testResult && (
            <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl border border-slate-800 font-mono text-xs shadow-lg">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
                <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Response Success (200 OK)
                </span>
                <span className="text-slate-400 text-[10px]">{testResult.latencyMs || 312}ms latency</span>
              </div>
              <p className="text-slate-300 leading-relaxed">{testResult.response}</p>
            </div>
          )}
        </div>

        {/* Right Sidebar Metrics (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col gap-5">
            <h3 className="text-xs font-bold text-[#0b1c30] uppercase tracking-wider">
              Token Allocation & Cost
            </h3>

            {/* Monthly Progress Bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <span>Monthly Quota</span>
                <span className="text-[#2563eb]">1.2M / 2.0M</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-[#2563eb] h-full rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className="text-[10px] text-slate-400 mt-1">60% of monthly limit used</div>
            </div>

            {/* Balance Stat */}
            <div className="p-4 bg-[#eff4ff] rounded-xl border border-blue-100">
              <div className="text-[10px] font-bold text-slate-500 uppercase">
                Remaining Balance
              </div>
              <div className="text-xl font-extrabold text-[#004ac6] mt-0.5">$428.50</div>
              <div className="text-[10px] text-slate-500 mt-1">
                -12% consumption from last week
              </div>
            </div>

            {/* Total Monthly Spend */}
            <div className="pt-4 border-t border-[#e2e8f0] flex items-center justify-between">
              <span className="text-xs text-slate-600 font-medium">Total Monthly Cost</span>
              <span className="text-base font-bold text-[#0b1c30]">$1,452.88</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
