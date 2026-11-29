import { ChatbotSettings, ConversationContext, CustomKnowledgeEntry, KnowledgeChunk } from './types';
import { isSimpleGreetingOrChitchat } from './knowledge';

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9\u0900-\u097F]+/)
    .filter((w) => w.length >= 2);
}

function findBestCustomKnowledgeMatch(
  query: string,
  entries: CustomKnowledgeEntry[]
): CustomKnowledgeEntry | null {
  if (!entries.length) return null;
  const queryTokens = tokenize(query);
  const lowerQuery = query.toLowerCase();

  let bestEntry: CustomKnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    let score = 0;
    const titleLower = entry.title.toLowerCase();
    const keywordsLower = (entry.keywords || '')
      .split(',')
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);

    if (lowerQuery.includes(titleLower) && titleLower.length >= 4) {
      score += 10;
    }

    for (const kw of keywordsLower) {
      if (lowerQuery.includes(kw)) {
        score += 6;
      }
    }

    const entryTokens = new Set([
      ...tokenize(entry.title),
      ...tokenize(entry.keywords || ''),
      ...tokenize(entry.category),
    ]);

    for (const qt of queryTokens) {
      if (entryTokens.has(qt)) {
        score += 3;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  return bestScore >= 3 ? bestEntry : null;
}

function detectLeadIntent(query: string): boolean {
  return /\b(book|schedule|call|consultation|quote|quotation|proposal|hire|start a project|talk to|contact|callback|meeting|audit|blueprint|get started|demo)\b/i.test(
    query
  );
}

function detectBroadGrowthIntent(query: string): boolean {
  return /\b(how can leadedge help|what do you do|what services|need marketing|grow my business|help my business|about leadedge|who are you)\b/i.test(
    query
  );
}

export function generateLocalEdgeAiReply(params: {
  userMessage: string;
  context: ConversationContext;
  settings: ChatbotSettings;
  knowledgeChunks: KnowledgeChunk[];
}): string {
  const { userMessage, context, settings, knowledgeChunks } = params;
  const clean = userMessage.trim();
  const lower = clean.toLowerCase();
  const isHindiOrHinglish =
    context.preferredLanguage === 'Hindi' || context.preferredLanguage === 'Hinglish';

  // 1. Natural, concise handling of greetings & chitchat
  if (isSimpleGreetingOrChitchat(clean)) {
    if (/\b(thanks|thank you|thx|shukriya|dhanyawad)\b/i.test(lower)) {
      return isHindiOrHinglish
        ? 'Aapka swagat hai! Agar SEO, Google/Meta Ads, website, ya strategy call ke baare mein kuch poochna ho toh zaroor batayein.'
        : "You're welcome! Let me know if you'd like help with SEO, paid ads, web development, or booking a strategy call.";
    }
    if (/\b(bye|goodbye|see you|alvida)\b/i.test(lower)) {
      return "Goodbye! Whenever you're ready to scale your growth, we're here at [hello@leadedge.agency](mailto:hello@leadedge.agency) or [/contact](/contact).";
    }
    if (/how are you|kaise ho/i.test(lower)) {
      return isHindiOrHinglish
        ? 'Main bilkul theek hoon, shukriya! Batayein aaj aapke business ke liye main kaise madad kar sakta hoon?'
        : "I'm doing great, thanks for asking! What are you looking to grow for your business today?";
    }
    return isHindiOrHinglish
      ? 'Namaste! Main **EDGE AI** hoon, LeadEdge Marketing Agency ka assistant. Aaj main aapki kis cheez mein madad kar sakta hoon — SEO, Paid Ads, Website, ya Strategy Call?'
      : "Hi there! I'm **EDGE AI** from LeadEdge Marketing Agency. What are you looking to work on today — SEO, Google/Meta Ads, a website, or a strategy review?";
  }

  // 2. Priority check: Manual Q&A / Custom Knowledge added by admin in /admin
  const customMatch = findBestCustomKnowledgeMatch(clean, settings.customKnowledge || []);
  if (customMatch) {
    const linkPart = customMatch.url ? `\n\nLearn more: [${customMatch.url}](${customMatch.url})` : '';
    return `**${customMatch.title}**\n\n${customMatch.content}${linkPart}`;
  }

  // 3. Lead / Consultation / Quote intent -> concise response + LeadCaptureCard trigger
  if (detectLeadIntent(clean)) {
    const serviceHint = context.selectedService || 'Search & SEO';
    const marker = `[[LEAD_CAPTURE_PROMPT:${JSON.stringify({
      service: serviceHint,
      requirements: clean.slice(0, 220),
    })}]]`;

    if (isHindiOrHinglish) {
      return `Bilkul! Hum aapke business goals ke hisaab se ek **Free 15-minute Strategy Review** arrange kar sakte hain.\n\nNeeche apna naam, email, aur brief details confirm karein taaki LeadEdge team aapse 24 business hours mein contact kare — ya aap seedha [/contact](/contact) par bhi ja sakte hain.\n${marker}`;
    }

    return `I'd be happy to connect you with the LeadEdge team for a **Free 15-minute Strategy Review** or tailored proposal.\n\nPlease confirm your details below so our strategists can follow up within 24 business hours (or reach us directly at [/contact](/contact) or [hello@leadedge.agency](mailto:hello@leadedge.agency)).\n${marker}`;
  }

  // 4. Broad overview questions -> concise summary + smart clarifying question
  if (detectBroadGrowthIntent(clean)) {
    const bizLine = context.businessType
      ? `For **${context.businessType}**, we typically combine the right mix of channels below:\n\n`
      : '';
    return `${bizLine}LeadEdge Marketing Agency helps businesses grow with four core pillars under one roof:\n\n- **Search & SEO** — Technical SEO, Local Google Maps 3-Pack rankings, and organic authority ([/services/seo](/services/seo))\n- **Paid Media (Google & Meta Ads)** — High-ROAS acquisition with 0% ad spend markup ([/services/ppc](/services/ppc))\n- **Next.js Web Development** — Fast, conversion-focused websites and storefronts ([/services/web-development](/services/web-development))\n- **Social Media, Video & Email** — Creative production and automated retention flows ([/services](/services))\n\nWhat type of business do you run, and which channel is your main priority right now?`;
  }

  // 5. Targeted verified knowledge chunks
  if (knowledgeChunks.length > 0) {
    const top = knowledgeChunks.slice(0, 2);
    const contextIntro = context.businessType
      ? `For your **${context.businessType}** goals, here's how LeadEdge approaches this:\n\n`
      : '';

    const formatted = top
      .map((chunk) => {
        const link = chunk.url ? ` ([View details](${chunk.url}))` : '';
        return `**${chunk.title}**${link}\n${chunk.content}`;
      })
      .join('\n\n');

    return `${contextIntro}${formatted}\n\nWould you like to discuss your specific goals or request a tailored plan?`;
  }

  // 6. Honest fallback with helpful next step
  return isHindiOrHinglish
    ? 'Main aapki **SEO, Google/Meta Ads, Website Development, Social Media, aur Pricing** se jude sawalon mein madad kar sakta hoon.\n\nKya aap thoda detail batayenge ki aap kis service ya business goal ke baare mein jaanna chahte hain? Ya aap seedha [/contact](/contact) par humari team se baat kar sakte hain.'
    : "I can help with LeadEdge's **SEO, Google & Meta Ads, Web Development, Social Media, Email Marketing, case studies, and pricing approach**.\n\nCould you share a little more about what you're looking for, or reach our team directly at [/contact](/contact)?";
}
