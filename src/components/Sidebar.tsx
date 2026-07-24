import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Users, 
  Share2, 
  Bot, 
  Contact, 
  Palette, 
  Network,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { ScreenType, BrandGuidelines } from '../types';

interface SidebarProps {
  activeScreen: ScreenType;
  onNavigate: (screen: ScreenType) => void;
  brandGuidelines?: BrandGuidelines;
  currentUser?: {
    name: string;
    role: string;
    email: string;
    avatarUrl?: string;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeScreen, 
  onNavigate, 
  brandGuidelines,
  currentUser 
}) => {
  const isSettingsActive = [
    'user-management',
    'create-user',
    'edit-user',
    'channel-integration',
    'llm-setup',
    'contacts',
    'add-contact',
    'bulk-import',
    'brand-guidelines'
  ].includes(activeScreen);

  const user = currentUser || {
    name: 'Alex Rivera',
    role: 'Admin Account',
    email: 'admin@enterprise.ai',
  };

  const brandName = brandGuidelines?.brandName || 'EngagementPlatform';

  return (
    <aside className="w-64 bg-[#f8f9ff] border-r border-[#e2e8f0] flex flex-col justify-between shrink-0 h-screen sticky top-0 text-slate-800">
      {/* Top Branding & Main Nav */}
      <div className="p-4 flex flex-col gap-6 overflow-y-auto">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 pt-2">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0 bg-brand-primary"
            style={{ backgroundColor: 'var(--brand-primary)' }}
          >
            <Network className="w-5 h-5" />
          </div>
          <div className="truncate">
            <div className="font-bold text-base text-[#0b1c30] tracking-tight flex items-center gap-1 truncate">
              {brandName}
            </div>
            <div className="text-[11px] text-[#565e74] font-medium tracking-wide uppercase">
              Enterprise Admin
            </div>
          </div>
        </div>

        {/* Primary Navigation items */}
        <nav className="flex flex-col gap-1">
          {/* Dashboard Item */}
          <button
            onClick={() => onNavigate('dashboard')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              activeScreen === 'dashboard'
                ? 'bg-blue-100 text-brand-primary font-bold shadow-xs'
                : 'text-[#434655] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
            }`}
            style={activeScreen === 'dashboard' ? { backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))', color: 'var(--brand-primary)' } : {}}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </button>

          {/* Settings Section Header */}
          <button
            onClick={() => onNavigate('user-management')}
            className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              isSettingsActive
                ? 'bg-blue-100 text-brand-primary font-bold shadow-xs'
                : 'text-[#434655] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
            }`}
            style={isSettingsActive ? { backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))', color: 'var(--brand-primary)' } : {}}
          >
            <div className="flex items-center gap-3">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </div>
            <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSettingsActive ? 'rotate-90 text-brand-primary' : 'text-slate-400'}`} />
          </button>

          {/* Sub-items for Settings / Configuration */}
          <div className="pl-4 pt-2 flex flex-col gap-0.5">
            <div className="px-3 pb-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Configuration
            </div>

            <button
              onClick={() => onNavigate('user-management')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                ['user-management', 'create-user', 'edit-user'].includes(activeScreen)
                  ? 'text-brand-primary font-bold border-l-2 border-brand-primary'
                  : 'text-[#565e74] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
              }`}
              style={['user-management', 'create-user', 'edit-user'].includes(activeScreen) ? { 
                backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))',
                color: 'var(--brand-primary)',
                borderLeftColor: 'var(--brand-primary)'
              } : {}}
            >
              <Users className="w-3.5 h-3.5" />
              <span>User Management</span>
            </button>

            <button
              onClick={() => onNavigate('channel-integration')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeScreen === 'channel-integration'
                  ? 'text-brand-primary font-bold border-l-2 border-brand-primary'
                  : 'text-[#565e74] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
              }`}
              style={activeScreen === 'channel-integration' ? { 
                backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))',
                color: 'var(--brand-primary)',
                borderLeftColor: 'var(--brand-primary)'
              } : {}}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Channel Integration</span>
            </button>

            <button
              onClick={() => onNavigate('llm-setup')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeScreen === 'llm-setup'
                  ? 'text-brand-primary font-bold border-l-2 border-brand-primary'
                  : 'text-[#565e74] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
              }`}
              style={activeScreen === 'llm-setup' ? { 
                backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))',
                color: 'var(--brand-primary)',
                borderLeftColor: 'var(--brand-primary)'
              } : {}}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>LLM Setup</span>
            </button>

            <button
              onClick={() => onNavigate('contacts')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                ['contacts', 'add-contact', 'bulk-import'].includes(activeScreen)
                  ? 'text-brand-primary font-bold border-l-2 border-brand-primary'
                  : 'text-[#565e74] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
              }`}
              style={['contacts', 'add-contact', 'bulk-import'].includes(activeScreen) ? { 
                backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))',
                color: 'var(--brand-primary)',
                borderLeftColor: 'var(--brand-primary)'
              } : {}}
            >
              <Contact className="w-3.5 h-3.5" />
              <span>Contacts</span>
            </button>

            <button
              onClick={() => onNavigate('brand-guidelines')}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                activeScreen === 'brand-guidelines'
                  ? 'text-brand-primary font-bold border-l-2 border-brand-primary'
                  : 'text-[#565e74] hover:bg-[#eff4ff] hover:text-[#0b1c30]'
              }`}
              style={activeScreen === 'brand-guidelines' ? { 
                backgroundColor: 'var(--brand-primary-light, rgba(37, 99, 235, 0.12))',
                color: 'var(--brand-primary)',
                borderLeftColor: 'var(--brand-primary)'
              } : {}}
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Brand Guidelines</span>
            </button>
          </div>
        </nav>
      </div>


      {/* Bottom Profile card */}
      <div className="p-4 border-t border-[#e2e8f0] bg-white/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#dce9ff] text-[#004ac6] font-bold text-xs flex items-center justify-center shrink-0">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
            )}
            <div className="truncate">
              <div className="font-semibold text-xs text-[#0b1c30] truncate">{user.name}</div>
              <div className="text-[11px] text-[#565e74] truncate">{user.role}</div>
            </div>
          </div>
          <button
            onClick={() => onNavigate('login')}
            title="Sign Out to Public Page"
            className="text-slate-400 hover:text-slate-600 p-1 rounded transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
