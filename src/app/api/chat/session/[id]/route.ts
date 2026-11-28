import { NextRequest, NextResponse } from 'next/server';
import { extractSessionCookie, verifySessionToken } from '@/lib/edge-ai/security';
import { deleteSession, getSession } from '@/lib/edge-ai/store';

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!id || !/^[a-zA-Z0-9_-]{8,64}$/.test(id)) {
    return NextResponse.json({ ok: false, error: 'Invalid session ID.' }, { status: 400 });
  }

  const token = extractSessionCookie(req);
  if (!verifySessionToken(token, id)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized session access.' }, { status: 403 });
  }

  const session = await getSession(id);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Session not found.' }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    session: {
      id: session.id,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      messageCount: session.messageCount,
      context: session.context,
      messages: session.messages,
    },
  });
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  if (!id || !/^[a-zA-Z0-9_-]{8,64}$/.test(id)) {
    return NextResponse.json({ ok: false, error: 'Invalid session ID.' }, { status: 400 });
  }

  const token = extractSessionCookie(req);
  if (!verifySessionToken(token, id)) {
    return NextResponse.json({ ok: false, error: 'Unauthorized session access.' }, { status: 403 });
  }

  const deleted = await deleteSession(id);
  return NextResponse.json({ ok: true, deleted });
}
