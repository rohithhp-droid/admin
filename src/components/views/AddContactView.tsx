import React, { useState } from 'react';
import { Contact, ScreenType } from '../../types';
import { UserPlus, X, Plus } from 'lucide-react';

interface AddContactViewProps {
  onAddContact: (contact: Contact) => void;
  onNavigate: (screen: ScreenType) => void;
}

export const AddContactView: React.FC<AddContactViewProps> = ({
  onAddContact,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('United States');
  const [source, setSource] = useState('Referral');
  const [tags, setTags] = useState<string[]>(['VIP', 'Q3 Lead']);
  const [newTagInput, setNewTagInput] = useState('');
  const [notes, setNotes] = useState('');

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTagInput.trim() && !tags.includes(newTagInput.trim())) {
      setTags([...tags, newTagInput.trim()]);
      setNewTagInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    const newC: Contact = {
      id: `c-${Date.now()}`,
      name,
      phone: phone || '+1 (555) 000-0000',
      email,
      country,
      source,
      tags,
      status: 'Active',
      createdDate: 'Just now',
      notes,
    };

    onAddContact(newC);
    onNavigate('contacts');
  };

  return (
    <div className="p-6 md:p-8 max-w-[900px] mx-auto bg-[#f8f9ff] min-h-screen text-[#0b1c30]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0b1c30]">
            Create Individual Contact
          </h1>
          <p className="text-xs text-[#565e74] mt-1">
            Add a new person to your platform for engagement tracking and communications.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('contacts')}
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
            Save Contact
          </button>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-[#e2e8f0] shadow-sm flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Sarah Jenkins"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
            <input
              type="text"
              placeholder="+1 (555) 000-0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="sarah.j@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none text-slate-700"
            >
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Nigeria">Nigeria</option>
              <option value="China">China</option>
              <option value="Germany">Germany</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">Lead Source</label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-white border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none text-slate-700"
            >
              <option value="Referral">Referral</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Organic Search">Organic Search</option>
              <option value="Event">Event</option>
            </select>
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Tags</label>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-[#004ac6] text-xs font-semibold rounded-lg border border-blue-200"
              >
                <span>{t}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveTag(t)}
                  className="hover:text-rose-600 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Type new tag name..."
              value={newTagInput}
              onChange={(e) => setNewTagInput(e.target.value)}
              className="text-xs px-3 py-1.5 border border-[#e2e8f0] rounded-lg focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none"
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Tag</span>
            </button>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Internal Notes / Preferences
          </label>
          <textarea
            rows={4}
            placeholder="Add relevant customer context, communication preferences, or deal notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-3 text-xs bg-[#f8f9ff] border border-[#e2e8f0] rounded-xl focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] outline-none text-slate-800"
          />
        </div>
      </form>
    </div>
  );
};
