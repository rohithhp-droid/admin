import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  Filter, 
  Edit3, 
  Trash2,
  CheckCircle2,
  XCircle,
  UserPlus
} from 'lucide-react';
import { User, ScreenType } from '../../types';

interface UserManagementViewProps {
  users: User[];
  onNavigate: (screen: ScreenType) => void;
  onSelectUserForEdit?: (user: User) => void;
  onDeleteUser?: (id: string) => void;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({
  users,
  onNavigate,
  onSelectUserForEdit,
  onDeleteUser,
}) => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'ALL' || u.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="p-6 md:p-8 flex flex-col gap-6 max-w-[1400px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">User Management</h1>
          <p className="text-xs text-[#565e74] mt-1">
            Manage team members, roles, and permissions across your organization.
          </p>
        </div>

        <button
          onClick={() => onNavigate('create-user')}
          className="text-white font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-sm transition-all cursor-pointer self-start sm:self-auto"
          style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
        >
          <UserPlus className="w-4 h-4" />
          <span>Create User</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by name, email, or role..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-[#e2e8f0] rounded-lg text-xs focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg text-xs font-medium text-slate-700 focus:outline-none"
          >
            <option value="ALL">All Roles</option>
            <option value="Administrator">Administrator</option>
            <option value="Creator">Creator</option>
            <option value="Campaign Manager">Campaign Manager</option>
            <option value="Editor">Editor</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg text-xs font-medium text-slate-700 focus:outline-none"
          >
            <option value="ALL">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button className="px-3 py-2 border border-[#e2e8f0] rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 shrink-0">
            <Filter className="w-3.5 h-3.5" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#eff4ff] text-[#565e74] font-semibold uppercase tracking-wider text-[10px] border-b border-[#e2e8f0]">
              <tr>
                <th className="px-6 py-3.5">User Profile</th>
                <th className="px-6 py-3.5">Contact</th>
                <th className="px-6 py-3.5">Role</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Activity</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                  {/* User Profile */}
                  <td className="px-6 py-4 flex items-center gap-3">
                    {user.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={user.name}
                        className="w-9 h-9 rounded-full object-cover border border-slate-200"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#dce9ff] text-[#004ac6] font-bold text-xs flex items-center justify-center shrink-0">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    )}
                    <div>
                      <button
                        onClick={() => {
                          if (onSelectUserForEdit) onSelectUserForEdit(user);
                          onNavigate('edit-user');
                        }}
                        className="font-bold text-[#0b1c30] hover:text-[#2563eb] text-left block"
                      >
                        {user.name}
                      </button>
                      <div className="text-[11px] text-slate-400">
                        Joined {user.joinedDate}
                      </div>
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-800">{user.email}</div>
                    <div className="text-[11px] text-slate-400">{user.phone}</div>
                  </td>

                  {/* Role */}
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 font-medium rounded-md text-[11px]">
                      {user.role}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 font-medium text-xs">
                      {user.status === 'Active' ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                          <span className="text-slate-800">Active</span>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                          <span className="text-slate-500">Inactive</span>
                        </>
                      )}
                    </span>
                  </td>

                  {/* Activity */}
                  <td className="px-6 py-4 text-slate-500 text-xs">
                    {user.lastActive}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right relative">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          if (onSelectUserForEdit) onSelectUserForEdit(user);
                          onNavigate('edit-user');
                        }}
                        className="p-1.5 hover:bg-slate-100 rounded text-slate-600 transition-colors"
                        title="Edit User"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => {
                          if (onDeleteUser) onDeleteUser(user.id);
                        }}
                        className="p-1.5 hover:bg-rose-50 rounded text-rose-600 transition-colors"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="p-4 bg-slate-50/50 border-t border-[#e2e8f0] flex items-center justify-between text-xs text-slate-500">
          <div>
            Showing 1-{filteredUsers.length} of {users.length} users
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1 rounded border border-slate-200 text-slate-400 hover:bg-white disabled:opacity-50" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-2.5 py-1 rounded bg-[#2563eb] text-white font-semibold">1</button>
            <button className="px-2.5 py-1 rounded hover:bg-slate-100 text-slate-600">2</button>
            <button className="px-2.5 py-1 rounded hover:bg-slate-100 text-slate-600">3</button>
            <span className="px-1 text-slate-400">...</span>
            <button className="px-2.5 py-1 rounded hover:bg-slate-100 text-slate-600">6</button>
            <button className="p-1 rounded border border-slate-200 text-slate-600 hover:bg-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
