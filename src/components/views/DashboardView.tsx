import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Send, 
  Eye, 
  Edit3, 
  Copy, 
  Plus, 
  Filter, 
  RefreshCw,
  Zap,
  Check
} from 'lucide-react';
import { Broadcast } from '../../types';

interface DashboardViewProps {
  broadcasts: Broadcast[];
  onAddBroadcast: (broadcast: Broadcast) => void;
  onNavigate: (screen: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  broadcasts,
  onAddBroadcast,
  onNavigate,
}) => {
  const [showNewCampaignModal, setShowNewCampaignModal] = useState(false);
  const [campaignName, setCampaignName] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'ALL' | 'RUNNING' | 'COMPLETED' | 'SCHEDULED'>('ALL');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredBroadcasts = broadcasts.filter(b => {
    if (selectedStatusFilter === 'ALL') return true;
    return b.status === selectedStatusFilter;
  });

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaignName.trim()) return;

    const newB: Broadcast = {
      id: `b-${Date.now()}`,
      name: campaignName.trim().replace(/\s+/g, '_'),
      status: 'RUNNING',
      deliveryProgress: 15,
      sentCount: '5.0K',
      readCount: '3.8K',
      engagedPercent: 12,
      engagedCount: 600,
      repliesPercent: 2,
      repliesCount: 100,
      notOnWA: 10,
      failed: 2,
      blocked: 0,
      createdByName: 'Alex Rivers',
      createdDate: 'Just now',
    };

    onAddBroadcast(newB);
    setCampaignName('');
    setShowNewCampaignModal(false);
    triggerToast(`Broadcast campaign "${newB.name}" launched successfully!`);
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="p-6 md:p-8 flex flex-col gap-6 max-w-[1600px] mx-auto bg-[#0f172a] text-slate-100 min-h-screen">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-8 z-50 bg-[#2563eb] text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-blue-400 text-xs font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div 
            className="text-xs font-semibold tracking-wider uppercase mb-1 flex items-center gap-2"
            style={{ color: 'var(--brand-primary, #60a5fa)' }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Engagement Engine Live
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Welcome back, Admin. Here's what's happening today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-[11px] text-slate-400 flex items-center gap-1.5 bg-slate-800/80 px-3 py-2 rounded-lg border border-slate-700">
            <RefreshCw className="w-3.5 h-3.5 text-blue-400" style={{ color: 'var(--brand-primary, #60a5fa)' }} />
            <span>Last synced: 2 mins ago</span>
          </div>

          <button
            onClick={() => setShowNewCampaignModal(true)}
            className="text-white font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            <Plus className="w-4 h-4" />
            <span>Create Campaign</span>
          </button>
        </div>
      </div>

      {/* Top 5 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* TOTAL TEMPLATES */}
        <div className="bg-white/95 text-slate-800 p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
              <FileText className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              +12%
            </span>
          </div>
          <div className="mt-3">
            <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              Total Templates
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">1,248</div>
          </div>
        </div>

        {/* META APPROVED */}
        <div className="bg-white/95 text-slate-800 p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              +5%
            </span>
          </div>
          <div className="mt-3">
            <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              Meta Approved
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">842</div>
          </div>
        </div>

        {/* PENDING */}
        <div className="bg-white/95 text-slate-800 p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-amber-50 text-amber-600">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              -2%
            </span>
          </div>
          <div className="mt-3">
            <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              Pending
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">156</div>
          </div>
        </div>

        {/* REJECTED */}
        <div className="bg-white/95 text-slate-800 p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-rose-50 text-rose-600">
              <AlertCircle className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              +1%
            </span>
          </div>
          <div className="mt-3">
            <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              Rejected
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">42</div>
          </div>
        </div>

        {/* TOTAL CAMPAIGNS */}
        <div className="bg-white/95 text-slate-800 p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Send className="w-4 h-4" />
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              +18%
            </span>
          </div>
          <div className="mt-3">
            <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
              Total Campaigns
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-0.5">4,520</div>
          </div>
        </div>
      </div>

      {/* Middle Card - LLM Usage Analysis */}
      <div className="bg-white text-slate-800 rounded-2xl p-6 border border-slate-200 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">LLM Usage Analysis</h2>
            <p className="text-xs text-slate-500">
              Real-time token consumption and cost optimization
            </p>
          </div>
          <button
            onClick={() => onNavigate('llm-setup')}
            className="bg-blue-50 hover:bg-blue-100 text-[#004ac6] font-semibold text-xs px-4 py-2 rounded-lg transition-colors border border-blue-200 self-start sm:self-auto cursor-pointer"
          >
            Purchase More Credits / Configure
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
          {/* Donut Progress Ring */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 border-r border-slate-100">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-100"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-blue-600"
                  strokeDasharray="70, 100"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center text-center">
                <span className="text-xl font-black text-slate-900">70%</span>
                <span className="text-[10px] text-slate-500 font-medium">Tokens Used</span>
              </div>
            </div>
            <div className="mt-3 text-xs font-semibold text-slate-600">
              8.4M / 12M available
            </div>
          </div>

          {/* Key Metrics */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 border-r border-slate-100 pr-4">
            <div className="p-3 bg-slate-50 rounded-xl">
              <div className="text-[10px] font-semibold text-slate-400 uppercase">Monthly Spend</div>
              <div className="text-lg font-bold text-slate-900 mt-1">$1,240.00</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl">
              <div className="text-[10px] font-semibold text-slate-400 uppercase">Cost Today</div>
              <div className="text-lg font-bold text-slate-900 mt-1">$45.12</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl col-span-2">
              <div className="text-[10px] font-semibold text-slate-400 uppercase">Avg Latency</div>
              <div className="text-lg font-bold text-slate-900 mt-1 flex items-center gap-2">
                <span>320ms</span>
                <span className="text-xs text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-md font-medium">
                  Optimal
                </span>
              </div>
            </div>
          </div>

          {/* Weekly Consumption Bar Visualizer */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <div className="text-xs font-semibold text-slate-700 mb-1">
              7-Day Usage Trend
            </div>
            <div className="flex items-end gap-2 h-28 pt-2">
              {[40, 65, 50, 85, 70, 30, 45].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className={`w-full rounded-t-md transition-all ${
                      idx === 3 ? 'bg-blue-600' : 'bg-blue-200 hover:bg-blue-300'
                    }`}
                    style={{ height: `${val}%` }}
                  ></div>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][idx]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle WhatsApp Metrics Pill Row (9 Items) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2 text-slate-800">
        {[
          { label: 'Recipients', val: '120K', change: '+4%', pos: true },
          { label: 'Sent', val: '118K', change: '+3%', pos: true },
          { label: 'Delivered', val: '115K', change: '+2%', pos: true },
          { label: 'Read', val: '94K', change: '+8%', pos: true },
          { label: 'Engaged', val: '24K', change: '+12%', pos: true },
          { label: 'Replies', val: '4.2K', change: '+5%', pos: true },
          { label: 'Not on WA', val: '1.2K', change: '+0.5%', pos: true },
          { label: 'Failed', val: '0.4K', change: '+1.2%', pos: false },
          { label: 'Blocked', val: '42', change: '-10%', pos: true },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-2.5 rounded-xl border border-slate-200 text-center flex flex-col justify-between">
            <div className="text-[10px] font-semibold text-slate-400 uppercase truncate">
              {item.label}
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1 flex items-center justify-center gap-1">
              <span>{item.val}</span>
              <span className={`text-[9px] font-semibold ${item.pos ? 'text-emerald-600' : 'text-rose-600'}`}>
                {item.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* All Broadcasts Table */}
      <div className="bg-white text-slate-800 rounded-2xl border border-slate-200 shadow-md overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">All Broadcasts</h2>
            <p className="text-xs text-slate-500">Live campaign tracking and message analytics</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-slate-100 p-1 rounded-lg text-xs font-semibold">
              {(['ALL', 'RUNNING', 'COMPLETED', 'SCHEDULED'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setSelectedStatusFilter(f)}
                  className={`px-3 py-1 rounded-md transition-all ${
                    selectedStatusFilter === f ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <button
              onClick={() => setSelectedStatusFilter('ALL')}
              className="p-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
              title="Reset Filters"
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Broadcast Name</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Delivery Progress</th>
                <th className="px-4 py-3">Engaged</th>
                <th className="px-4 py-3">Replies</th>
                <th className="px-4 py-3">Not on WA</th>
                <th className="px-4 py-3">Failed</th>
                <th className="px-4 py-3">Blocked</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBroadcasts.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3.5 font-semibold text-slate-900 flex items-center gap-2">
                    <span className="truncate max-w-[140px]" title={b.name}>
                      {b.name}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        b.status === 'RUNNING'
                          ? 'bg-emerald-100 text-emerald-700'
                          : b.status === 'COMPLETED'
                          ? 'bg-blue-100 text-blue-700'
                          : b.status === 'SCHEDULED'
                          ? 'bg-cyan-100 text-cyan-700'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        b.status === 'RUNNING' ? 'bg-emerald-500 animate-ping' : 'bg-current'
                      }`} />
                      {b.status}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-slate-100"
                            strokeWidth="4"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            className="text-blue-600"
                            strokeDasharray={`${b.deliveryProgress}, 100`}
                            strokeWidth="4"
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <span className="absolute text-[9px] font-bold text-slate-800">
                          {b.deliveryProgress}%
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500">
                        <div>Sent: {b.sentCount}</div>
                        <div>Read: {b.readCount}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-slate-800">{b.engagedPercent}%</div>
                    <div className="text-[10px] text-slate-400">{b.engagedCount.toLocaleString()}</div>
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-slate-800">{b.repliesPercent}%</div>
                    <div className="text-[10px] text-slate-400">{b.repliesCount.toLocaleString()}</div>
                  </td>

                  <td className="px-4 py-3.5 text-slate-600">{b.notOnWA}</td>
                  <td className="px-4 py-3.5 text-slate-600">{b.failed}</td>
                  <td className="px-4 py-3.5 text-slate-600">{b.blocked}</td>

                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-slate-800">{b.createdByName}</div>
                    <div className="text-[10px] text-slate-400">{b.createdDate}</div>
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5 text-slate-500">
                      <button
                        onClick={() => triggerToast(`Viewing details for ${b.name}`)}
                        className="p-1.5 hover:bg-slate-100 rounded text-slate-600 transition-colors"
                        title="View Analytics"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => triggerToast(`Editing campaign ${b.name}`)}
                        className="p-1.5 hover:bg-slate-100 rounded text-slate-600 transition-colors"
                        title="Edit Campaign"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          onAddBroadcast({
                            ...b,
                            id: `b-${Date.now()}`,
                            name: `${b.name}_copy`,
                            createdDate: 'Just now',
                          });
                          triggerToast(`Duplicated campaign "${b.name}"`);
                        }}
                        className="p-1.5 hover:bg-slate-100 rounded text-slate-600 transition-colors"
                        title="Duplicate"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Campaign Modal */}
      {showNewCampaignModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Create New Broadcast Campaign</h3>
            <p className="text-xs text-slate-500 mb-4">
              Enter campaign parameters to trigger automated broadcast.
            </p>

            <form onSubmit={handleCreateCampaign} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Campaign Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Q3_Customer_Retention"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewCampaignModal(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-md"
                >
                  Launch Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
