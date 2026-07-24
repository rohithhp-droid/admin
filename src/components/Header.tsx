import React from 'react';
import { Search, Bell, HelpCircle, Globe, ChevronDown, Layers } from 'lucide-react';
import { ScreenType } from '../types';

interface HeaderProps {
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeScreen,
  onNavigate,
  searchQuery,
  onSearchChange,
}) => {
  const getBreadcrumbs = () => {
    switch (activeScreen) {
      case 'dashboard':
        return [{ label: 'Settings', screen: 'dashboard' as ScreenType }];
      case 'user-management':
        return [
          { label: 'Settings', screen: 'user-management' as ScreenType },
          { label: 'User Management', screen: 'user-management' as ScreenType },
        ];
      case 'create-user':
        return [
          { label: 'Settings', screen: 'user-management' as ScreenType },
          { label: 'User Management', screen: 'user-management' as ScreenType },
          { label: 'Create New User', screen: 'create-user' as ScreenType },
        ];
      case 'edit-user':
        return [
          { label: 'Settings', screen: 'user-management' as ScreenType },
          { label: 'User Management', screen: 'user-management' as ScreenType },
          { label: 'Edit Jordan Davis', screen: 'edit-user' as ScreenType },
        ];
      case 'channel-integration':
        return [
          { label: 'Settings', screen: 'channel-integration' as ScreenType },
          { label: 'Channel Integration', screen: 'channel-integration' as ScreenType },
        ];
      case 'llm-setup':
        return [
          { label: 'Settings', screen: 'llm-setup' as ScreenType },
          { label: 'LLM Setup', screen: 'llm-setup' as ScreenType },
        ];
      case 'contacts':
        return [
          { label: 'Settings', screen: 'contacts' as ScreenType },
          { label: 'Contacts', screen: 'contacts' as ScreenType },
        ];
      case 'add-contact':
        return [
          { label: 'Settings', screen: 'contacts' as ScreenType },
          { label: 'Contacts', screen: 'contacts' as ScreenType },
          { label: 'Add Contact', screen: 'add-contact' as ScreenType },
        ];
      case 'bulk-import':
        return [
          { label: 'Settings', screen: 'contacts' as ScreenType },
          { label: 'Contacts', screen: 'contacts' as ScreenType },
          { label: 'Bulk Contact Import', screen: 'bulk-import' as ScreenType },
        ];
      case 'brand-guidelines':
        return [
          { label: 'Settings', screen: 'brand-guidelines' as ScreenType },
          { label: 'Brand Guidelines', screen: 'brand-guidelines' as ScreenType },
        ];
      default:
        return [{ label: 'Settings', screen: 'dashboard' as ScreenType }];
    }
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-16 bg-white border-b border-[#e2e8f0] px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left side Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-[#565e74]">
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            {index > 0 && <span className="text-slate-300">/</span>}
            <button
              onClick={() => onNavigate(crumb.screen)}
              className={`hover:text-[#004ac6] transition-colors ${
                index === breadcrumbs.length - 1 ? 'font-semibold text-[#0b1c30]' : 'font-medium'
              }`}
            >
              {crumb.label}
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* Right side Search, Scope, Icons & Quick Screen Switcher */}
      <div className="flex items-center gap-4">
        {/* Search Field */}
        <div className="relative w-64 md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search templates, campaigns, or businesses..."
            className="w-full bg-[#f8f9ff] text-xs font-normal pl-9 pr-3 py-2 rounded-lg border border-[#e2e8f0] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] text-[#0b1c30]"
          />
        </div>

        {/* Global Scope Selector */}
        <div className="hidden sm:flex items-center gap-2 bg-[#f8f9ff] px-3 py-1.5 rounded-lg border border-[#e2e8f0] text-xs font-medium text-[#0b1c30] cursor-pointer hover:bg-slate-100 transition-colors">
          <Globe className="w-3.5 h-3.5 text-brand-primary" style={{ color: 'var(--brand-primary)' }} />
          <span>Global Enterprise</span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </div>

        {/* Quick Screen Selector Dropdown */}
        <div className="relative group">
          <button 
            className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-colors"
            style={{
              backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))',
              color: 'var(--brand-primary)',
              borderColor: 'var(--brand-primary-border, rgba(37, 99, 235, 0.25))'
            }}
            title="Switch Screen View"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Screens</span>
            <ChevronDown className="w-3 h-3 opacity-70" />
          </button>
          
          <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-slate-200 shadow-xl rounded-xl py-2 hidden group-hover:block z-50">
            <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Jump to Screen
            </div>
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>1. Main Dashboard</span>
            </button>
            <button
              onClick={() => onNavigate('user-management')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>2. User Management</span>
            </button>
            <button
              onClick={() => onNavigate('create-user')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>3. Create New User</span>
            </button>
            <button
              onClick={() => onNavigate('edit-user')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>4. Edit User Profile</span>
            </button>
            <button
              onClick={() => onNavigate('channel-integration')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>5. Channel Integration</span>
            </button>
            <button
              onClick={() => onNavigate('llm-setup')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>6. LLM Configuration</span>
            </button>
            <button
              onClick={() => onNavigate('contacts')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>7. Contacts Database</span>
            </button>
            <button
              onClick={() => onNavigate('add-contact')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>8. Add Contact</span>
            </button>
            <button
              onClick={() => onNavigate('bulk-import')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>9. Bulk Contact Import</span>
            </button>
            <button
              onClick={() => onNavigate('landing')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between border-t border-slate-100 mt-1 pt-1"
            >
              <span>10. Public Landing Page</span>
            </button>
            <button
              onClick={() => onNavigate('login')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>11. Sign In Page</span>
            </button>
            <button
              onClick={() => onNavigate('forgot-password')}
              className="w-full text-left px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between"
            >
              <span>12. Forgot Password</span>
            </button>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1.5 text-slate-500">
          <button className="p-2 hover:bg-slate-100 rounded-lg relative transition-colors">
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 bg-blue-600 rounded-full absolute top-1.5 right-1.5"></span>
          </button>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
            alt="Alex Rivers"
            className="w-8 h-8 rounded-full object-cover border border-slate-200"
          />
          <div className="hidden lg:block text-left">
            <div className="text-xs font-semibold text-[#0b1c30]">Alex Rivers</div>
            <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">System Admin</div>
          </div>
        </div>
      </div>
    </header>
  );
};
