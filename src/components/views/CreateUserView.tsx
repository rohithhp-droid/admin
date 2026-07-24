import React, { useState } from 'react';
import { Eye, EyeOff, ShieldCheck, Lock, UserCheck, CheckCircle, Info } from 'lucide-react';
import { User, ScreenType, UserRole } from '../../types';

interface CreateUserViewProps {
  onAddUser: (user: User) => void;
  onNavigate: (screen: ScreenType) => void;
}

export const CreateUserView: React.FC<CreateUserViewProps> = ({ onAddUser, onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [assignedBusiness, setAssignedBusiness] = useState('Global Enterprise HQ');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('Administrator');
  const [enableLogin, setEnableLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    const newUser: User = {
      id: `u-${Date.now()}`,
      name: fullName,
      email,
      phone: phone || '+1 (555) 000-0000',
      role,
      status: enableLogin ? 'Active' : 'Inactive',
      joinedDate: 'Just now',
      lastActive: 'Never logged in',
      assignedBusiness,
    };

    onAddUser(newUser);
    onNavigate('user-management');
  };

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">Create New User</h1>
          <p className="text-xs text-[#565e74] mt-0.5">
            Invite a team member to collaborate on your engagement campaigns.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('user-management')}
            className="px-4 py-2 border border-[#e2e8f0] rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-5 py-2 text-white rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            Create User
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* User Identity Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <UserCheck className="w-4 h-4 text-[#2563eb]" />
              <h2 className="text-sm font-bold text-[#0b1c30]">User Identity</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Cooper"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="jane@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Business</label>
                <select
                  value={assignedBusiness}
                  onChange={(e) => setAssignedBusiness(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none text-slate-700"
                >
                  <option value="Global Enterprise HQ">Global Enterprise HQ</option>
                  <option value="EMEA Regional Hub">EMEA Regional Hub</option>
                  <option value="APAC Growth Center">APAC Growth Center</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security & Password Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Lock className="w-4 h-4 text-[#2563eb]" />
              <h2 className="text-sm font-bold text-[#0b1c30]">Security & Password</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg pr-9 focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-7 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4 p-3 bg-blue-50/60 rounded-xl border border-blue-100 flex items-start gap-2 text-xs text-slate-600">
              <Info className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
              <span>
                Password must be at least 12 characters and include a combination of letters, numbers, and symbols.
              </span>
            </div>
          </div>

          {/* Permissions Summary Card */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-[#0b1c30] uppercase tracking-wider">
                Permissions Summary
              </h3>
              <span className="text-[10px] font-bold text-[#2563eb] bg-blue-50 px-2 py-0.5 rounded-full uppercase">
                {role}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-[#eff4ff] rounded-xl text-center border border-blue-100">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Users</div>
                <div className="text-xs font-bold text-[#004ac6] mt-1">Full Control</div>
              </div>
              <div className="p-3 bg-[#eff4ff] rounded-xl text-center border border-blue-100">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Campaigns</div>
                <div className="text-xs font-bold text-[#004ac6] mt-1">Publish/Edit</div>
              </div>
              <div className="p-3 bg-[#eff4ff] rounded-xl text-center border border-blue-100">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Analytics</div>
                <div className="text-xs font-bold text-[#004ac6] mt-1">Export Access</div>
              </div>
              <div className="p-3 bg-[#eff4ff] rounded-xl text-center border border-blue-100">
                <div className="text-[10px] font-bold text-slate-500 uppercase">Billing</div>
                <div className="text-xs font-bold text-[#004ac6] mt-1">Manage Plans</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* System Role Selection */}
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col gap-4">
            <h2 className="text-sm font-bold text-[#0b1c30]">System Role</h2>

            {[
              {
                id: 'Administrator' as UserRole,
                title: 'Administrator',
                desc: 'Full system access and global settings.',
              },
              {
                id: 'Creator' as UserRole,
                title: 'Creator',
                desc: 'Focus on content creation and campaign setup.',
              },
              {
                id: 'Campaign Manager' as UserRole,
                title: 'Campaign Manager',
                desc: 'Manage schedules, reporting, and team workflows.',
              },
            ].map((r) => (
              <label
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                  role === r.id
                    ? 'border-[#2563eb] bg-[#eff4ff] ring-2 ring-[#2563eb]/20'
                    : 'border-[#e2e8f0] hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="systemRole"
                  checked={role === r.id}
                  onChange={() => setRole(r.id)}
                  className="mt-1 text-[#2563eb] focus:ring-[#2563eb]"
                />
                <div>
                  <div className="text-xs font-bold text-[#0b1c30]">{r.title}</div>
                  <div className="text-[11px] text-[#565e74] mt-0.5 leading-snug">{r.desc}</div>
                </div>
              </label>
            ))}

            <div className="pt-4 border-t border-[#e2e8f0] flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-[#0b1c30]">Account Status</div>
                <div className="text-[11px] text-[#565e74]">Enable immediate login access</div>
              </div>
              <button
                type="button"
                onClick={() => setEnableLogin(!enableLogin)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                  enableLogin ? 'bg-[#2563eb] justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-white shadow-md"></div>
              </button>
            </div>
          </div>

          {/* Invitation Email Info */}
          <div className="p-4 bg-slate-100/80 rounded-2xl border border-slate-200 text-xs text-slate-600">
            <div className="font-semibold text-slate-800 mb-1">Invitation Email</div>
            <p className="text-[11px] leading-relaxed text-slate-500">
              Once created, the user will receive an email with instructions to set their temporary password and complete their profile setup.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
