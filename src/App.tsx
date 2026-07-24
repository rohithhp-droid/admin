import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardView } from './components/views/DashboardView';
import { UserManagementView } from './components/views/UserManagementView';
import { CreateUserView } from './components/views/CreateUserView';
import { EditUserView } from './components/views/EditUserView';
import { ChannelIntegrationView } from './components/views/ChannelIntegrationView';
import { LLMSetupView } from './components/views/LLMSetupView';
import { ContactsView } from './components/views/ContactsView';
import { AddContactView } from './components/views/AddContactView';
import { BulkImportView } from './components/views/BulkImportView';
import { BrandGuidelinesView } from './components/views/BrandGuidelinesView';
import { LandingView } from './components/views/LandingView';
import { LoginView } from './components/views/LoginView';
import { ForgotPasswordView } from './components/views/ForgotPasswordView';

import { 
  INITIAL_USERS, 
  INITIAL_CONTACTS, 
  INITIAL_BROADCASTS, 
  INITIAL_IMPORT_HISTORY, 
  DEFAULT_LLM_CONFIG, 
  DEFAULT_CHANNELS,
  DEFAULT_BRAND_GUIDELINES
} from './mockData';

import { 
  ScreenType, 
  User, 
  Contact, 
  Broadcast, 
  ImportHistoryItem, 
  LLMConfig, 
  ChannelConfig,
  BrandGuidelines
} from './types';

export function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('login');
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>(INITIAL_BROADCASTS);
  const [importHistory, setImportHistory] = useState<ImportHistoryItem[]>(INITIAL_IMPORT_HISTORY);
  const [llmConfig, setLlmConfig] = useState<LLMConfig>(DEFAULT_LLM_CONFIG);
  const [channels, setChannels] = useState<ChannelConfig>(DEFAULT_CHANNELS);
  const [brandGuidelines, setBrandGuidelines] = useState<BrandGuidelines>(DEFAULT_BRAND_GUIDELINES);
  const [selectedUserForEdit, setSelectedUserForEdit] = useState<User | undefined>(INITIAL_USERS[3]);
  const [searchQuery, setSearchQuery] = useState('');

  // Update root CSS variables dynamically whenever brand guidelines change
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', brandGuidelines.primaryColor);
    root.style.setProperty('--brand-secondary', brandGuidelines.secondaryColor);
    root.style.setProperty('--brand-accent', brandGuidelines.accentColor);

    // If custom uploaded font exists, inject @font-face rule into document head
    if (brandGuidelines.customFontDataUrl && brandGuidelines.customFontName) {
      let fontStyleEl = document.getElementById('dynamic-uploaded-font') as HTMLStyleElement | null;
      if (!fontStyleEl) {
        fontStyleEl = document.createElement('style');
        fontStyleEl.id = 'dynamic-uploaded-font';
        document.head.appendChild(fontStyleEl);
      }
      fontStyleEl.textContent = `
        @font-face {
          font-family: '${brandGuidelines.customFontName}';
          src: url('${brandGuidelines.customFontDataUrl}');
          font-weight: 100 900;
          font-style: normal;
          font-display: swap;
        }
      `;
    }

    const effectiveFont = brandGuidelines.customFontName && brandGuidelines.fontFamily === brandGuidelines.customFontName
      ? `'${brandGuidelines.customFontName}', 'Lato', sans-serif`
      : `'${brandGuidelines.fontFamily}', 'Lato', sans-serif`;

    root.style.setProperty('--brand-font', effectiveFont);
  }, [brandGuidelines]);

  // Handlers
  const handleAddUser = (user: User) => {
    setUsers([user, ...users]);
  };

  const handleUpdateUser = (updated: User) => {
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
  };

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const handleAddContact = (contact: Contact) => {
    setContacts([contact, ...contacts]);
  };

  const handleBulkAddContacts = (newContacts: Contact[]) => {
    setContacts([...newContacts, ...contacts]);
  };

  const handleDeleteContact = (id: string) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  const handleAddBroadcast = (broadcast: Broadcast) => {
    setBroadcasts([broadcast, ...broadcasts]);
  };

  const handleAddImportHistory = (item: ImportHistoryItem) => {
    setImportHistory([item, ...importHistory]);
  };

  // Check if active screen is a public standalone view
  const isPublicScreen = ['landing', 'login', 'forgot-password'].includes(activeScreen);

  if (isPublicScreen) {
    return (
      <div className="min-h-screen bg-[#f8f9ff]">
        {activeScreen === 'landing' && (
          <LandingView onNavigate={setActiveScreen} brandGuidelines={brandGuidelines} />
        )}
        {activeScreen === 'login' && (
          <LoginView
            onLoginSuccess={() => setActiveScreen('dashboard')}
            onNavigate={setActiveScreen}
            brandGuidelines={brandGuidelines}
          />
        )}
        {activeScreen === 'forgot-password' && (
          <ForgotPasswordView onNavigate={setActiveScreen} />
        )}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f8f9ff] text-[#0b1c30]">
      {/* Sidebar Navigation */}
      <Sidebar
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        brandGuidelines={brandGuidelines}
        currentUser={{
          name: 'Alex Rivers',
          role: 'Admin Account',
          email: 'alex.rivers@enterprise.io',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        }}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          activeScreen={activeScreen}
          onNavigate={setActiveScreen}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="flex-1 overflow-y-auto">
          {activeScreen === 'dashboard' && (
            <DashboardView
              broadcasts={broadcasts}
              onAddBroadcast={handleAddBroadcast}
              onNavigate={setActiveScreen}
            />
          )}

          {activeScreen === 'user-management' && (
            <UserManagementView
              users={users}
              onNavigate={setActiveScreen}
              onSelectUserForEdit={setSelectedUserForEdit}
              onDeleteUser={handleDeleteUser}
            />
          )}

          {activeScreen === 'create-user' && (
            <CreateUserView
              onAddUser={handleAddUser}
              onNavigate={setActiveScreen}
            />
          )}

          {activeScreen === 'edit-user' && (
            <EditUserView
              user={selectedUserForEdit}
              onUpdateUser={handleUpdateUser}
              onNavigate={setActiveScreen}
            />
          )}

          {activeScreen === 'channel-integration' && (
            <ChannelIntegrationView
              channels={channels}
              onUpdateChannels={setChannels}
            />
          )}

          {activeScreen === 'llm-setup' && (
            <LLMSetupView
              config={llmConfig}
              onUpdateConfig={setLlmConfig}
            />
          )}

          {activeScreen === 'contacts' && (
            <ContactsView
              contacts={contacts}
              onNavigate={setActiveScreen}
              onDeleteContact={handleDeleteContact}
            />
          )}

          {activeScreen === 'add-contact' && (
            <AddContactView
              onAddContact={handleAddContact}
              onNavigate={setActiveScreen}
            />
          )}

          {activeScreen === 'bulk-import' && (
            <BulkImportView
              importHistory={importHistory}
              onAddImportHistory={handleAddImportHistory}
              onBulkAddContacts={handleBulkAddContacts}
              onNavigate={setActiveScreen}
            />
          )}

          {activeScreen === 'brand-guidelines' && (
            <BrandGuidelinesView
              brandGuidelines={brandGuidelines}
              onUpdateBrandGuidelines={setBrandGuidelines}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
