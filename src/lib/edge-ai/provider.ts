import { ChatbotSettings, StoredMessage } from './types';

export type SupportedProvider = 'openai' | 'gemini' | 'groq';

export class ProviderUnavailableError extends Error {
  code: 'AI_UNAVAILABLE' | 'RATE_LIMITED' | 'PROVIDER_ERROR';
  status: number;

  constructor(
    message: string,
    code: 'AI_UNAVAILABLE' | 'RATE_LIMITED' | 'PROVIDER_ERROR' = 'AI_UNAVAILABLE',
    status = 503
  ) {
    super(message);
    this.name = 'ProviderUnavailableError';
    this.code = code;
    this.status = status;
  }
}

export interface StreamTokenEvent {
  type: 'delta' | 'done';
  text?: string;
  provider?: SupportedProvider;
  model?: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

interface ResolvedConfig {
  provider: SupportedProvider;
  apiKey: string;
  model: string;
}

const DEFAULT_MODELS: Record<SupportedProvider, string> = {
  openai: 'gpt-4o-mini',
  gemini: 'gemini-2.5-flash',
  groq: 'llama-3.3-70b-versatile',
};

function getEnvKeyForProvider(provider: SupportedProvider): string | undefined {
  if (provider === 'openai') return process.env.OPENAI_API_KEY?.trim() || undefined;
  if (provider === 'gemini') {
    return (
      process.env.GEMINI_API_KEY?.trim() ||
      process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
      undefined
    );
  }
  if (provider === 'groq') return process.env.GROQ_API_KEY?.trim() || undefined;
  return undefined;
}

export function resolveProviderConfig(settings: ChatbotSettings): ResolvedConfig | null {
  const envPref = process.env.EDGE_AI_PROVIDER?.trim().toLowerCase();
  const preferred =
    settings.provider !== 'auto'
      ? settings.provider
      : envPref === 'openai' || envPref === 'gemini' || envPref === 'groq'
        ? envPref
        : 'auto';

  const overrideModel = settings.model?.trim() || process.env.EDGE_AI_MODEL?.trim() || '';

  if (preferred !== 'auto') {
    const key = getEnvKeyForProvider(preferred);
    if (!key) return null;
    return {
      provider: preferred,
      apiKey: key,
      model: overrideModel || DEFAULT_MODELS[preferred],
    };
  }

  for (const candidate of ['openai', 'gemini', 'groq'] as SupportedProvider[]) {
    const key = getEnvKeyForProvider(candidate);
    if (key) {
      return {
        provider: candidate,
        apiKey: key,
        model: overrideModel || DEFAULT_MODELS[candidate],
      };
    }
  }

  return null;
}

export function getPublicProviderDiagnostics(settings: ChatbotSettings): {
  configured: boolean;
  activeProvider: SupportedProvider | 'none';
  activeModel: string | null;
  availableKeys: Record<SupportedProvider, boolean>;
} {
  const resolved = resolveProviderConfig(settings);
  return {
    configured: Boolean(resolved),
    activeProvider: resolved ? resolved.provider : 'none',
    activeModel: resolved ? resolved.model : null,
    availableKeys: {
      openai: Boolean(getEnvKeyForProvider('openai')),
      gemini: Boolean(getEnvKeyForProvider('gemini')),
      groq: Boolean(getEnvKeyForProvider('groq')),
    },
  };
}

function buildConversationWindow(messages: StoredMessage[], maxMessages = 14) {
  return messages.slice(-maxMessages).map((m) => ({
    role: m.role,
    content: m.content,
  }));
}

async function fetchWithTimeoutAndBoundedRetry(
  url: string,
  init: RequestInit,
  externalSignal?: AbortSignal
): Promise<Response> {
  const attempt = async (): Promise<Response> => {
    const timeoutController = new AbortController();
    const timer = setTimeout(() => timeoutController.abort(), 25000);
    const onExternalAbort = () => timeoutController.abort();
    externalSignal?.addEventListener('abort', onExternalAbort, { once: true });

    try {
      return await fetch(url, { ...init, signal: timeoutController.signal });
    } finally {
      clearTimeout(timer);
      externalSignal?.removeEventListener('abort', onExternalAbort);
    }
  };

  let res = await attempt();
  if ((res.status === 502 || res.status === 503 || res.status === 504) && !externalSignal?.aborted) {
    await new Promise((r) => setTimeout(r, 450));
    res = await attempt();
  }
  return res;
}

export async function* streamAiCompletion(params: {
  settings: ChatbotSettings;
  systemInstruction: string;
  history: StoredMessage[];
  signal?: AbortSignal;
}): AsyncGenerator<StreamTokenEvent> {
  const config = resolveProviderConfig(params.settings);
  if (!config) {
    throw new ProviderUnavailableError(
      'EDGE AI is temporarily unavailable because no AI model provider API key is configured on the server.',
      'AI_UNAVAILABLE',
      503
    );
  }

  const maxTokens = Math.max(150, Math.min(2048, params.settings.maxOutputTokens || 650));
  const messages = buildConversationWindow(params.history);

  if (config.provider === 'openai' || config.provider === 'groq') {
    const endpoint =
      config.provider === 'openai'
        ? 'https://api.openai.com/v1/chat/completions'
        : 'https://api.groq.com/openai/v1/chat/completions';

    const body: Record<string, unknown> = {
      model: config.model,
      stream: true,
      temperature: 0.65,
      max_tokens: maxTokens,
      messages: [{ role: 'system', content: params.systemInstruction }, ...messages],
    };

    if (config.provider === 'openai') {
      body.stream_options = { include_usage: true };
    }

    const res = await fetchWithTimeoutAndBoundedRetry(
      endpoint,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify(body),
      },
      params.signal
    );

    if (!res.ok) {
      const status = res.status === 429 ? 429 : 502;
      throw new ProviderUnavailableError(
        res.status === 429
          ? 'EDGE AI is receiving high traffic right now. Please try again in a few moments.'
          : `Model provider request failed with status ${res.status}.`,
        res.status === 429 ? 'RATE_LIMITED' : 'PROVIDER_ERROR',
        status
      );
    }

    if (!res.body) {
      throw new ProviderUnavailableError('Empty response stream from model provider.', 'PROVIDER_ERROR', 502);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let usage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;

        try {
          const parsed = JSON.parse(payload);
          const delta = parsed?.choices?.[0]?.delta?.content;
          if (typeof delta === 'string' && delta.length > 0) {
            yield { type: 'delta', text: delta };
          }
          const rawUsage = parsed?.usage || parsed?.x_groq?.usage;
          if (rawUsage) {
            usage = {
              promptTokens: Number(rawUsage.prompt_tokens || 0),
              completionTokens: Number(rawUsage.completion_tokens || 0),
              totalTokens: Number(rawUsage.total_tokens || 0),
            };
          }
        } catch {
          // Ignore malformed partial SSE frames
        }
      }
    }

    yield {
      type: 'done',
      provider: config.provider,
      model: config.model,
      usage,
    };
    return;
  }

  // Google Gemini streamGenerateContent SSE API
  const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    config.model
  )}:streamGenerateContent?alt=sse&key=${encodeURIComponent(config.apiKey)}`;

  const geminiContents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const geminiRes = await fetchWithTimeoutAndBoundedRetry(
    geminiUrl,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: params.systemInstruction }],
        },
        contents: geminiContents,
        generationConfig: {
          temperature: 0.65,
          maxOutputTokens: maxTokens,
        },
      }),
    },
    params.signal
  );

  if (!geminiRes.ok) {
    const status = geminiRes.status === 429 ? 429 : 502;
    throw new ProviderUnavailableError(
      geminiRes.status === 429
        ? 'EDGE AI is receiving high traffic right now. Please try again shortly.'
        : `Gemini request failed with status ${geminiRes.status}.`,
      geminiRes.status === 429 ? 'RATE_LIMITED' : 'PROVIDER_ERROR',
      status
    );
  }

  if (!geminiRes.body) {
    throw new ProviderUnavailableError('Empty response stream from Gemini.', 'PROVIDER_ERROR', 502);
  }

  const reader = geminiRes.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let usage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;

      try {
        const parsed = JSON.parse(payload);
        const parts = parsed?.candidates?.[0]?.content?.parts;
        if (Array.isArray(parts)) {
          for (const part of parts) {
            if (typeof part?.text === 'string' && part.text.length > 0) {
              yield { type: 'delta', text: part.text };
            }
          }
        }
        if (parsed?.usageMetadata) {
          usage = {
            promptTokens: Number(parsed.usageMetadata.promptTokenCount || 0),
            completionTokens: Number(parsed.usageMetadata.candidatesTokenCount || 0),
            totalTokens: Number(parsed.usageMetadata.totalTokenCount || 0),
          };
        }
      } catch {
        // Ignore partial frames
      }
    }
  }

  yield {
    type: 'done',
    provider: 'gemini',
    model: config.model,
    usage,
  };
}
