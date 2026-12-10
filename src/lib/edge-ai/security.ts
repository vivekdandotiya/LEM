import crypto from 'node:crypto';
import { NextRequest } from 'next/server';

declare global {
  var __edgeAiFallbackSecret: string | undefined;
  var __edgeAiRateBuckets: Map<string, { timestamps: number[] }> | undefined;
}

function getFallbackSecret(): string {
  if (!globalThis.__edgeAiFallbackSecret) {
    globalThis.__edgeAiFallbackSecret = crypto
      .createHash('sha256')
      .update(`edge-ai-session-fallback:${process.cwd()}`)
      .digest('hex');
  }
  return globalThis.__edgeAiFallbackSecret;
}

function getSessionSecret(): string {
  return (
    process.env.CHAT_SESSION_SECRET ||
    process.env.ADMIN_API_SECRET ||
    getFallbackSecret()
  );
}

export const SESSION_COOKIE_NAME = 'edge_ai_session';
export const ADMIN_COOKIE_NAME = 'edge_ai_admin';

/**
 * Signs a session identifier using HMAC-SHA256 so clients can only read or mutate sessions they own.
 */
export function signSessionToken(sessionId: string): string {
  const hmac = crypto
    .createHmac('sha256', getSessionSecret())
    .update(sessionId)
    .digest('hex');
  return `${sessionId}.${hmac}`;
}

/**
 * Verifies a signed session cookie token using timing-safe comparison.
 */
export function verifySessionToken(
  token: string | undefined,
  expectedSessionId: string
): boolean {
  if (!token || !expectedSessionId) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [sid, sig] = parts;
  if (sid !== expectedSessionId) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(sid)
    .digest('hex');

  const bufA = Buffer.from(sig, 'utf8');
  const bufB = Buffer.from(expectedSig, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function extractSessionCookie(req: NextRequest): string | undefined {
  return req.cookies.get(SESSION_COOKIE_NAME)?.value;
}

/**
 * Verifies administrator credentials cleanly using timing-safe comparison.
 * When ADMIN_API_SECRET is not configured, allows direct local/manual console access.
 */
export function isAdminAuthorized(req: NextRequest): boolean {
  const configuredSecret = process.env.ADMIN_API_SECRET;
  if (!configuredSecret || configuredSecret.length < 8) {
    return true;
  }

  const authHeader = req.headers.get('authorization');
  const bearerToken = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : undefined;
  const cookieToken = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const candidate = bearerToken || cookieToken;
  if (!candidate) return false;

  const expectedHash = crypto.createHash('sha256').update(configuredSecret).digest();
  const candidateHash = crypto.createHash('sha256').update(candidate).digest();
  return crypto.timingSafeEqual(expectedHash, candidateHash);
}

export function verifyAdminSecretRaw(secretAttempt: string): boolean {
  const configuredSecret = process.env.ADMIN_API_SECRET;
  if (!configuredSecret || configuredSecret.length < 8 || !secretAttempt) {
    return false;
  }
  const a = crypto.createHash('sha256').update(configuredSecret).digest();
  const b = crypto.createHash('sha256').update(secretAttempt).digest();
  return crypto.timingSafeEqual(a, b);
}

function getRateBuckets() {
  if (!globalThis.__edgeAiRateBuckets) {
    globalThis.__edgeAiRateBuckets = new Map<string, { timestamps: number[] }>();
  }
  return globalThis.__edgeAiRateBuckets;
}

/**
 * Sliding-window rate limiter per key (e.g. IP + endpoint).
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const rateBuckets = getRateBuckets();
  const now = Date.now();
  const cutoff = now - windowMs;
  const existing = rateBuckets.get(key) || { timestamps: [] };
  existing.timestamps = existing.timestamps.filter((t) => t > cutoff);

  if (existing.timestamps.length >= maxRequests) {
    const oldest = existing.timestamps[0] || now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    rateBuckets.set(key, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.timestamps.push(now);
  rateBuckets.set(key, existing);
  return { allowed: true, retryAfterSec: 0 };
}

export function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'local';
}

/**
 * Neutralizes control characters & excessive whitespace from user input.
 */
export function sanitizeUserText(raw: string): string {
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();
}
