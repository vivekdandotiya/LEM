import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdminAuthorized, sanitizeUserText } from '@/lib/edge-ai/security';
import {
  addCustomKnowledgeEntry,
  deleteCustomKnowledgeEntry,
  getSettings,
  updateSettings,
} from '@/lib/edge-ai/store';
import { getPublicProviderDiagnostics } from '@/lib/edge-ai/provider';

const updateKnowledgeSchema = z.object({
  action: z.enum(['update_settings', 'add_entry', 'delete_entry']),
  settings: z
    .object({
      enabled: z.boolean().optional(),
      provider: z.enum(['auto', 'openai', 'gemini', 'groq']).optional(),
      model: z.string().max(100).optional(),
      welcomeMessage: z.string().min(5).max(300).optional(),
      companyInfoOverride: z.string().max(2000).optional(),
      serviceDescriptionsOverride: z.string().max(2500).optional(),
      pricingInfoOverride: z.string().max(2000).optional(),
      faqOverride: z.string().max(2500).optional(),
      contactDetailsOverride: z.string().max(1500).optional(),
      behaviorNotes: z.string().max(1500).optional(),
      maxOutputTokens: z.number().int().min(150).max(2048).optional(),
      dailyTokenLimit: z.number().int().min(5000).max(5000000).optional(),
      retentionDays: z.number().int().min(1).max(365).optional(),
    })
    .optional(),
  entry: z
    .object({
      title: z.string().min(2).max(120),
      category: z.string().min(2).max(60),
      keywords: z.string().max(250).optional(),
      content: z.string().min(5).max(2000),
      url: z.string().max(200).optional(),
    })
    .optional(),
  entryId: z.string().max(120).optional(),
});

export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 });
  }

  const settings = await getSettings();
  const providerDiagnostics = getPublicProviderDiagnostics(settings);
  return NextResponse.json({ ok: true, settings, providerDiagnostics });
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 });
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON.' }, { status: 400 });
  }

  const parsed = updateKnowledgeSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Validation failed for chatbot configuration update.' },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.action === 'update_settings' && data.settings) {
    const s = data.settings;
    const updated = await updateSettings({
      ...(typeof s.enabled === 'boolean' ? { enabled: s.enabled } : {}),
      ...(s.provider ? { provider: s.provider } : {}),
      ...(typeof s.model === 'string' ? { model: sanitizeUserText(s.model) } : {}),
      ...(typeof s.welcomeMessage === 'string'
        ? { welcomeMessage: sanitizeUserText(s.welcomeMessage) }
        : {}),
      ...(typeof s.companyInfoOverride === 'string'
        ? { companyInfoOverride: sanitizeUserText(s.companyInfoOverride) }
        : {}),
      ...(typeof s.serviceDescriptionsOverride === 'string'
        ? { serviceDescriptionsOverride: sanitizeUserText(s.serviceDescriptionsOverride) }
        : {}),
      ...(typeof s.pricingInfoOverride === 'string'
        ? { pricingInfoOverride: sanitizeUserText(s.pricingInfoOverride) }
        : {}),
      ...(typeof s.faqOverride === 'string' ? { faqOverride: sanitizeUserText(s.faqOverride) } : {}),
      ...(typeof s.contactDetailsOverride === 'string'
        ? { contactDetailsOverride: sanitizeUserText(s.contactDetailsOverride) }
        : {}),
      ...(typeof s.behaviorNotes === 'string'
        ? { behaviorNotes: sanitizeUserText(s.behaviorNotes) }
        : {}),
      ...(typeof s.maxOutputTokens === 'number' ? { maxOutputTokens: s.maxOutputTokens } : {}),
      ...(typeof s.dailyTokenLimit === 'number' ? { dailyTokenLimit: s.dailyTokenLimit } : {}),
      ...(typeof s.retentionDays === 'number' ? { retentionDays: s.retentionDays } : {}),
    });
    return NextResponse.json({
      ok: true,
      settings: updated,
      providerDiagnostics: getPublicProviderDiagnostics(updated),
    });
  }

  if (data.action === 'add_entry' && data.entry) {
    const entry = await addCustomKnowledgeEntry({
      title: sanitizeUserText(data.entry.title),
      category: sanitizeUserText(data.entry.category),
      keywords: data.entry.keywords ? sanitizeUserText(data.entry.keywords) : undefined,
      content: sanitizeUserText(data.entry.content),
      url: data.entry.url ? sanitizeUserText(data.entry.url) : undefined,
    });
    return NextResponse.json({ ok: true, entry });
  }

  if (data.action === 'delete_entry' && data.entryId) {
    const deleted = await deleteCustomKnowledgeEntry(data.entryId);
    return NextResponse.json({ ok: true, deleted });
  }

  return NextResponse.json({ ok: false, error: 'Unsupported action payload.' }, { status: 400 });
}
