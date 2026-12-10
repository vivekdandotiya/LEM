import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  ChatbotSettings,
  ChatSession,
  ConversationContext,
  CustomKnowledgeEntry,
  FeedbackRecord,
  LeadRecord,
  StoredMessage,
  UsageEvent,
} from './types';

interface UnansweredRecord {
  id: string;
  sessionId: string;
  query: string;
  reason: 'ai_unavailable' | 'negative_feedback' | 'missing_info';
  createdAt: string;
}

interface EdgeAiDatabase {
  settings: ChatbotSettings;
  sessions: Record<string, ChatSession>;
  leads: LeadRecord[];
  feedback: FeedbackRecord[];
  usageEvents: UsageEvent[];
  unanswered: UnansweredRecord[];
}

const DATA_DIR = path.join(process.cwd(), '.edge-ai-data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

const DEFAULT_SETTINGS: ChatbotSettings = {
  enabled: true,
  provider: 'auto',
  model: '',
  welcomeMessage:
    "Hi! I'm EDGE AI, the LeadEdge Marketing Agency assistant. How can I help you today?",
  companyInfoOverride: '',
  serviceDescriptionsOverride: '',
  pricingInfoOverride: '',
  faqOverride: '',
  contactDetailsOverride: '',
  behaviorNotes: '',
  maxOutputTokens: Number(process.env.EDGE_AI_MAX_TOKENS) || 650,
  dailyTokenLimit: Number(process.env.EDGE_AI_DAILY_TOKEN_LIMIT) || 250000,
  retentionDays: 30,
  customKnowledge: [],
};

const DEFAULT_DB: EdgeAiDatabase = {
  settings: DEFAULT_SETTINGS,
  sessions: {},
  leads: [],
  feedback: [],
  usageEvents: [],
  unanswered: [],
};

declare global {
  var __edgeAiWriteQueue: Promise<unknown> | undefined;
  var __edgeAiMemoryDb: EdgeAiDatabase | undefined;
}

async function readDatabase(): Promise<EdgeAiDatabase> {
  if (globalThis.__edgeAiMemoryDb) {
    return globalThis.__edgeAiMemoryDb;
  }
  try {
    const raw = await fs.readFile(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<EdgeAiDatabase>;
    const db: EdgeAiDatabase = {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      sessions: parsed.sessions || {},
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : [],
      usageEvents: Array.isArray(parsed.usageEvents) ? parsed.usageEvents : [],
      unanswered: Array.isArray(parsed.unanswered) ? parsed.unanswered : [],
    };
    globalThis.__edgeAiMemoryDb = db;
    return db;
  } catch {
    const db: EdgeAiDatabase = {
      settings: { ...DEFAULT_SETTINGS, customKnowledge: [] },
      sessions: {},
      leads: [],
      feedback: [],
      usageEvents: [],
      unanswered: [],
    };
    globalThis.__edgeAiMemoryDb = db;
    return db;
  }
}

async function writeDatabase(db: EdgeAiDatabase): Promise<void> {
  globalThis.__edgeAiMemoryDb = db;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), 'utf8');
  } catch {
    // Keep serving cleanly from in-memory cache if OneDrive or filesystem locks db.json
  }
}

function serializeDbMutation<T>(fn: (db: EdgeAiDatabase) => Promise<T> | T): Promise<T> {
  const prev = globalThis.__edgeAiWriteQueue || Promise.resolve();
  const next = prev
    .catch(() => undefined)
    .then(async () => {
      const db = await readDatabase();
      const result = await fn(db);
      pruneExpiredRecords(db);
      await writeDatabase(db);
      return result;
    });
  globalThis.__edgeAiWriteQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

function pruneExpiredRecords(db: EdgeAiDatabase): void {
  const days = Math.max(1, Math.min(365, db.settings.retentionDays || 30));
  const cutoffMs = Date.now() - days * 24 * 60 * 60 * 1000;

  for (const [id, session] of Object.entries(db.sessions)) {
    if (new Date(session.updatedAt).getTime() < cutoffMs) {
      delete db.sessions[id];
    }
  }
  db.usageEvents = db.usageEvents.filter((e) => new Date(e.createdAt).getTime() >= cutoffMs);
  db.unanswered = db.unanswered.filter((u) => new Date(u.createdAt).getTime() >= cutoffMs);
}

export function extractContextFromMessage(
  userText: string,
  prev: ConversationContext
): ConversationContext {
  const next: ConversationContext = { ...prev };
  const lower = userText.toLowerCase();

  // Language detection (Devanagari script or clear Hinglish markers)
  if (/[\u0900-\u097F]/.test(userText)) {
    next.preferredLanguage = 'Hindi';
  } else if (/\b(kya|kaise|kitna|chahiye|batao|haan|nahi|mere|hamara|karna hai)\b/i.test(lower)) {
    next.preferredLanguage = 'Hinglish';
  }

  // Service interest extraction (typo-tolerant for common queries)
  if (/\b(seo|seoo|local seo|google maps|search engine|ranking|organic traffic)\b/i.test(lower)) {
    next.selectedService = 'Search & SEO';
    next.currentTopic = 'Search & SEO';
  } else if (/\b(ppc|googl\w* ads|paid ads|meta ads|facebook ads|facbook|instagram ads|roas|ad spend)\b/i.test(lower)) {
    next.selectedService = 'Paid Media & Ads';
    next.currentTopic = 'Paid Advertising';
  } else if (/\b(website|webiste|web dev|next\.?js|landing page|ecommerce|storefront|redesign)\b/i.test(lower)) {
    next.selectedService = 'Web Development';
    next.currentTopic = 'Web Development';
  } else if (/\b(social|socila|soical|instagram|instgram|tiktok|reels|content|video|photo|followers|engagement)\b/i.test(lower)) {
    next.selectedService = 'Social Media & Creative';
    next.currentTopic = 'Social Media & Creative';
  } else if (/\b(email|emial|klaviyo|retention|lifecycle|automation|newsletter)\b/i.test(lower)) {
    next.selectedService = 'Email Marketing';
    next.currentTopic = 'Email Marketing';
  } else if (/\b(price|prcing|pricing|cost|retainer|quote|budget|kitna)\b/i.test(lower)) {
    next.currentTopic = 'Pricing & Scope';
  }

  // Website detection
  const urlMatch = userText.match(/\b((?:https?:\/\/)?(?:www\.)?[a-z0-9-]+\.[a-z]{2,}(?:\/[^\s]*)?)\b/i);
  if (urlMatch && !urlMatch[1].includes('@')) {
    next.website = urlMatch[1];
  }

  // Budget extraction
  const budgetMatch = userText.match(/(?:[$£€]\s?\d[\d,]*(?:\s*[kKmM])?(?:\s*[-–]\s*[$£€]?\s?\d[\d,]*(?:\s*[kKmM])?)?)/);
  if (budgetMatch) {
    next.budget = budgetMatch[0];
  }

  // Business type heuristic
  const bizMatch = userText.match(/\b(?:we run|i run|i have|we are|my business is|for our|our)\s+(?:a|an)?\s*([a-z0-9 &/-]{3,40}?)(?:\.|,|\bin\b|\band\b|$)/i);
  if (bizMatch && bizMatch[1]) {
    next.businessType = bizMatch[1].trim();
  }

  return next;
}

function summarizeConversationIfLong(session: ChatSession): string | undefined {
  if (session.messages.length <= 10) return session.summary;
  const earlier = session.messages.slice(0, -8);
  const userHighlights = earlier
    .filter((m) => m.role === 'user')
    .slice(-4)
    .map((m) => m.content.slice(0, 120))
    .join(' | ');
  const parts: string[] = [];
  if (session.context.businessType) parts.push(`Business: ${session.context.businessType}`);
  if (session.context.selectedService) parts.push(`Service interest: ${session.context.selectedService}`);
  if (session.context.budget) parts.push(`Budget: ${session.context.budget}`);
  if (userHighlights) parts.push(`Earlier user points: ${userHighlights}`);
  return parts.join('. ');
}

export async function getSettings(): Promise<ChatbotSettings> {
  const db = await readDatabase();
  return db.settings;
}

export async function updateSettings(patch: Partial<ChatbotSettings>): Promise<ChatbotSettings> {
  return serializeDbMutation((db) => {
    db.settings = {
      ...db.settings,
      ...patch,
      maxOutputTokens: Math.max(150, Math.min(2048, Number(patch.maxOutputTokens ?? db.settings.maxOutputTokens) || 650)),
      dailyTokenLimit: Math.max(5000, Math.min(5000000, Number(patch.dailyTokenLimit ?? db.settings.dailyTokenLimit) || 250000)),
      retentionDays: Math.max(1, Math.min(365, Number(patch.retentionDays ?? db.settings.retentionDays) || 30)),
    };
    return db.settings;
  });
}

export async function addCustomKnowledgeEntry(
  entry: Omit<CustomKnowledgeEntry, 'id' | 'updatedAt'>
): Promise<CustomKnowledgeEntry> {
  return serializeDbMutation((db) => {
    const item: CustomKnowledgeEntry = {
      id: `ck-${crypto.randomUUID()}`,
      title: entry.title.trim(),
      category: entry.category.trim() || 'Custom',
      keywords: entry.keywords?.trim() || undefined,
      content: entry.content.trim(),
      url: entry.url?.trim() || undefined,
      updatedAt: new Date().toISOString(),
    };
    db.settings.customKnowledge.unshift(item);
    return item;
  });
}

export async function deleteCustomKnowledgeEntry(id: string): Promise<boolean> {
  return serializeDbMutation((db) => {
    const before = db.settings.customKnowledge.length;
    db.settings.customKnowledge = db.settings.customKnowledge.filter((k) => k.id !== id);
    return db.settings.customKnowledge.length < before;
  });
}

export async function createSession(existingId?: string): Promise<ChatSession> {
  return serializeDbMutation((db) => {
    const id = existingId && /^[a-zA-Z0-9_-]{8,64}$/.test(existingId) ? existingId : crypto.randomUUID();
    const now = new Date().toISOString();
    const session: ChatSession = {
      id,
      createdAt: now,
      updatedAt: now,
      messageCount: 0,
      context: {},
      messages: [],
    };
    db.sessions[id] = session;
    return session;
  });
}

export async function getSession(sessionId: string): Promise<ChatSession | null> {
  const db = await readDatabase();
  return db.sessions[sessionId] || null;
}

export async function deleteSession(sessionId: string): Promise<boolean> {
  return serializeDbMutation((db) => {
    if (!db.sessions[sessionId]) return false;
    delete db.sessions[sessionId];
    return true;
  });
}

export async function appendUserMessage(
  sessionId: string,
  content: string,
  regenerateLastAssistant = false
): Promise<{ session: ChatSession; userMessage: StoredMessage; isDuplicateOrRegenerate: boolean }> {
  return serializeDbMutation((db) => {
    const now = new Date().toISOString();
    let session = db.sessions[sessionId];
    if (!session) {
      session = {
        id: sessionId,
        createdAt: now,
        updatedAt: now,
        messageCount: 0,
        context: {},
        messages: [],
      };
      db.sessions[sessionId] = session;
    }

    if (regenerateLastAssistant && session.messages.length > 0) {
      const last = session.messages[session.messages.length - 1];
      if (last.role === 'assistant') {
        session.messages.pop();
      }
      const lastUser = [...session.messages].reverse().find((m) => m.role === 'user');
      if (lastUser) {
        session.updatedAt = now;
        return { session, userMessage: lastUser, isDuplicateOrRegenerate: true };
      }
    }

    const userMessage: StoredMessage = {
      id: `msg-${crypto.randomUUID()}`,
      role: 'user',
      content,
      createdAt: now,
    };
    session.messages.push(userMessage);
    session.messageCount = session.messages.length;
    session.updatedAt = now;
    session.context = extractContextFromMessage(content, session.context);
    session.summary = summarizeConversationIfLong(session);

    return { session, userMessage, isDuplicateOrRegenerate: false };
  });
}

export async function appendAssistantMessage(params: {
  sessionId: string;
  content: string;
  provider?: string;
  model?: string;
  error?: boolean;
}): Promise<StoredMessage> {
  return serializeDbMutation((db) => {
    const now = new Date().toISOString();
    const session = db.sessions[params.sessionId];
    const msg: StoredMessage = {
      id: `msg-${crypto.randomUUID()}`,
      role: 'assistant',
      content: params.content,
      createdAt: now,
      provider: params.provider,
      model: params.model,
      error: params.error,
    };
    if (session) {
      session.messages.push(msg);
      session.messageCount = session.messages.length;
      session.updatedAt = now;
      session.summary = summarizeConversationIfLong(session);
    }
    return msg;
  });
}

export async function recordFeedback(params: {
  sessionId: string;
  messageId: string;
  rating: 'up' | 'down';
  comment?: string;
}): Promise<boolean> {
  return serializeDbMutation((db) => {
    const session = db.sessions[params.sessionId];
    if (!session) return false;
    const msgIdx = session.messages.findIndex((m) => m.id === params.messageId);
    if (msgIdx === -1) return false;
    session.messages[msgIdx].feedback = params.rating;

    // Find preceding user message as snippet
    let querySnippet = '';
    for (let i = msgIdx - 1; i >= 0; i--) {
      if (session.messages[i].role === 'user') {
        querySnippet = session.messages[i].content.slice(0, 160);
        break;
      }
    }

    const existing = db.feedback.find(
      (f) => f.sessionId === params.sessionId && f.messageId === params.messageId
    );
    if (existing) {
      existing.rating = params.rating;
      existing.comment = params.comment;
    } else {
      db.feedback.push({
        id: `fb-${crypto.randomUUID()}`,
        sessionId: params.sessionId,
        messageId: params.messageId,
        rating: params.rating,
        querySnippet,
        comment: params.comment,
        createdAt: new Date().toISOString(),
      });
    }

    if (params.rating === 'down' && querySnippet) {
      db.unanswered.push({
        id: `ua-${crypto.randomUUID()}`,
        sessionId: params.sessionId,
        query: querySnippet,
        reason: 'negative_feedback',
        createdAt: new Date().toISOString(),
      });
    }

    return true;
  });
}

export async function saveLeadRecord(params: {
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
}): Promise<{ lead: LeadRecord; duplicate: boolean }> {
  return serializeDbMutation((db) => {
    const normalizedEmail = params.email.trim().toLowerCase();
    const existing = db.leads.find(
      (l) => l.sessionId === params.sessionId && l.email.toLowerCase() === normalizedEmail
    );
    if (existing) {
      return { lead: existing, duplicate: true };
    }

    const lead: LeadRecord = {
      id: `lead-${crypto.randomUUID()}`,
      sessionId: params.sessionId,
      name: params.name.trim(),
      email: normalizedEmail,
      phone: params.phone?.trim() || undefined,
      company: params.company?.trim() || undefined,
      website: params.website?.trim() || undefined,
      service: params.service?.trim() || undefined,
      requirements: params.requirements.trim(),
      budget: params.budget?.trim() || undefined,
      preferredContactMethod: params.preferredContactMethod?.trim() || undefined,
      preferredTime: params.preferredTime?.trim() || undefined,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    db.leads.unshift(lead);
    return { lead, duplicate: false };
  });
}

export async function hasLeadForSession(sessionId: string): Promise<boolean> {
  const db = await readDatabase();
  return db.leads.some((l) => l.sessionId === sessionId);
}

export async function recordUsageEvent(
  event: Omit<UsageEvent, 'id' | 'createdAt'>
): Promise<void> {
  await serializeDbMutation((db) => {
    db.usageEvents.push({
      ...event,
      id: `use-${crypto.randomUUID()}`,
      createdAt: new Date().toISOString(),
    });
  });
}

export async function recordUnansweredQuery(params: {
  sessionId: string;
  query: string;
  reason: 'ai_unavailable' | 'negative_feedback' | 'missing_info';
}): Promise<void> {
  await serializeDbMutation((db) => {
    db.unanswered.unshift({
      id: `ua-${crypto.randomUUID()}`,
      sessionId: params.sessionId,
      query: params.query.slice(0, 220),
      reason: params.reason,
      createdAt: new Date().toISOString(),
    });
    if (db.unanswered.length > 200) {
      db.unanswered = db.unanswered.slice(0, 200);
    }
  });
}

export async function getTodayTotalTokens(): Promise<number> {
  const db = await readDatabase();
  const todayPrefix = new Date().toISOString().slice(0, 10);
  return db.usageEvents
    .filter((e) => e.createdAt.startsWith(todayPrefix))
    .reduce((sum, e) => sum + (e.totalTokens || 0), 0);
}

export async function getAdminAnalytics() {
  const db = await readDatabase();
  const sessions = Object.values(db.sessions);
  const totalConversations = sessions.length;
  const totalUserMessages = sessions.reduce(
    (sum, s) => sum + s.messages.filter((m) => m.role === 'user').length,
    0
  );
  const totalMessages = sessions.reduce((sum, s) => sum + s.messages.length, 0);
  const avgMessagesPerConversation =
    totalConversations > 0 ? Number((totalMessages / totalConversations).toFixed(1)) : 0;

  const totalLeads = db.leads.length;
  const conversionRate =
    totalConversations > 0 ? Number(((totalLeads / totalConversations) * 100).toFixed(1)) : 0;

  const positiveFeedback = db.feedback.filter((f) => f.rating === 'up').length;
  const negativeFeedback = db.feedback.filter((f) => f.rating === 'down').length;

  // Compute genuine question frequencies from real user messages
  const questionFreq = new Map<string, number>();
  for (const s of sessions) {
    for (const m of s.messages) {
      if (m.role === 'user') {
        const normalized = m.content.trim().slice(0, 120);
        if (normalized.length > 6) {
          questionFreq.set(normalized, (questionFreq.get(normalized) || 0) + 1);
        }
      }
    }
  }
  const topQuestions = Array.from(questionFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([question, count]) => ({ question, count }));

  // Token usage aggregation
  const totalTokensUsed = db.usageEvents.reduce((sum, e) => sum + (e.totalTokens || 0), 0);
  const successEvents = db.usageEvents.filter((e) => e.status === 'success');
  const avgLatencyMs =
    successEvents.length > 0
      ? Math.round(
          successEvents.reduce((sum, e) => sum + e.latencyMs, 0) / successEvents.length
        )
      : 0;
  const todayTokensUsed = db.usageEvents
    .filter((e) => e.createdAt.startsWith(new Date().toISOString().slice(0, 10)))
    .reduce((sum, e) => sum + (e.totalTokens || 0), 0);

  return {
    totalConversations,
    totalUserMessages,
    totalMessages,
    avgMessagesPerConversation,
    totalLeads,
    conversionRate,
    positiveFeedback,
    negativeFeedback,
    topQuestions,
    unansweredQuestions: db.unanswered.slice(0, 20),
    totalTokensUsed,
    todayTokensUsed,
    dailyTokenLimit: db.settings.dailyTokenLimit,
    avgLatencyMs,
    recentUsageEvents: db.usageEvents.slice(-20).reverse(),
  };
}

export async function getAdminConversationsAndLeads() {
  const db = await readDatabase();
  const conversations = Object.values(db.sessions)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 50)
    .map((s) => ({
      id: s.id,
      createdAt: s.createdAt,
      updatedAt: s.updatedAt,
      messageCount: s.messages.length,
      context: s.context,
      summary: s.summary,
      messages: s.messages.slice(-30),
    }));

  return {
    conversations,
    leads: db.leads.slice(0, 100),
    feedback: db.feedback.slice(-50).reverse(),
  };
}
