import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  checkRateLimit,
  extractSessionCookie,
  getClientIp,
  sanitizeUserText,
  verifySessionToken,
} from '@/lib/edge-ai/security';
import { appendAssistantMessage, saveLeadRecord } from '@/lib/edge-ai/store';
import { sendContactNotification } from '@/lib/email-adapter';
import { ContactFormData } from '@/lib/contact-schema';

const leadSchema = z.object({
  sessionId: z.string().regex(/^[a-zA-Z0-9_-]{8,64}$/),
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  phone: z.string().max(40).optional(),
  company: z.string().max(120).optional(),
  website: z.string().max(180).optional(),
  service: z.string().max(100).optional(),
  requirements: z.string().min(5).max(1500),
  budget: z.string().max(80).optional(),
  preferredContactMethod: z.string().max(60).optional(),
  preferredTime: z.string().max(80).optional(),
  confirmed: z.literal(true),
});

function mapServiceToContactEnum(service?: string): ContactFormData['serviceRequired'] {
  const s = (service || '').toLowerCase();
  if (s.includes('seo') || s.includes('search') || s.includes('map')) return 'seo';
  if (s.includes('ppc') || s.includes('google ads')) return 'ppc';
  if (s.includes('meta') || s.includes('facebook') || s.includes('instagram ad')) return 'meta-ads';
  if (s.includes('social') || s.includes('video') || s.includes('reel')) return 'social-media';
  if (s.includes('web') || s.includes('next') || s.includes('site')) return 'web-development';
  return 'other';
}

function mapBudgetToContactEnum(budget?: string): ContactFormData['budgetRange'] {
  const b = (budget || '').toLowerCase();
  if (!b) return 'undecided';
  if (b.includes('25') || b.includes('30') || b.includes('50')) return '25k-plus';
  if (b.includes('10k') || b.includes('15k') || b.includes('20k')) return '10k-25k';
  if (b.includes('5k') || b.includes('8k')) return '5k-10k';
  if (b.includes('under') || b.includes('1k') || b.includes('2k') || b.includes('3k')) return 'under-5k';
  return 'undecided';
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`lead:${ip}`, 8, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Please wait a minute and try again.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
    );
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON.' }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please complete all required fields and confirm submission.' },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const token = extractSessionCookie(req);
  if (!verifySessionToken(token, data.sessionId)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized session access.' }, { status: 403 });
  }

  const cleanReq = sanitizeUserText(data.requirements);
  const { lead, duplicate } = await saveLeadRecord({
    sessionId: data.sessionId,
    name: sanitizeUserText(data.name),
    email: data.email.trim(),
    phone: data.phone ? sanitizeUserText(data.phone) : undefined,
    company: data.company ? sanitizeUserText(data.company) : undefined,
    website: data.website ? sanitizeUserText(data.website) : undefined,
    service: data.service ? sanitizeUserText(data.service) : undefined,
    requirements: cleanReq,
    budget: data.budget ? sanitizeUserText(data.budget) : undefined,
    preferredContactMethod: data.preferredContactMethod
      ? sanitizeUserText(data.preferredContactMethod)
      : undefined,
    preferredTime: data.preferredTime ? sanitizeUserText(data.preferredTime) : undefined,
  });

  if (duplicate) {
    return NextResponse.json({
      ok: true,
      duplicate: true,
      leadId: lead.id,
      message: 'Your inquiry was already received for this session. Our team will reach out shortly.',
    });
  }

  // Forward through the existing website email adapter
  const contactPayload: ContactFormData = {
    fullName: lead.name,
    email: lead.email,
    companyOrWebsite: [lead.company, lead.website].filter(Boolean).join(' — ') || undefined,
    serviceRequired: mapServiceToContactEnum(lead.service),
    budgetRange: mapBudgetToContactEnum(lead.budget),
    projectDetails: [
      `[Submitted via EDGE AI Assistant]`,
      lead.service ? `Service: ${lead.service}` : null,
      lead.phone ? `Phone: ${lead.phone}` : null,
      lead.preferredContactMethod ? `Preferred contact: ${lead.preferredContactMethod}` : null,
      lead.preferredTime ? `Preferred time: ${lead.preferredTime}` : null,
      `Details: ${lead.requirements}`,
    ]
      .filter(Boolean)
      .join('\n'),
  };

  const emailResult = await sendContactNotification(contactPayload);

  await appendAssistantMessage({
    sessionId: data.sessionId,
    content: `Thank you, ${lead.name}. Your inquiry has been shared with the LeadEdge team (${emailResult.success ? 'notification dispatched' : 'recorded in our CRM queue'}). We'll review your goals and reach out within 24 business hours.`,
    provider: 'lead-capture',
    model: 'system',
  });

  return NextResponse.json({
    ok: true,
    duplicate: false,
    leadId: lead.id,
    emailSent: emailResult.success,
    message:
      'Thank you! Your inquiry has been confirmed and sent to the LeadEdge team. Expect a response within 24 business hours.',
  });
}
