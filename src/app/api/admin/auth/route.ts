import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  ADMIN_COOKIE_NAME,
  checkRateLimit,
  getClientIp,
  isAdminAuthorized,
  verifyAdminSecretRaw,
} from '@/lib/edge-ai/security';

const loginSchema = z.object({
  secret: z.string().min(1).max(200),
});

export async function GET(req: NextRequest) {
  const configured = Boolean(process.env.ADMIN_API_SECRET && process.env.ADMIN_API_SECRET.length >= 8);
  const authorized = !configured ? true : isAdminAuthorized(req);
  return NextResponse.json({
    ok: true,
    configured,
    manualMode: !configured,
    authorized,
  });
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`admin_login:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: 'Too many login attempts. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
    );
  }

  if (!process.env.ADMIN_API_SECRET || process.env.ADMIN_API_SECRET.length < 8) {
    return NextResponse.json(
      {
        ok: false,
        error: 'ADMIN_API_SECRET is not configured on the server (minimum 8 characters required).',
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON.' }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success || !verifyAdminSecretRaw(parsed.data.secret)) {
    return NextResponse.json({ ok: false, error: 'Invalid administrator credentials.' }, { status: 401 });
  }

  const isHttps =
    req.nextUrl.protocol === 'https:' ||
    req.headers.get('x-forwarded-proto') === 'https';

  const res = NextResponse.json({ ok: true, authorized: true });
  res.cookies.set(ADMIN_COOKIE_NAME, parsed.data.secret, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 60 * 60 * 12,
  });
  return res;
}

export async function DELETE(req: NextRequest) {
  const isHttps =
    req.nextUrl.protocol === 'https:' ||
    req.headers.get('x-forwarded-proto') === 'https';

  const res = NextResponse.json({ ok: true, authorized: false });
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 0,
  });
  return res;
}
