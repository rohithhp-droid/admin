import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Download, 
  Upload, 
  Filter, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight,
  Trash2,
  Edit3,
  CheckCircle2,
  UserPlus
} from 'lucide-react';
import { Contact, ScreenType } from '../../types';

interface ContactsViewProps {
  contacts: Contact[];
  onNavigate: (screen: ScreenType) => void;
  onDeleteContact?: (id: string) => void;
}

export const ContactsView: React.FC<ContactsViewProps> = ({
  contacts,
  onNavigate,
  onDeleteContact,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [sourceFilter, setSourceFilter] = useState('ALL');
  const [countryFilter, setCountryFilter] = useState('ALL');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  const filteredContacts = contacts.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);

    const matchesStatus = statusFilter === 'ALL' || c.status === statusFilter;
    const matchesSource = sourceFilter === 'ALL' || c.source === sourceFilter;
    const matchesCountry = countryFilter === 'ALL' || c.country === countryFilter;

    return matchesSearch && matchesStatus && matchesSource && matchesCountry;
  });

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredContacts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredContacts.map((c) => c.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Phone', 'Email', 'Country', 'Source', 'Tags', 'Status', 'Created Date'];
    const rows = filteredContacts.map((c) => [
      `"${c.name}"`,
      `"${c.phone}"`,
      `"${c.email}"`,
      `"${c.country}"`,
      `"${c.source}"`,
      `"${c.tags.join(';')}"`,
      `"${c.status}"`,
      `"${c.createdDate}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `contacts_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToast(`Exported ${filteredContacts.length} contacts to CSV file.`);
    setTimeout(() => setToast(null), 3000);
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">Contacts</h1>
          <p className="text-xs text-[#565e74] mt-1">
            Manage your central contact database and customer relationships.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={exportToCSV}
            className="px-3 py-2 border border-[#e2e8f0] bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-1.5 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>

          <button
            onClick={() => onNavigate('bulk-import')}
            className="px-3 py-2 border border-[#e2e8f0] bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg text-xs flex items-center gap-1.5 shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Bulk Import</span>
          </button>

          <button
            onClick={() => onNavigate('add-contact')}
            className="px-4 py-2 text-white font-semibold rounded-lg text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Contact</span>
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="bg-white p-4 rounded-xl border border-[#e2e8f0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contacts by name, email, or phone..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-[#e2e8f0] rounded-lg text-xs focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto flex-wrap">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg text-xs font-medium text-slate-700 outline-none"
          >
            <option value="ALL">Status: All</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg text-xs font-medium text-slate-700 outline-none"
          >
            <option value="ALL">Source: All</option>
            <option value="Referral">Referral</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="Organic Search">Organic Search</option>
            <option value="Event">Event</option>
          </select>

          <select
            value={countryFilter}
            onChange={(e) => setCountryFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg text-xs font-medium text-slate-700 outline-none"
          >
            <option value="ALL">Country: All</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Nigeria">Nigeria</option>
            <option value="China">China</option>
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl border border-[#e2e8f0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#eff4ff] text-[#565e74] font-semibold uppercase tracking-wider text-[10px] border-b border-[#e2e8f0]">
              <tr>
                <th className="px-4 py-3.5 w-10">
                  <input
                    type="checkbox"
                    checked={
                      filteredContacts.length > 0 &&
                      selectedIds.length === filteredContacts.length
                    }
                    onChange={toggleSelectAll}
                    className="rounded text-[#2563eb]"
                  />
                </th>
                <th className="px-4 py-3.5">Name</th>
                <th className="px-4 py-3.5">Phone Number</th>
                <th className="px-4 py-3.5">Email</th>
                <th className="px-4 py-3.5">Country</th>
                <th className="px-4 py-3.5">Source</th>
                <th className="px-4 py-3.5">Tags</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Created Date</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e2e8f0]">
              {filteredContacts.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(c.id)}
                      onChange={() => toggleSelect(c.id)}
                      className="rounded text-[#2563eb]"
                    />
                  </td>

                  <td className="px-4 py-3.5 font-bold text-[#0b1c30] flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#dce9ff] text-[#004ac6] font-bold text-xs flex items-center justify-center shrink-0">
                      {c.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <span>{c.name}</span>
                  </td>

                  <td className="px-4 py-3.5 text-slate-700 font-mono text-[11px]">{c.phone}</td>
                  <td className="px-4 py-3.5 text-slate-700">{c.email}</td>
                  <td className="px-4 py-3.5 text-slate-700">{c.country}</td>
                  <td className="px-4 py-3.5 text-slate-600">{c.source}</td>

                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1 flex-wrap">
                      {c.tags.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-blue-50 text-[#004ac6] font-semibold text-[10px] rounded border border-blue-100"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                        c.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : c.status === 'Pending'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          c.status === 'Active'
                            ? 'bg-emerald-500'
                            : c.status === 'Pending'
                            ? 'bg-amber-500'
                            : 'bg-slate-400'
                        }`}
                      ></span>
                      {c.status}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-slate-500">{c.createdDate}</td>

                  <td className="px-4 py-3.5 text-right">
                    <button
                      onClick={() => onDeleteContact && onDeleteContact(c.id)}
                      className="p-1.5 hover:bg-rose-50 rounded text-rose-600 transition-colors"
                      title="Delete Contact"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50/50 border-t border-[#e2e8f0] flex items-center justify-between text-xs text-slate-500">
          <div>
            Showing 1-{filteredContacts.length} of {contacts.length} contacts
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1 rounded border border-slate-200 text-slate-400" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="px-2.5 py-1 rounded bg-[#2563eb] text-white font-semibold">1</button>
            <button className="p-1 rounded border border-slate-200 text-slate-600 hover:bg-white">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
