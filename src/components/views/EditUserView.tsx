import React, { useState } from 'react';
import { User, ScreenType, UserRole } from '../../types';
import { ShieldAlert, RefreshCw, UserX, Trash2, Plus, X, Upload } from 'lucide-react';

interface EditUserViewProps {
  user?: User;
  onUpdateUser: (updated: User) => void;
  onNavigate: (screen: ScreenType) => void;
}

export const EditUserView: React.FC<EditUserViewProps> = ({ user, onUpdateUser, onNavigate }) => {
  const targetUser = user || {
    id: 'u4',
    name: 'Jordan Davis',
    email: 'jordan.davis@engagementplatform.io',
    phone: '+1 (555) 312-7890',
    role: 'Editor' as UserRole,
    status: 'Active' as const,
    joinedDate: 'Nov 14, 2023',
    lastActive: 'Last: 1 hour ago',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    department: 'Product Designer',
    teams: ['Design Team', 'EMEA Region'],
  };

  const [firstName, setFirstName] = useState(targetUser.name.split(' ')[0] || 'Jordan');
  const [lastName, setLastName] = useState(targetUser.name.split(' ')[1] || 'Davis');
  const [email, setEmail] = useState(targetUser.email);
  const [role, setRole] = useState<UserRole>(targetUser.role || 'Editor');
  const [teams, setTeams] = useState<string[]>(targetUser.teams || ['Design Team', 'EMEA Region']);
  const [toast, setToast] = useState<string | null>(null);

  const handleRemoveTeam = (teamToRemove: string) => {
    setTeams(teams.filter((t) => t !== teamToRemove));
  };

  const handleAddTeam = () => {
    const teamName = prompt('Enter team name to assign:');
    if (teamName && teamName.trim() && !teams.includes(teamName.trim())) {
      setTeams([...teams, teamName.trim()]);
    }
  };

  const handleSave = () => {
    const updated: User = {
      ...targetUser,
      name: `${firstName} ${lastName}`.trim(),
      email,
      role,
      teams,
    };
    onUpdateUser(updated);
    setToast('User profile updated successfully!');
    setTimeout(() => {
      setToast(null);
      onNavigate('user-management');
    }, 1500);
  };

  return (
    <div className="p-6 md:p-8 max-w-[1200px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-8 z-50 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold animate-fade-in">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">
            Edit User Profile
          </h1>
          <p className="text-xs text-[#565e74] mt-0.5">
            Update identity and access permissions for this user.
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
            onClick={handleSave}
            className="px-5 py-2 text-white rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Profile Photo & Account Info Top Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Profile Card */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col items-center text-center justify-center">
          <div className="relative mb-3">
            <img
              src={targetUser.avatarUrl}
              alt={targetUser.name}
              className="w-24 h-24 rounded-full object-cover border-2 border-slate-100 shadow-sm"
            />
          </div>
          <h2 className="text-base font-bold text-[#0b1c30]">{firstName} {lastName}</h2>
          <p className="text-xs text-slate-500 font-medium mb-3">{targetUser.department || 'Product Designer'}</p>
          <button 
            type="button"
            onClick={() => alert("Upload photo functionality ready.")}
            className="text-xs font-semibold text-[#2563eb] hover:underline flex items-center gap-1"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Update Photo</span>
          </button>
        </div>

        {/* Account Information */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col justify-between">
          <h3 className="text-xs font-bold text-[#0b1c30] uppercase tracking-wider mb-4">
            Account Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Roles & Permissions Card */}
      <div className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm mb-6">
        <h3 className="text-xs font-bold text-[#0b1c30] uppercase tracking-wider mb-4">
          Roles & Permissions
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* User Role Radio Options */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <label className="block text-xs font-semibold text-slate-700">User Role</label>

            {[
              {
                id: 'Administrator' as UserRole,
                title: 'Administrator',
                desc: 'Full platform access and management.',
              },
              {
                id: 'Editor' as UserRole,
                title: 'Editor',
                desc: 'Can manage content and integrations.',
              },
              {
                id: 'Viewer' as UserRole,
                title: 'Viewer',
                desc: 'Read-only access to dashboards.',
              },
            ].map((r) => (
              <label
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                  role === r.id
                    ? 'border-[#2563eb] bg-[#eff4ff] ring-2 ring-[#2563eb]/20'
                    : 'border-[#e2e8f0] hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="editRole"
                  checked={role === r.id}
                  onChange={() => setRole(r.id)}
                  className="mt-1 text-[#2563eb] focus:ring-[#2563eb]"
                />
                <div>
                  <div className="text-xs font-bold text-[#0b1c30]">{r.title}</div>
                  <div className="text-[11px] text-[#565e74] leading-tight">{r.desc}</div>
                </div>
              </label>
            ))}
          </div>

          {/* Team Assignments */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <label className="block text-xs font-semibold text-slate-700">Team Assignments</label>

            <div className="flex flex-wrap gap-2 items-center">
              {teams.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#eff4ff] text-[#004ac6] text-xs font-semibold rounded-lg border border-blue-200"
                >
                  <span>{t}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveTeam(t)}
                    className="hover:text-rose-600 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}

              <button
                type="button"
                onClick={handleAddTeam}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#2563eb] hover:bg-blue-50 rounded-lg transition-colors border border-dashed border-blue-300"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add to Team</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Actions Card */}
      <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-200 shadow-sm">
        <div className="flex items-center gap-2 mb-2 text-rose-800">
          <ShieldAlert className="w-4 h-4" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Critical Actions</h3>
        </div>
        <p className="text-xs text-slate-600 mb-4">
          These actions are permanent or require administrative override. Proceed with caution.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => alert(`Reset password email sent to ${email}`)}
            className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset Password</span>
          </button>

          <button
            type="button"
            onClick={() => alert(`User ${targetUser.name} deactivated.`)}
            className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-2 shadow-sm"
          >
            <UserX className="w-3.5 h-3.5 text-slate-500" />
            <span>Deactivate User</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (confirm(`Are you sure you want to delete ${targetUser.name}?`)) {
                onNavigate('user-management');
              }
            }}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete User</span>
          </button>
        </div>
      </div>
    </div>
  );
};
