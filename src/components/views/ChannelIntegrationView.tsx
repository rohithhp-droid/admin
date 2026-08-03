import React, { useState, useEffect } from 'react';
import { Share2, CheckCircle2, Copy, Eye, EyeOff, RefreshCw, Zap, Unlink, Check } from 'lucide-react';
import { ChannelConfig } from '../../types';

interface ChannelIntegrationViewProps {
  channels: ChannelConfig;
  onUpdateChannels: (updated: ChannelConfig) => void;
}

export const ChannelIntegrationView: React.FC<ChannelIntegrationViewProps> = ({
  channels,
  onUpdateChannels,
}) => {
  const [waConfig, setWaConfig] = useState(channels.whatsapp);
  const [igConfig, setIgConfig] = useState(channels.instagram);
  const [showWaToken, setShowWaToken] = useState(false);
  const [showIgToken, setShowIgToken] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [testingWa, setTestingWa] = useState(false);
  const [testingIg, setTestingIg] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setIgConfig(channels.instagram);
  }, [channels.instagram]);

  const updateIgConfig = (changes: Partial<typeof igConfig>) => {
    const updatedChannels = {
      ...channels,
      instagram: {
        ...igConfig,
        ...changes,
      },
    };
    setIgConfig(updatedChannels.instagram);
    onUpdateChannels(updatedChannels);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const testWaConnection = () => {
    setTestingWa(true);
    setTimeout(() => {
      setTestingWa(false);
      setToast('WhatsApp Business API connection verified: 200 OK (Latency 142ms)');
      setTimeout(() => setToast(null), 3500);
    }, 1200);
  };

  const testIgConnection = () => {
    setTestingIg(true);
    setTimeout(() => {
      setTestingIg(false);
      setToast('Instagram Graph API connection verified: 200 OK');
      setTimeout(() => setToast(null), 3500);
    }, 1200);
  };

  const toggleIgConnect = () => {
    const updated = {
      ...channels,
      instagram: {
        ...igConfig,
        connected: !igConfig.connected,
        instagramAccountId: !igConfig.connected ? 'IG_882910248' : '',
        facebookAppId: !igConfig.connected ? 'FB_APP_1290384' : '',
        accessToken: !igConfig.connected ? 'EAAx...sec_tok' : '',
      },
    };
    setIgConfig(updated.instagram);
    onUpdateChannels(updated);
  };

  return (
    <div className="p-6 md:p-8 max-w-[1400px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Toast Notification */}
      {toast && (
        <div 
          className="fixed top-20 right-8 z-50 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2"
          style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">
          Channel Integration
        </h1>
        <p className="text-xs text-[#565e74] mt-1">
          Manage your communication pipelines and social media API connections.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WhatsApp Business Card */}
        <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-lg">
                  WA
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#0b1c30]">WhatsApp Business</h2>
                  <div className="text-[11px] text-slate-500">v2.42 API Standard</div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                Connected
              </span>
            </div>

            <div className="flex flex-col gap-3.5 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Business Account ID
                </label>
                <div className="flex items-center gap-2 bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0]">
                  <input
                    type="text"
                    readOnly
                    value={waConfig.businessAccountId}
                    className="w-full bg-transparent text-slate-800 font-mono text-xs outline-none"
                  />
                  <button
                    onClick={() => copyToClipboard(waConfig.businessAccountId, 'wa_acc')}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {copiedField === 'wa_acc' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Phone Number ID
                </label>
                <div className="flex items-center gap-2 bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0]">
                  <input
                    type="text"
                    readOnly
                    value={waConfig.phoneNumberId}
                    className="w-full bg-transparent text-slate-800 font-mono text-xs outline-none"
                  />
                  <button
                    onClick={() => copyToClipboard(waConfig.phoneNumberId, 'wa_pn')}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {copiedField === 'wa_pn' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Access Token
                </label>
                <div className="flex items-center gap-2 bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0]">
                  <input
                    type={showWaToken ? 'text' : 'password'}
                    readOnly
                    value={waConfig.accessToken}
                    className="w-full bg-transparent text-slate-800 font-mono text-xs outline-none"
                  />
                  <button
                    onClick={() => setShowWaToken(!showWaToken)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    {showWaToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Read-only Webhook URL
                </label>
                <div className="bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] font-mono text-slate-600 text-[11px] truncate">
                  {waConfig.webhookUrl}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Verify Token
                </label>
                <div className="bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] font-mono text-slate-600 text-[11px]">
                  {waConfig.verifyToken}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#e2e8f0] flex items-center justify-between">
            <button
              onClick={() => alert("Reconnected WhatsApp Business session.")}
              className="px-4 py-2 bg-white border border-[#e2e8f0] text-slate-700 hover:bg-slate-50 font-semibold rounded-lg text-xs"
            >
              Reconnect
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={testWaConnection}
                disabled={testingWa}
                className="px-4 py-2 bg-[#2563eb] hover:bg-[#004ac6] text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 shadow-sm"
              >
                {testingWa ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
                <span>Test Connection</span>
              </button>
            </div>
          </div>
        </div>

        {/* Instagram Business Card */}
        <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#e2e8f0] mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-600 flex items-center justify-center font-bold text-lg">
                  IG
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#0b1c30]">Instagram Business</h2>
                  <div className="text-[11px] text-slate-500">Graph API v18.0</div>
                </div>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                  igConfig.connected
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    igConfig.connected ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}
                ></span>
                {igConfig.connected ? 'Connected' : 'Not Connected'}
              </span>
            </div>

            <div className="flex flex-col gap-3.5 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Meta Business Account ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. MBA_10293847"
                  value={igConfig.metaBusinessAccountId}
                  onChange={(e) => updateIgConfig({ metaBusinessAccountId: e.target.value })}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Connected Facebook Page
                </label>
                <input
                  type="text"
                  placeholder="e.g. Zyvora Official"
                  value={igConfig.facebookPageId}
                  onChange={(e) => updateIgConfig({ facebookPageId: e.target.value })}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Instagram Business Account ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. IG_882910248"
                  value={igConfig.instagramAccountId}
                  onChange={(e) => updateIgConfig({ instagramAccountId: e.target.value })}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Facebook App ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. FB_APP_1290384"
                  value={igConfig.facebookAppId}
                  onChange={(e) => updateIgConfig({ facebookAppId: e.target.value })}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Access Token
                </label>
                <input
                  type={showIgToken ? 'text' : 'password'}
                  placeholder="Enter Graph API access token"
                  value={igConfig.accessToken}
                  onChange={(e) => updateIgConfig({ accessToken: e.target.value })}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Webhook URL
                </label>
                <div className="bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] font-mono text-slate-600 text-[11px] truncate">
                  {igConfig.webhookUrl}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Verify Token
                </label>
                <div className="bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] font-mono text-slate-600 text-[11px]">
                  {igConfig.verifyToken}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-[#0b1c30]">Instagram Settings</h3>
                <p className="text-[11px] text-slate-500 mt-1">
                  Manage auto-replies, default inbox routing messages, and daily send limits.
                </p>
              </div>
            </div>

            <div className="grid gap-4 text-xs">
              <label className="flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8f9ff] px-3 py-3">
                <input
                  type="checkbox"
                  checked={igConfig.autoReplyEnabled}
                  onChange={(e) => updateIgConfig({ autoReplyEnabled: e.target.checked })}
                  className="h-4 w-4 accent-[#2563eb]"
                />
                <span className="font-semibold text-slate-700">Auto-reply enabled</span>
              </label>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Default DM template
                </label>
                <textarea
                  value={igConfig.defaultDmTemplate}
                  onChange={(e) => updateIgConfig({ defaultDmTemplate: e.target.value })}
                  rows={3}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 text-xs resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Default follow message
                </label>
                <textarea
                  value={igConfig.defaultFollowMessage}
                  onChange={(e) => updateIgConfig({ defaultFollowMessage: e.target.value })}
                  rows={3}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 text-xs resize-none focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Daily messaging limit
                </label>
                <input
                  type="number"
                  min={0}
                  value={igConfig.dailyMessagingLimit}
                  onChange={(e) => updateIgConfig({ dailyMessagingLimit: Number(e.target.value) })}
                  className="w-full bg-[#f8f9ff] px-3 py-2 rounded-lg border border-[#e2e8f0] text-slate-800 font-mono text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <p className="text-[11px] text-slate-500 mt-1">Set the maximum outbound Instagram messages allowed per day.</p>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#e2e8f0] flex items-center justify-between">
            <button
              onClick={toggleIgConnect}
              className={`px-4 py-2 font-semibold rounded-lg text-xs shadow-sm ${
                igConfig.connected
                  ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                  : 'bg-[#2563eb] hover:bg-[#004ac6] text-white'
              }`}
            >
              {igConfig.connected ? 'Disconnect' : 'Connect Account'}
            </button>

            <button
              onClick={testIgConnection}
              disabled={testingIg || !igConfig.connected}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-1.5 disabled:opacity-50"
            >
              {testingIg ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
              <span>Test Connection</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
