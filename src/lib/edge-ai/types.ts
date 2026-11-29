export type ChatRole = 'user' | 'assistant';

export interface StoredMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  feedback?: 'up' | 'down';
  error?: boolean;
  provider?: string;
  model?: string;
}

export interface ConversationContext {
  currentTopic?: string;
  selectedService?: string;
  businessType?: string;
  goals?: string;
  website?: string;
  budget?: string;
  preferredLanguage?: string;
}

export interface ChatSession {
  id: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  summary?: string;
  context: ConversationContext;
  messages: StoredMessage[];
}

export interface LeadRecord {
  id: string;
  sessionId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  website?: string;
  service?: string;
  requirements: string;
  budget?: string;
  preferredContactMethod?: string;
  preferredTime?: string;
  status: 'new' | 'contacted' | 'archived';
  createdAt: string;
}

export interface FeedbackRecord {
  id: string;
  sessionId: string;
  messageId: string;
  rating: 'up' | 'down';
  querySnippet: string;
  comment?: string;
  createdAt: string;
}

export interface UsageEvent {
  id: string;
  sessionId: string;
  provider: string;
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  latencyMs: number;
  status: 'success' | 'error' | 'unavailable';
  createdAt: string;
}

export interface CustomKnowledgeEntry {
  id: string;
  title: string;
  category: string;
  keywords?: string;
  content: string;
  url?: string;
  updatedAt: string;
}

export interface ChatbotSettings {
  enabled: boolean;
  provider: 'auto' | 'openai' | 'gemini' | 'groq';
  model: string;
  welcomeMessage: string;
  companyInfoOverride: string;
  serviceDescriptionsOverride: string;
  pricingInfoOverride: string;
  faqOverride: string;
  contactDetailsOverride: string;
  behaviorNotes: string;
  maxOutputTokens: number;
  dailyTokenLimit: number;
  retentionDays: number;
  customKnowledge: CustomKnowledgeEntry[];
}

export interface KnowledgeChunk {
  id: string;
  title: string;
  category: string;
  url: string;
  content: string;
  keywords: string[];
}
