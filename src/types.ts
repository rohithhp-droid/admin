export type ScreenType =
  | 'dashboard'
  | 'user-management'
  | 'create-user'
  | 'edit-user'
  | 'channel-integration'
  | 'llm-setup'
  | 'contacts'
  | 'add-contact'
  | 'bulk-import'
  | 'brand-guidelines'
  | 'landing'
  | 'login'
  | 'forgot-password';

export type UserRole = 'Administrator' | 'Creator' | 'Campaign Manager' | 'Editor' | 'Viewer';
export type UserStatus = 'Active' | 'Inactive' | 'Pending';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  joinedDate: string;
  lastActive: string;
  avatarUrl?: string;
  assignedBusiness?: string;
  department?: string;
  teams?: string[];
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  country: string;
  source: string;
  tags: string[];
  status: 'Active' | 'Pending' | 'Inactive';
  createdDate: string;
  notes?: string;
}

export interface Broadcast {
  id: string;
  name: string;
  status: 'RUNNING' | 'COMPLETED' | 'SCHEDULED' | 'FAILED';
  deliveryProgress: number; // 0-100
  sentCount: string;
  readCount: string;
  engagedPercent: number;
  engagedCount: number;
  repliesPercent: number;
  repliesCount: number;
  notOnWA: number;
  failed: number;
  blocked: number;
  createdByName: string;
  createdByAvatar?: string;
  createdDate: string;
}

export interface ImportHistoryItem {
  id: string;
  fileName: string;
  uploadDate: string;
  fileSize: string;
  importedCount: number;
  duplicatesCount: number;
  failedCount: number;
  status: 'Completed' | 'Issue Detected' | 'Processing';
}

export interface LLMConfig {
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
  topP: number;
  frequencyPenalty: number;
  systemPrompt: string;
}

export interface ChannelConfig {
  whatsapp: {
    connected: boolean;
    businessAccountId: string;
    phoneNumberId: string;
    accessToken: string;
    webhookUrl: string;
    verifyToken: string;
  };
  instagram: {
    connected: boolean;
    metaBusinessAccountId: string;
    facebookPageId: string;
    instagramAccountId: string;
    facebookAppId: string;
    accessToken: string;
    webhookUrl: string;
    verifyToken: string;
    autoReplyEnabled: boolean;
    defaultDmTemplate: string;
    defaultFollowMessage: string;
    dailyMessagingLimit: number;
  };
}

export interface BrandThemePreset {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  description: string;
}

export interface BrandGuidelines {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  selectedPresetId: string;
  fontFamily: string;
  customFontName?: string;
  customFontDataUrl?: string;
  customFontFileName?: string;
  brandName: string;
  brandVoice: string;
  footerTemplate: string;
}
