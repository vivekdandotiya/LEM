import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  checkRateLimit,
  extractSessionCookie,
  getClientIp,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifySessionToken,
} from '@/lib/edge-ai/security';
import { createSession, getSession, getSettings } from '@/lib/edge-ai/store';
import { getPublicProviderDiagnostics } from '@/lib/edge-ai/provider';

const createSessionSchema = z
  .object({
    sessionId: z.string().optional(),
    reset: z.boolean().optional(),
  })
  .optional();

const SESSION_ID_REGEX = /^[a-zA-Z0-9_-]{8,64}$/;

const STARTER_SUGGESTIONS = [
  'How can LeadEdge help grow my business?',
  'What SEO and Google Maps services do you offer?',
  'How do Google & Meta Ads retainers work?',
  'Can I book a free 15-minute strategy review?',
];

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`session:${ip}`, 30, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please slow down.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
    );
  }

  let body: unknown = undefined;
  try {
    const raw = await req.text();
    if (raw.trim()) {
      if (raw.length > 4096) {
        return NextResponse.json({ ok: false, error: 'Payload too large.' }, { status: 413 });
      }
      body = JSON.parse(raw);
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = createSessionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid session request.' }, { status: 400 });
  }

  const settings = await getSettings();
  const rawRequestedId = parsed.data?.sessionId;
  const requestedId = rawRequestedId && SESSION_ID_REGEX.test(rawRequestedId) ? rawRequestedId : undefined;
  const reset = parsed.data?.reset === true;
  const cookieToken = extractSessionCookie(req);

  let session = null;
  if (requestedId && !reset && verifySessionToken(cookieToken, requestedId)) {
    session = await getSession(requestedId);
  }

  if (!session) {
    session = await createSession(reset ? undefined : requestedId && verifySessionToken(cookieToken, requestedId) ? requestedId : undefined);
  }

  const signedToken = signSessionToken(session.id);
  const providerDiag = getPublicProviderDiagnostics(settings);

  const response = NextResponse.json({
    ok: true,
    enabled: settings.enabled,
    aiConfigured: providerDiag.configured,
    sessionId: session.id,
    welcomeMessage: settings.welcomeMessage,
    starterSuggestions: STARTER_SUGGESTIONS,
    messages: session.messages,
    context: session.context,
  });

  const isHttps =
    req.nextUrl.protocol === 'https:' ||
    req.headers.get('x-forwarded-proto') === 'https';

  response.cookies.set(SESSION_COOKIE_NAME, signedToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
