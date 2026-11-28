import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthorized } from '@/lib/edge-ai/security';
import { getAdminAnalytics, getSettings } from '@/lib/edge-ai/store';
import { getPublicProviderDiagnostics } from '@/lib/edge-ai/provider';

export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized.' }, { status: 401 });
  }

  const [analytics, settings] = await Promise.all([getAdminAnalytics(), getSettings()]);
  const providerDiagnostics = getPublicProviderDiagnostics(settings);

  return NextResponse.json({
    ok: true,
    analytics,
    providerDiagnostics,
  });
}
