'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  RefreshCw,
  Save,
  Sliders,
  Trash2,
  Users,
} from 'lucide-react';
import { EdgeAiLogo } from '@/components/chat/EdgeAiLogo';

interface AnalyticsData {
  totalConversations: number;
  totalUserMessages: number;
  totalMessages: number;
  avgMessagesPerConversation: number;
  totalLeads: number;
  conversionRate: number;
  positiveFeedback: number;
  negativeFeedback: number;
  topQuestions: { question: string; count: number }[];
  unansweredQuestions: { id: string; query: string; reason: string; createdAt: string }[];
  totalTokensUsed: number;
  todayTokensUsed: number;
  dailyTokenLimit: number;
  avgLatencyMs: number;
}

interface ProviderDiagnostics {
  configured: boolean;
  activeProvider: string;
  activeModel: string | null;
  availableKeys: { openai: boolean; gemini: boolean; groq: boolean };
}

interface ConversationSummary {
  id: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  context: Record<string, string | undefined>;
  messages: { id: string; role: string; content: string; createdAt: string; feedback?: string }[];
}

interface LeadItem {
  id: string;
  sessionId: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  requirements: string;
  status: string;
  createdAt: string;
}

interface CustomEntry {
  id: string;
  title: string;
  category: string;
  keywords?: string;
  content: string;
  url?: string;
  updatedAt: string;
}

interface SettingsState {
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
  customKnowledge: CustomEntry[];
}

export function ChatbotAdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [secretConfigured, setSecretConfigured] = useState(true);
  const [secretInput, setSecretInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'analytics' | 'conversations' | 'leads' | 'knowledge'>('analytics');
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [providerDiag, setProviderDiag] = useState<ProviderDiagnostics | null>(null);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [settings, setSettings] = useState<SettingsState | null>(null);
  const [selectedConvo, setSelectedConvo] = useState<ConversationSummary | null>(null);
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  const [newEntry, setNewEntry] = useState({ title: '', category: 'FAQ', keywords: '', content: '', url: '' });

  const loadAllDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [aRes, cRes, kRes] = await Promise.all([
        fetch('/api/admin/chatbot/analytics'),
        fetch('/api/admin/chatbot/conversations'),
        fetch('/api/admin/chatbot/knowledge'),
      ]);

      if (aRes.status === 401 || cRes.status === 401 || kRes.status === 401) {
        setAuthorized(false);
        return;
      }

      const [aJson, cJson, kJson] = await Promise.all([aRes.json(), cRes.json(), kRes.json()]);
      if (aJson.ok) {
        setAnalytics(aJson.analytics);
        setProviderDiag(aJson.providerDiagnostics);
      }
      if (cJson.ok) {
        setConversations(cJson.conversations || []);
        setLeads(cJson.leads || []);
      }
      if (kJson.ok) {
        setSettings(kJson.settings);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/api/admin/auth');
        const json = await res.json();
        setSecretConfigured(Boolean(json.configured));
        setManualMode(Boolean(json.manualMode));
        setAuthorized(Boolean(json.authorized));
        if (json.authorized) {
          await loadAllDashboardData();
        }
      } finally {
        setAuthChecked(true);
      }
    })();
  }, [loadAllDashboardData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: secretInput }),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) {
      setLoginError(json.error || 'Authentication failed.');
      return;
    }
    setSecretInput('');
    setAuthorized(true);
    await loadAllDashboardData();
  }

  async function handleLogout() {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthorized(false);
    setAnalytics(null);
    setConversations([]);
    setLeads([]);
    setSettings(null);
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSaveStatus('Saving...');
    const res = await fetch('/api/admin/chatbot/knowledge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'update_settings',
        settings: {
          enabled: settings.enabled,
          provider: settings.provider,
          model: settings.model,
          welcomeMessage: settings.welcomeMessage,
          companyInfoOverride: settings.companyInfoOverride,
          serviceDescriptionsOverride: settings.serviceDescriptionsOverride,
          pricingInfoOverride: settings.pricingInfoOverride,
          faqOverride: settings.faqOverride,
          contactDetailsOverride: settings.contactDetailsOverride,
          behaviorNotes: settings.behaviorNotes,
          maxOutputTokens: Number(settings.maxOutputTokens),
          dailyTokenLimit: Number(settings.dailyTokenLimit),
          retentionDays: Number(settings.retentionDays),
        },
      }),
    });
    const json = await res.json();
    if (json.ok) {
      setSettings(json.settings);
      setProviderDiag(json.providerDiagnostics);
      setSaveStatus('Settings updated.');
    } else {
      setSaveStatus(json.error || 'Failed to save.');
    }
    setTimeout(() => setSaveStatus(null), 3000);
  }

  async function handleAddKnowledgeEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!newEntry.title.trim() || !newEntry.content.trim()) return;
    const res = await fetch('/api/admin/chatbot/knowledge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'add_entry',
        entry: newEntry,
      }),
    });
    const json = await res.json();
    if (json.ok && settings) {
      setSettings({
        ...settings,
        customKnowledge: [json.entry, ...settings.customKnowledge],
      });
      setNewEntry({ title: '', category: 'FAQ', keywords: '', content: '', url: '' });
    }
  }

  async function handleDeleteEntry(entryId: string) {
    const res = await fetch('/api/admin/chatbot/knowledge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete_entry', entryId }),
    });
    const json = await res.json();
    if (json.ok && settings) {
      setSettings({
        ...settings,
        customKnowledge: settings.customKnowledge.filter((k) => k.id !== entryId),
      });
    }
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center">
        <p className="text-sm text-[#A1A1A1]">Checking administrator session...</p>
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-md rounded-2xl bg-[#171717] border border-white/10 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <EdgeAiLogo variant="avatar" size={40} />
            <div>
              <h1 className="text-lg font-semibold text-white">EDGE AI Admin Portal</h1>
              <p className="text-xs text-[#A1A1A1]">Protected Management Dashboard</p>
            </div>
          </div>

          {!secretConfigured && (
            <div className="rounded-xl bg-[#101010] border border-amber-400/30 p-3.5 text-xs text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <div>
                <p className="font-semibold">Admin secret not configured</p>
                <p className="text-[#A1A1A1] mt-1">
                  Set <code className="text-[#C8FF32]">ADMIN_API_SECRET</code> (at least 8 characters) in{' '}
                  <code>.env.local</code> to unlock this dashboard.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-secret" className="block text-xs font-medium text-[#A1A1A1] mb-1.5">
                Administrator Access Key
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-secret"
                  type="password"
                  required
                  value={secretInput}
                  onChange={(e) => setSecretInput(e.target.value)}
                  placeholder="Enter ADMIN_API_SECRET"
                  className="w-full rounded-xl bg-[#101010] border border-white/10 pl-9 pr-3 py-2.5 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#C8FF32]/50"
                />
              </div>
            </div>

            {loginError && <p className="text-xs text-red-400">{loginError}</p>}

            <button
              type="submit"
              disabled={!secretConfigured}
              className="w-full rounded-xl bg-[#C8FF32] hover:bg-[#D8FF65] disabled:opacity-40 text-[#0B0B0B] font-semibold py-2.5 text-sm transition-colors"
            >
              Sign In to Dashboard
            </button>
          </form>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#A1A1A1] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to LeadEdge website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white pt-24 pb-16 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <EdgeAiLogo variant="avatar" size={40} />
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-1.5">
                <span>EDGE</span>
                <span className="text-[#C8FF32]">AI</span>
                <span className="text-white font-medium">Console</span>
              </h1>
              <p className="text-xs text-[#A1A1A1]">
                Mode:{' '}
                <span className="text-white font-medium">
                  {providerDiag?.configured
                    ? `Live AI (${providerDiag.activeProvider} · ${providerDiag.activeModel})`
                    : 'Built-in Manual Assistant (Works without external API keys)'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadAllDashboardData()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#171717] hover:bg-[#242424] border border-white/10 text-xs text-white transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            {!manualMode && (
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#171717] hover:bg-[#242424] border border-white/10 text-xs text-[#A1A1A1] hover:text-white transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'analytics', label: 'Analytics & Telemetry', icon: Activity },
            { id: 'conversations', label: `Conversations (${conversations.length})`, icon: MessageSquare },
            { id: 'leads', label: `Captured Leads (${leads.length})`, icon: Users },
            { id: 'knowledge', label: 'Knowledge & Controls', icon: Sliders },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#C8FF32] text-[#0B0B0B] border-[#C8FF32]'
                    : 'bg-[#171717] text-[#A1A1A1] hover:text-white border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Analytics Tab */}
        {activeTab === 'analytics' && analytics && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-[#171717] border border-white/10 p-5">
                <p className="text-xs text-[#A1A1A1]">Total Conversations</p>
                <p className="text-2xl font-bold text-white mt-1">{analytics.totalConversations}</p>
                <p className="text-[11px] text-[#777777] mt-1">
                  Avg {analytics.avgMessagesPerConversation} msgs / session
                </p>
              </div>
              <div className="rounded-2xl bg-[#171717] border border-white/10 p-5">
                <p className="text-xs text-[#A1A1A1]">Captured Leads &amp; Conversion</p>
                <p className="text-2xl font-bold text-[#C8FF32] mt-1">
                  {analytics.totalLeads}{' '}
                  <span className="text-sm font-medium text-[#A1A1A1]">({analytics.conversionRate}%)</span>
                </p>
                <p className="text-[11px] text-[#777777] mt-1">Confirmed in-chat inquiries only</p>
              </div>
              <div className="rounded-2xl bg-[#171717] border border-white/10 p-5">
                <p className="text-xs text-[#A1A1A1]">Today Token Usage</p>
                <p className="text-2xl font-bold text-white mt-1">
                  {analytics.todayTokensUsed.toLocaleString()}
                </p>
                <p className="text-[11px] text-[#777777] mt-1">
                  Daily limit: {analytics.dailyTokenLimit.toLocaleString()} tokens
                </p>
              </div>
              <div className="rounded-2xl bg-[#171717] border border-white/10 p-5">
                <p className="text-xs text-[#A1A1A1]">Feedback &amp; Avg Latency</p>
                <p className="text-2xl font-bold text-white mt-1">
                  +{analytics.positiveFeedback} / -{analytics.negativeFeedback}
                </p>
                <p className="text-[11px] text-[#777777] mt-1">
                  Avg response time: {analytics.avgLatencyMs ? `${analytics.avgLatencyMs} ms` : 'No completed runs'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#171717] border border-white/10 p-5 space-y-3">
                <h2 className="text-sm font-semibold text-white">Frequently Asked Questions (Recorded)</h2>
                {analytics.topQuestions.length === 0 ? (
                  <p className="text-xs text-[#777777]">No recorded user messages yet.</p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {analytics.topQuestions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between gap-3 rounded-lg bg-[#101010] border border-white/5 px-3 py-2"
                      >
                        <span className="text-[#EAEAEA] truncate">{item.question}</span>
                        <span className="text-[#C8FF32] font-semibold shrink-0">{item.count}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-2xl bg-[#171717] border border-white/10 p-5 space-y-3">
                <h2 className="text-sm font-semibold text-white">Unanswered or Flagged Queries</h2>
                {analytics.unansweredQuestions.length === 0 ? (
                  <p className="text-xs text-[#777777]">No unanswered or negatively rated queries recorded.</p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {analytics.unansweredQuestions.map((u) => (
                      <li
                        key={u.id}
                        className="rounded-lg bg-[#101010] border border-white/5 px-3 py-2 space-y-1"
                      >
                        <p className="text-[#EAEAEA]">{u.query}</p>
                        <p className="text-[11px] text-[#777777]">
                          Reason: {u.reason} · {new Date(u.createdAt).toLocaleString()}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Conversations Tab */}
        {activeTab === 'conversations' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#171717] border border-white/10 p-4 space-y-2 max-h-[600px] overflow-y-auto">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#A1A1A1] mb-2">
                Recent Sessions
              </h2>
              {conversations.length === 0 ? (
                <p className="text-xs text-[#777777]">No sessions recorded yet.</p>
              ) : (
                conversations.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedConvo(c)}
                    className={`w-full text-left rounded-xl p-3 border text-xs transition-colors ${
                      selectedConvo?.id === c.id
                        ? 'bg-[#242424] border-[#C8FF32]/40'
                        : 'bg-[#101010] border-white/5 hover:border-white/15'
                    }`}
                  >
                    <p className="font-medium text-white truncate">
                      {c.context?.selectedService || 'General Inquiry'} · {c.messageCount} msgs
                    </p>
                    <p className="text-[11px] text-[#777777] mt-0.5">
                      {new Date(c.updatedAt).toLocaleString()}
                    </p>
                  </button>
                ))
              )}
            </div>

            <div className="lg:col-span-2 rounded-2xl bg-[#171717] border border-white/10 p-5 space-y-4 max-h-[600px] overflow-y-auto">
              {!selectedConvo ? (
                <p className="text-xs text-[#777777]">Select a conversation session on the left to inspect its transcript.</p>
              ) : (
                <>
                  <div className="border-b border-white/10 pb-3 flex items-center justify-between text-xs">
                    <span className="text-[#A1A1A1] font-mono">Session: {selectedConvo.id}</span>
                    <span className="text-[#C8FF32]">
                      {selectedConvo.context?.businessType || selectedConvo.context?.currentTopic || 'Active context'}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {selectedConvo.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`rounded-xl p-3 text-xs ${
                          m.role === 'user'
                            ? 'bg-[#242424] border border-white/10 ml-8'
                            : 'bg-[#101010] border border-white/5 mr-8'
                        }`}
                      >
                        <div className="flex justify-between text-[10.5px] text-[#777777] mb-1">
                          <span className="uppercase font-semibold">{m.role}</span>
                          <span>{new Date(m.createdAt).toLocaleTimeString()}</span>
                        </div>
                        <p className="text-[#EAEAEA] whitespace-pre-wrap">{m.content}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Leads Tab */}
        {activeTab === 'leads' && (
          <div className="rounded-2xl bg-[#171717] border border-white/10 p-5">
            <h2 className="text-sm font-semibold text-white mb-4">Confirmed Chatbot Leads</h2>
            {leads.length === 0 ? (
              <p className="text-xs text-[#777777]">No confirmed leads captured from chat yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-[#A1A1A1]">
                      <th className="py-2 pr-4">Name</th>
                      <th className="py-2 pr-4">Contact</th>
                      <th className="py-2 pr-4">Service</th>
                      <th className="py-2 pr-4">Requirements</th>
                      <th className="py-2">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {leads.map((l) => (
                      <tr key={l.id}>
                        <td className="py-3 pr-4 font-medium text-white">
                          {l.name}
                          {l.company && <span className="block text-[#777777] text-[11px]">{l.company}</span>}
                        </td>
                        <td className="py-3 pr-4 text-[#EAEAEA]">
                          {l.email}
                          {l.phone && <span className="block text-[#777777] text-[11px]">{l.phone}</span>}
                        </td>
                        <td className="py-3 pr-4 text-[#C8FF32]">{l.service || 'General'}</td>
                        <td className="py-3 pr-4 text-[#A1A1A1] max-w-sm">{l.requirements}</td>
                        <td className="py-3 text-[#777777] whitespace-nowrap">
                          {new Date(l.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Knowledge & Controls Tab */}
        {activeTab === 'knowledge' && settings && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleSaveSettings}
              className="rounded-2xl bg-[#171717] border border-white/10 p-5 space-y-4 text-xs"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">General &amp; Manual Controls</h2>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.enabled}
                    onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
                    className="accent-[#C8FF32]"
                  />
                  <span className="text-white font-medium">Chatbot Enabled</span>
                </label>
              </div>

              <div>
                <label className="block text-[#A1A1A1] mb-1">Welcome Greeting</label>
                <input
                  type="text"
                  value={settings.welcomeMessage}
                  onChange={(e) => setSettings({ ...settings, welcomeMessage: e.target.value })}
                  className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-[#A1A1A1] mb-1">Approved Pricing / Packages Notes</label>
                <textarea
                  rows={2}
                  value={settings.pricingInfoOverride}
                  onChange={(e) => setSettings({ ...settings, pricingInfoOverride: e.target.value })}
                  placeholder="Optional notes on current packages or pricing guidance..."
                  className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-[#A1A1A1] mb-1">Custom Assistant Tone / Behavior Notes</label>
                <textarea
                  rows={2}
                  value={settings.behaviorNotes}
                  onChange={(e) => setSettings({ ...settings, behaviorNotes: e.target.value })}
                  placeholder="Optional instructions for how the assistant should reply..."
                  className="w-full rounded-lg bg-[#101010] border border-white/10 px-2.5 py-2 text-white"
                />
              </div>

              <details className="rounded-xl bg-[#101010] border border-white/10 p-3">
                <summary className="cursor-pointer text-[#A1A1A1] hover:text-white font-medium">
                  Optional: External AI API &amp; Retention Settings
                </summary>
                <div className="mt-3 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[#A1A1A1] mb-1">Provider Preference</label>
                      <select
                        value={settings.provider}
                        onChange={(e) =>
                          setSettings({ ...settings, provider: e.target.value as SettingsState['provider'] })
                        }
                        className="w-full rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                      >
                        <option value="auto">Auto (Built-in fallback if no key)</option>
                        <option value="openai">OpenAI</option>
                        <option value="gemini">Google Gemini</option>
                        <option value="groq">Groq</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[#A1A1A1] mb-1">Model Override (optional)</label>
                      <input
                        type="text"
                        value={settings.model}
                        onChange={(e) => setSettings({ ...settings, model: e.target.value })}
                        placeholder="e.g. gpt-4o-mini or gemini-2.5-flash"
                        className="w-full rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[#A1A1A1] mb-1">Max Output Tokens</label>
                      <input
                        type="number"
                        min={150}
                        max={2048}
                        value={settings.maxOutputTokens}
                        onChange={(e) => setSettings({ ...settings, maxOutputTokens: Number(e.target.value) })}
                        className="w-full rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[#A1A1A1] mb-1">Daily Token Cap</label>
                      <input
                        type="number"
                        min={5000}
                        value={settings.dailyTokenLimit}
                        onChange={(e) => setSettings({ ...settings, dailyTokenLimit: Number(e.target.value) })}
                        className="w-full rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[#A1A1A1] mb-1">Retention (Days)</label>
                      <input
                        type="number"
                        min={1}
                        max={365}
                        value={settings.retentionDays}
                        onChange={(e) => setSettings({ ...settings, retentionDays: Number(e.target.value) })}
                        className="w-full rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                      />
                    </div>
                  </div>
                </div>
              </details>

              <div className="flex items-center justify-between pt-2">
                <span className="text-[#C8FF32]">{saveStatus || ''}</span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C8FF32] hover:bg-[#D8FF65] text-[#0B0B0B] font-semibold px-4 py-2 transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Configuration
                </button>
              </div>
            </form>

            {/* Manual Q&A / Custom Knowledge Entries */}
            <div className="rounded-2xl bg-[#171717] border border-white/10 p-5 space-y-4 text-xs">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#C8FF32]" />
                <h2 className="text-sm font-semibold text-white">Manual Q&amp;A &amp; Custom Knowledge</h2>
              </div>

              <form onSubmit={handleAddKnowledgeEntry} className="space-y-2.5 bg-[#101010] border border-white/5 p-3.5 rounded-xl">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={newEntry.title}
                    onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                    placeholder="Question or topic title *"
                    className="rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                  />
                  <input
                    type="text"
                    required
                    value={newEntry.category}
                    onChange={(e) => setNewEntry({ ...newEntry, category: e.target.value })}
                    placeholder="Category (e.g. FAQ, Offer)"
                    className="rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newEntry.keywords}
                    onChange={(e) => setNewEntry({ ...newEntry, keywords: e.target.value })}
                    placeholder="Trigger keywords (comma-separated)"
                    className="rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                  />
                  <input
                    type="text"
                    value={newEntry.url}
                    onChange={(e) => setNewEntry({ ...newEntry, url: e.target.value })}
                    placeholder="Optional page link (e.g. /services/seo)"
                    className="rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  value={newEntry.content}
                  onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
                  placeholder="Manual reply or verified fact *"
                  className="w-full rounded-lg bg-[#171717] border border-white/10 px-2.5 py-2 text-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C8FF32] hover:bg-[#D8FF65] px-3.5 py-2 text-[#0B0B0B] font-semibold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Manual Reply
                </button>
              </form>

              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {settings.customKnowledge.length === 0 ? (
                  <p className="text-[#777777]">
                    No custom entries added yet. Built-in verified website services, FAQs, case studies, and contact details are active automatically.
                  </p>
                ) : (
                  settings.customKnowledge.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-xl bg-[#101010] border border-white/5 p-3 flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-white">
                          {entry.title}{' '}
                          <span className="text-[10.5px] font-normal text-[#C8FF32]">({entry.category})</span>
                        </p>
                        <p className="text-[#A1A1A1] mt-1">{entry.content}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteEntry(entry.id)}
                        className="p-1.5 rounded text-[#777777] hover:text-red-400"
                        aria-label="Delete knowledge item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
