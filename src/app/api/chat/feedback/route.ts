import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  checkRateLimit,
  extractSessionCookie,
  getClientIp,
  sanitizeUserText,
  verifySessionToken,
} from '@/lib/edge-ai/security';
import { recordFeedback } from '@/lib/edge-ai/store';

const feedbackSchema = z.object({
  sessionId: z.string().regex(/^[a-zA-Z0-9_-]{8,64}$/),
  messageId: z.string().min(4).max(100),
  rating: z.enum(['up', 'down']),
  comment: z.string().max(400).optional(),
});

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`feedback:${ip}`, 30, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false, error: 'Too many requests.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON.' }, { status: 400 });
  }

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid feedback payload.' }, { status: 400 });
  }

  const token = extractSessionCookie(req);
  if (!verifySessionToken(token, parsed.data.sessionId)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized session access.' }, { status: 403 });
  }

  const updated = await recordFeedback({
    sessionId: parsed.data.sessionId,
    messageId: parsed.data.messageId,
    rating: parsed.data.rating,
    comment: parsed.data.comment ? sanitizeUserText(parsed.data.comment) : undefined,
  });

  if (!updated) {
    return NextResponse.json({ ok: false, error: 'Message not found in session.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
