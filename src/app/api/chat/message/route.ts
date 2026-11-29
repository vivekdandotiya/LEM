import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import {
  checkRateLimit,
  extractSessionCookie,
  getClientIp,
  sanitizeUserText,
  verifySessionToken,
} from '@/lib/edge-ai/security';
import {
  appendAssistantMessage,
  appendUserMessage,
  getSettings,
  getTodayTotalTokens,
  hasLeadForSession,
  recordUnansweredQuery,
  recordUsageEvent,
} from '@/lib/edge-ai/store';
import {
  isSimpleGreetingOrChitchat,
  retrieveRelevantKnowledge,
} from '@/lib/edge-ai/knowledge';
import { buildSystemPrompt } from '@/lib/edge-ai/prompt';
import { generateLocalEdgeAiReply } from '@/lib/edge-ai/local-responder';
import {
  ProviderUnavailableError,
  resolveProviderConfig,
  streamAiCompletion,
} from '@/lib/edge-ai/provider';

const messageRequestSchema = z.object({
  sessionId: z.string().regex(/^[a-zA-Z0-9_-]{8,64}$/),
  message: z.string().min(1).max(2000),
  regenerate: z.boolean().optional(),
});

function formatSse(event: string, data: unknown): Uint8Array {
  const encoder = new TextEncoder();
  return encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const ipLimit = checkRateLimit(`chat_ip:${ip}`, 20, 60_000);
  if (!ipLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Too many messages sent in a short window. Please wait a moment and try again.',
      },
      { status: 429, headers: { 'Retry-After': String(ipLimit.retryAfterSec) } }
    );
  }

  let rawText = '';
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json({ ok: false, error: 'Failed to read request body.' }, { status: 400 });
  }

  if (rawText.length > 16_384) {
    return NextResponse.json({ ok: false, error: 'Payload exceeds maximum size.' }, { status: 413 });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const validation = messageRequestSchema.safeParse(parsedBody);
  if (!validation.success) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid message (1 to 2,000 characters).' },
      { status: 400 }
    );
  }

  const { sessionId, regenerate } = validation.data;
  const cleanMessage = sanitizeUserText(validation.data.message);
  if (!cleanMessage) {
    return NextResponse.json({ ok: false, error: 'Message cannot be empty.' }, { status: 400 });
  }

  // Enforce strict session ownership via signed HttpOnly cookie
  const cookieToken = extractSessionCookie(req);
  if (!verifySessionToken(cookieToken, sessionId)) {
    return NextResponse.json(
      { ok: false, error: 'Session verification failed. Please start a fresh chat session.' },
      { status: 403 }
    );
  }

  // Per-session rate guard
  const sessionLimit = checkRateLimit(`chat_sid:${sessionId}`, 15, 60_000);
  if (!sessionLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Please wait a few seconds before sending another message.',
      },
      { status: 429, headers: { 'Retry-After': String(sessionLimit.retryAfterSec) } }
    );
  }

  const settings = await getSettings();
  if (!settings.enabled) {
    return NextResponse.json(
      {
        ok: false,
        code: 'AI_DISABLED',
        error: 'EDGE AI is currently offline for maintenance. Please reach us directly at /contact or hello@leadedge.agency.',
      },
      { status: 503 }
    );
  }

  // Record the user message first so session history stays intact even if provider fails
  const { session, userMessage } = await appendUserMessage(sessionId, cleanMessage, Boolean(regenerate));

  // Enforce daily token budget
  const todayTokens = await getTodayTotalTokens();
  if (todayTokens >= settings.dailyTokenLimit) {
    await recordUsageEvent({
      sessionId,
      provider: 'budget-guard',
      model: 'n/a',
      promptTokens: 0,
      completionTokens: 0,
      totalTokens: 0,
      latencyMs: 0,
      status: 'unavailable',
    });
    return NextResponse.json(
      {
        ok: false,
        code: 'DAILY_LIMIT_REACHED',
        error:
          'EDGE AI has reached its daily capacity limit. You can still submit your project inquiry directly at /contact or email hello@leadedge.agency.',
      },
      { status: 503 }
    );
  }

  // Check if an external LLM provider key is configured; otherwise run Built-in Manual/Local Assistant seamlessly
  const resolved = resolveProviderConfig(settings);

  // Retrieve targeted knowledge chunks only when relevant (keeps greetings light & natural)
  const knowledgeChunks = isSimpleGreetingOrChitchat(cleanMessage)
    ? []
    : retrieveRelevantKnowledge(cleanMessage, session.context, settings);

  const leadCaptured = await hasLeadForSession(sessionId);
  const { systemInstruction } = buildSystemPrompt({
    context: session.context,
    summary: session.summary,
    knowledgeChunks,
    settings,
    leadAlreadyCaptured: leadCaptured,
  });

  const startedAt = Date.now();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let accumulated = '';
      let usage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
      let providerName: string = resolved ? resolved.provider : 'manual-local';
      let modelName: string = resolved ? resolved.model : 'built-in';

      try {
        controller.enqueue(
          formatSse('meta', {
            sessionId,
            userMessageId: userMessage.id,
            provider: providerName,
            model: modelName,
          })
        );

        if (!resolved) {
          const reply = generateLocalEdgeAiReply({
            userMessage: cleanMessage,
            context: session.context,
            settings,
            knowledgeChunks,
          });
          const tokens = reply.split(/(\s+)/);
          for (const part of tokens) {
            if (req.signal.aborted) break;
            accumulated += part;
            controller.enqueue(formatSse('chunk', { text: part }));
            if (part.trim()) {
              await new Promise((r) => setTimeout(r, 12));
            }
          }
        } else {
          for await (const chunk of streamAiCompletion({
            settings,
            systemInstruction,
            history: session.messages,
            signal: req.signal,
          })) {
            if (chunk.type === 'delta' && chunk.text) {
              accumulated += chunk.text;
              controller.enqueue(formatSse('chunk', { text: chunk.text }));
            } else if (chunk.type === 'done') {
              if (chunk.usage) usage = chunk.usage;
              if (chunk.provider) providerName = chunk.provider;
              if (chunk.model) modelName = chunk.model;
            }
          }
        }

        const latencyMs = Date.now() - startedAt;
        const savedAssistant = await appendAssistantMessage({
          sessionId,
          content: accumulated.trim() || 'I ran into an empty response from the model. Could you please rephrase your question?',
          provider: providerName,
          model: modelName,
        });

        await recordUsageEvent({
          sessionId,
          provider: providerName,
          model: modelName,
          promptTokens: usage.promptTokens,
          completionTokens: usage.completionTokens,
          totalTokens: usage.totalTokens || usage.promptTokens + usage.completionTokens,
          latencyMs,
          status: 'success',
        });

        controller.enqueue(
          formatSse('done', {
            message: savedAssistant,
            context: session.context,
            usage,
            latencyMs,
          })
        );
      } catch (err) {
        const latencyMs = Date.now() - startedAt;
        if (req.signal.aborted) {
          if (accumulated.trim().length > 0) {
            await appendAssistantMessage({
              sessionId,
              content: accumulated.trim(),
              provider: providerName,
              model: modelName,
            });
          }
          controller.close();
          return;
        }

        const isUnavailable = err instanceof ProviderUnavailableError;
        const errorMessage = isUnavailable
          ? err.message
          : 'EDGE AI encountered a temporary connection issue. Please try again or reach us at /contact.';

        await recordUsageEvent({
          sessionId,
          provider: providerName,
          model: modelName,
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0,
          latencyMs,
          status: 'error',
        });

        controller.enqueue(
          formatSse('error', {
            code: isUnavailable ? err.code : 'STREAM_ERROR',
            message: errorMessage,
          })
        );
      } finally {
        try {
          controller.close();
        } catch {
          // already closed
        }
      }
    },
  });

  return new NextResponse(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
