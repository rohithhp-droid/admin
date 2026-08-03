import { User, Contact, Broadcast, ImportHistoryItem, LLMConfig, ChannelConfig, BrandThemePreset, BrandGuidelines } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    name: 'Sarah Jenkins',
    email: 's.jenkins@engagement.io',
    phone: '+1 (555) 234-8901',
    role: 'Administrator',
    status: 'Active',
    joinedDate: 'Jan 12, 2024',
    lastActive: 'Last: 2 hours ago',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    assignedBusiness: 'Global Enterprise HQ',
    teams: ['Management', 'Strategy']
  },
  {
    id: 'u2',
    name: 'Marcus Thorne',
    email: 'm.thorne@engagement.io',
    phone: '+1 (555) 987-1234',
    role: 'Creator',
    status: 'Active',
    joinedDate: 'Feb 05, 2024',
    lastActive: 'Last: 15 mins ago',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    assignedBusiness: 'Global Enterprise HQ',
    teams: ['Content Creation']
  },
  {
    id: 'u3',
    name: 'Elena Lopez',
    email: 'e.lopez@engagement.io',
    phone: '+1 (555) 441-0023',
    role: 'Campaign Manager',
    status: 'Inactive',
    joinedDate: 'Dec 20, 2023',
    lastActive: 'Last: 3 weeks ago',
    assignedBusiness: 'EMEA Regional Hub',
    teams: ['Operations']
  },
  {
    id: 'u4',
    name: 'Jordan Davis',
    email: 'jordan.davis@engagementplatform.io',
    phone: '+1 (555) 312-7890',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Nov 14, 2023',
    lastActive: 'Last: 1 hour ago',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    department: 'Product Designer',
    assignedBusiness: 'Global Enterprise HQ',
    teams: ['Design Team', 'EMEA Region']
  }
];

export const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'c1',
    name: 'Jane Smith',
    phone: '+1 (555) 012-3456',
    email: 'jane.smith@example.com',
    country: 'United States',
    source: 'Referral',
    tags: ['VIP', 'Q3 Lead'],
    status: 'Active',
    createdDate: 'Oct 24, 2023',
    notes: 'Key decision maker for enterprise tech stack expansion.'
  },
  {
    id: 'c2',
    name: 'Mark Kingston',
    phone: '+44 20 7123 4567',
    email: 'm.kingston@enterprise.co.uk',
    country: 'United Kingdom',
    source: 'LinkedIn',
    tags: ['Tech'],
    status: 'Pending',
    createdDate: 'Nov 12, 2023',
    notes: 'Inquired about WhatsApp API bandwidth limits.'
  },
  {
    id: 'c3',
    name: 'Amara Lawson',
    phone: '+234 802 123 4567',
    email: 'amara@lawson.io',
    country: 'Nigeria',
    source: 'Organic Search',
    tags: ['Investor'],
    status: 'Active',
    createdDate: 'Dec 01, 2023',
    notes: 'Interested in regional omnichannel partnerships.'
  },
  {
    id: 'c4',
    name: 'Chen Bo',
    phone: '+86 21 6123 4567',
    email: 'chen.bo@global-traders.cn',
    country: 'China',
    source: 'Event',
    tags: ['Partner'],
    status: 'Inactive',
    createdDate: 'Jan 05, 2024',
    notes: 'Met at APAC Growth Expo 2024.'
  }
];

export const INITIAL_BROADCASTS: Broadcast[] = [
  {
    id: 'b1',
    name: 'Summer_Flash_Sal...',
    status: 'RUNNING',
    deliveryProgress: 85,
    sentCount: '44.8K',
    readCount: '38.2K',
    engagedPercent: 27,
    engagedCount: 12400,
    repliesPercent: 5,
    repliesCount: 2100,
    notOnWA: 120,
    failed: 42,
    blocked: 12,
    createdByName: 'Alex Rivers',
    createdDate: 'Oct 24, 09:00'
  },
  {
    id: 'b2',
    name: 'Welcome_Series_...',
    status: 'COMPLETED',
    deliveryProgress: 90,
    sentCount: '12.4K',
    readCount: '11.2K',
    engagedPercent: 36,
    engagedCount: 4500,
    repliesPercent: 7,
    repliesCount: 840,
    notOnWA: 15,
    failed: 5,
    blocked: 2,
    createdByName: 'Sarah Chen',
    createdDate: 'Oct 22, 14:30'
  },
  {
    id: 'b3',
    name: 'Holiday_Flash_Sal...',
    status: 'COMPLETED',
    deliveryProgress: 100,
    sentCount: '25K',
    readCount: '25K',
    engagedPercent: 50,
    engagedCount: 12500,
    repliesPercent: 0,
    repliesCount: 0,
    notOnWA: 0,
    failed: 0,
    blocked: 0,
    createdByName: 'Jordan Smith',
    createdDate: 'Nov 15, 09:00'
  },
  {
    id: 'b4',
    name: 'Monthly_Newslett...',
    status: 'SCHEDULED',
    deliveryProgress: 0,
    sentCount: '0',
    readCount: '0',
    engagedPercent: 0,
    engagedCount: 0,
    repliesPercent: 0,
    repliesCount: 0,
    notOnWA: 0,
    failed: 0,
    blocked: 0,
    createdByName: 'Alex Rivers',
    createdDate: 'Nov 01, 10:00'
  },
  {
    id: 'b5',
    name: 'New_Feature_Ann...',
    status: 'RUNNING',
    deliveryProgress: 25,
    sentCount: '10K',
    readCount: '8K',
    engagedPercent: 10,
    engagedCount: 1000,
    repliesPercent: 0,
    repliesCount: 0,
    notOnWA: 0,
    failed: 0,
    blocked: 0,
    createdByName: 'Sarah Chen',
    createdDate: 'Oct 24, 15:45'
  },
  {
    id: 'b6',
    name: 'Customer_Retenti...',
    status: 'COMPLETED',
    deliveryProgress: 100,
    sentCount: '50K',
    readCount: '48K',
    engagedPercent: 80,
    engagedCount: 40000,
    repliesPercent: 0,
    repliesCount: 0,
    notOnWA: 0,
    failed: 0,
    blocked: 0,
    createdByName: 'Jordan Smith',
    createdDate: 'Oct 15, 12:00'
  }
];

export const INITIAL_IMPORT_HISTORY: ImportHistoryItem[] = [
  {
    id: 'imp1',
    fileName: 'marketing_leads_oct_v2.csv',
    uploadDate: 'Oct 12, 2023 • 14.2 MB',
    fileSize: '14.2 MB',
    importedCount: 5200,
    duplicatesCount: 12,
    failedCount: 0,
    status: 'Completed'
  },
  {
    id: 'imp2',
    fileName: 'legacy_crm_backup.csv',
    uploadDate: 'Oct 10, 2023 • 42.8 MB',
    fileSize: '42.8 MB',
    importedCount: 7282,
    duplicatesCount: 420,
    failedCount: 21,
    status: 'Issue Detected'
  }
];

export const DEFAULT_LLM_CONFIG: LLMConfig = {
  provider: 'OpenAI',
  model: 'gpt-4o',
  temperature: 0.7,
  maxTokens: 4096,
  topP: 1.0,
  frequencyPenalty: 0.0,
  systemPrompt: 'You are a helpful customer engagement assistant for a high-performance SaaS platform. Your goal is to provide accurate, professional, and efficient support while maintaining a warm tone.'
};

export const DEFAULT_CHANNELS: ChannelConfig = {
  whatsapp: {
    connected: true,
    businessAccountId: 'WABA_92837461500',
    phoneNumberId: 'PNID_12938475',
    accessToken: '••••••••••••••••••••••••••••••••',
    webhookUrl: 'https://api.engagement.com/hooks/wa/v1',
    verifyToken: 'waba_secure_verify_2024_01'
  },
  instagram: {
    connected: false,
    metaBusinessAccountId: '',
    facebookPageId: '',
    instagramAccountId: '',
    facebookAppId: '',
    accessToken: '',
    webhookUrl: 'https://api.engagement.com/hooks/ig/v1',
    verifyToken: 'custom_verification_string',
    autoReplyEnabled: false,
    defaultDmTemplate: 'Hi {{name}}, thanks for reaching out! How can we help today?',
    defaultFollowMessage: 'Thanks for following us! Stay tuned for our latest updates.',
    dailyMessagingLimit: 250,
  }
};

export const BRAND_PRESETS: BrandThemePreset[] = [
  {
    id: 'royal-blue',
    name: 'Royal Blue (Default)',
    primaryColor: '#2563eb',
    secondaryColor: '#0b1c30',
    accentColor: '#3b82f6',
    description: 'Corporate, trustworthy, and enterprise-grade.',
  },
  {
    id: 'emerald-growth',
    name: 'Emerald Growth',
    primaryColor: '#059669',
    secondaryColor: '#064e3b',
    accentColor: '#10b981',
    description: 'Modern fintech, high-conversion growth, sustainability.',
  },
  {
    id: 'violet-spark',
    name: 'Violet Spark & AI',
    primaryColor: '#7c3aed',
    secondaryColor: '#2e1065',
    accentColor: '#8b5cf6',
    description: 'Cutting-edge AI platforms, design systems, and creativity.',
  },
  {
    id: 'crimson-power',
    name: 'Crimson Energy',
    primaryColor: '#dc2626',
    secondaryColor: '#450a0a',
    accentColor: '#ef4444',
    description: 'Bold, high-impact marketing, flash deals, and urgency.',
  },
  {
    id: 'midnight-cyan',
    name: 'Midnight Cyan',
    primaryColor: '#0891b2',
    secondaryColor: '#164e63',
    accentColor: '#06b6d4',
    description: 'Clean SaaS, developer platforms, and cloud infrastructure.',
  },
  {
    id: 'amber-warmth',
    name: 'Amber Glow',
    primaryColor: '#d97706',
    secondaryColor: '#451a03',
    accentColor: '#f59e0b',
    description: 'E-commerce, premium hospitality, and community engagement.',
  },
];

export const DEFAULT_BRAND_GUIDELINES: BrandGuidelines = {
  primaryColor: '#2563eb',
  secondaryColor: '#0b1c30',
  accentColor: '#3b82f6',
  selectedPresetId: 'royal-blue',
  fontFamily: 'Lato',
  brandName: 'Customer Engagement Platform',
  brandVoice: 'Professional, precise, warm, and highly enterprise-focused. Avoid casual slang or hyperbolic sales jargon.',
  footerTemplate: '© 2024 EngagementPlatform Inc. All rights reserved. 100 Enterprise Way, Suite 400.',
};
