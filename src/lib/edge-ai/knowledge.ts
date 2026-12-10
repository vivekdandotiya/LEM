import { siteConfig } from '@/data/site';
import { confirmedServices } from '@/data/services';
import { homepageFAQs } from '@/data/faqs';
import { SUBSERVICES } from '@/data/subservices';
import { ChatbotSettings, ConversationContext, KnowledgeChunk } from './types';

/**
 * Builds the verified static knowledge base from approved website data files.
 * Never invents prices, discounts, guarantees, or client stories beyond site data.
 */
function buildVerifiedBaseChunks(): KnowledgeChunk[] {
  const chunks: KnowledgeChunk[] = [
    {
      id: 'kb-company-overview',
      title: 'LeadEdge Marketing Agency Overview',
      category: 'Company',
      url: '/about',
      content: `${siteConfig.name} (${siteConfig.descriptor}) — "${siteConfig.tagline}". ${siteConfig.description} Core philosophy: SEO, creative media, paid ads, and custom Next.js web development working under one roof with plain-English reporting and measurable business growth.`,
      keywords: ['leadedge', 'agency', 'about', 'company', 'who', 'mission', 'team', 'overview'],
    },
    {
      id: 'kb-contact-hours',
      title: 'Contact Information, Address & Business Hours',
      category: 'Contact',
      url: '/contact',
      content: `Email: ${siteConfig.contact.email}. Phone: ${siteConfig.contact.phone}. Address: ${siteConfig.contact.address} (with Sydney & global studio collaboration). Business hours: ${siteConfig.contact.hours}. Consultation: Free 15-minute strategy review / Free Strategy Blueprint evaluated within 24 business hours at /contact.`,
      keywords: ['contact', 'email', 'phone', 'call', 'address', 'office', 'mohali', 'punjab', 'india', 'hours', 'talk', 'meeting', 'book', 'appointment', 'consultation', 'callback', 'hire', 'start'],
    },
    {
      id: 'kb-pricing-contracts',
      title: 'Pricing Approach & Contract Terms',
      category: 'Pricing',
      url: '/contact',
      content: `LeadEdge pricing is customized per project scope, competition, and business goals—fixed flat monthly retainers tailored to your scope rather than one-size-fits-all packages. For paid ads, clients pay ad networks (Meta/Google) directly with 0% ad spend markup. Partnerships run month-to-month after initial launch with zero long-term lock-in contracts. Request a free strategy blueprint at /contact for a tailored quotation.`,
      keywords: ['price', 'pricing', 'cost', 'rate', 'fee', 'retainer', 'quote', 'quotation', 'budget', 'contract', 'lock', 'cancel', 'expensive', 'cheap', 'how much', 'kitna', 'paise'],
    },
    {
      id: 'kb-case-studies',
      title: 'Verified Case Study Examples & Metrics',
      category: 'Portfolio & Results',
      url: '/how-it-works',
      content: `Featured outcomes on /how-it-works: Quollhill Commercial Plumbing (+342% inbound calls, #1 Local Map Pack), StrideFit Athletic (4.8x blended ROAS, Meta & Google Ads), NovaWatch Co. (+145% checkout conversion, 0.4s Next.js storefront), Harbour Allied Health (+215% booked appointments), Ember Roasters (+420% organic reach), Lumina Home Living (34% automated email revenue). Initial launch typically completes in 14 days from kickoff.`,
      keywords: ['case', 'study', 'studies', 'portfolio', 'results', 'proof', 'client', 'examples', 'work', 'how it works', 'time', 'timeline', 'days', 'weeks', 'months'],
    },
    {
      id: 'kb-privacy-terms',
      title: 'Privacy & Ownership Standards',
      category: 'Policies',
      url: '/contact',
      content: `Clients retain 100% ownership of domains, websites, codebases, and ad accounts. All audit findings and strategic data remain yours. Privacy policy and engagement terms are available via /contact or hello@leadedge.agency.`,
      keywords: ['privacy', 'terms', 'policy', 'ownership', 'rights', 'data', 'security'],
    },
  ];

  // Add verified service documents
  for (const srv of confirmedServices) {
    chunks.push({
      id: `kb-service-${srv.slug}`,
      title: srv.title,
      category: 'Services',
      url: `/services/${srv.slug}`,
      content: `${srv.title} (/services/${srv.slug}): ${srv.shortDescription} Deliverables: ${srv.deliverables.join(', ')}. ${srv.features.map((f) => `${f.title}: ${f.description}`).join(' ')}`,
      keywords: [
        srv.slug,
        srv.shortTitle.toLowerCase(),
        ...srv.title.toLowerCase().split(/\W+/),
        ...srv.deliverables.map((d) => d.toLowerCase()),
      ],
    });
  }

  // Add video & photo hub explicitly mentioned on /services
  chunks.push({
    id: 'kb-service-video-photo',
    title: 'Video Editing & Photo Creation',
    category: 'Services',
    url: '/services/video-photo',
    content: `Video Editing & Photo Creation (/services/video-photo): Studio production delivering commercial films, 9:16 vertical Reels, editorial product stills, precision color grading, and sound design.`,
    keywords: ['video', 'photo', 'photography', 'reels', 'tiktok', 'production', 'editing', 'shoot', 'camera', 'commercial'],
  });

  // Add specific subservice summaries so deep questions retrieve accurate details
  for (const sub of SUBSERVICES) {
    chunks.push({
      id: `kb-sub-${sub.slug}`,
      title: `${sub.title} (${sub.serviceCategoryName})`,
      category: sub.serviceCategoryName,
      url: `/services/${sub.serviceCategory}/${sub.slug}`,
      content: `${sub.title}: ${sub.tagline}. ${sub.heroSubheadline} Typical turnaround for initial deployment is within 14 days, month-to-month terms.`,
      keywords: [
        sub.slug.replace(/-/g, ' '),
        ...sub.title.toLowerCase().split(/\W+/),
        sub.serviceCategory,
      ],
    });
  }

  // Add FAQs
  chunks.push({
    id: 'kb-faqs',
    title: 'Frequently Asked Agency Questions',
    category: 'FAQ',
    url: '/how-it-works',
    content: homepageFAQs
      .map((f) => `Q: ${f.question} A: ${f.answer}`)
      .join(' | '),
    keywords: ['faq', 'question', 'different', 'long', 'quick', 'industries', 'startup', 'updates', 'reports', 'guarantee'],
  });

  return chunks;
}

const VERIFIED_BASE_CHUNKS = buildVerifiedBaseChunks();

/**
 * Detects casual greetings, acknowledgments, or pure chitchat so we do NOT dump
 * agency docs into the prompt unnecessarily.
 */
export function isSimpleGreetingOrChitchat(query: string): boolean {
  const q = query.trim().toLowerCase();
  if (q.length <= 28) {
    if (
      /^(hi|hey|hello|helo|hii+|yo|hola|namaste|good morning|good evening|good afternoon|how are you|hw r u|thanks|thank you|thx|ok|okay|cool|great|bye|goodbye|see ya|cheers)[!?. ]*$/i.test(
        q
      )
    ) {
      return true;
    }
  }
  return false;
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'want', 'make',
  'good', 'best', 'better', 'need', 'help', 'your', 'our', 'you', 'can', 'how',
  'what', 'why', 'who', 'are', 'was', 'will', 'just', 'like', 'some', 'more',
  'about', 'into', 'they', 'them', 'there', 'here', 'very', 'really', 'please',
]);

function editDistance(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[a.length][b.length];
}

function tokenMatchesKeyword(tok: string, keyword: string): boolean {
  if (keyword === tok) return true;
  if (tok.length >= 4 && (keyword.includes(tok) || tok.includes(keyword))) return true;
  if (tok.length >= 4 && keyword.length >= 4) {
    const maxDist = tok.length >= 6 ? 2 : 1;
    return editDistance(tok, keyword) <= maxDist;
  }
  return false;
}

/**
 * Lightweight deterministic document retriever returning only the most relevant chunks
 * for the current user message and active session context.
 */
export function retrieveRelevantKnowledge(
  query: string,
  context: ConversationContext,
  settings?: ChatbotSettings
): KnowledgeChunk[] {
  if (isSimpleGreetingOrChitchat(query)) {
    return [];
  }

  const combinedText = [
    query,
    context.currentTopic || '',
    context.selectedService || '',
    context.businessType || '',
  ]
    .join(' ')
    .toLowerCase();

  const tokens = combinedText
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  // Merge dynamic admin-managed overrides/entries cleanly
  const allChunks: KnowledgeChunk[] = [...VERIFIED_BASE_CHUNKS];

  if (settings?.companyInfoOverride?.trim()) {
    allChunks.push({
      id: 'admin-company-override',
      title: 'Admin Updated Company Info',
      category: 'Admin Knowledge',
      url: '/about',
      content: settings.companyInfoOverride.trim(),
      keywords: ['company', 'about', 'agency', 'leadedge'],
    });
  }
  if (settings?.serviceDescriptionsOverride?.trim()) {
    allChunks.push({
      id: 'admin-services-override',
      title: 'Admin Updated Services',
      category: 'Admin Knowledge',
      url: '/services',
      content: settings.serviceDescriptionsOverride.trim(),
      keywords: ['service', 'services', 'seo', 'ppc', 'ads', 'social', 'web', 'email'],
    });
  }
  if (settings?.pricingInfoOverride?.trim()) {
    allChunks.push({
      id: 'admin-pricing-override',
      title: 'Admin Updated Pricing Details',
      category: 'Admin Knowledge',
      url: '/contact',
      content: settings.pricingInfoOverride.trim(),
      keywords: ['price', 'pricing', 'cost', 'quote', 'retainer', 'package', 'budget'],
    });
  }
  if (settings?.faqOverride?.trim()) {
    allChunks.push({
      id: 'admin-faq-override',
      title: 'Admin Updated FAQs',
      category: 'Admin Knowledge',
      url: '/how-it-works',
      content: settings.faqOverride.trim(),
      keywords: ['faq', 'question', 'answer', 'contract', 'time'],
    });
  }
  if (settings?.contactDetailsOverride?.trim()) {
    allChunks.push({
      id: 'admin-contact-override',
      title: 'Admin Updated Contact Details',
      category: 'Admin Knowledge',
      url: '/contact',
      content: settings.contactDetailsOverride.trim(),
      keywords: ['contact', 'email', 'phone', 'call', 'address', 'hours', 'book'],
    });
  }

  for (const entry of settings?.customKnowledge || []) {
    allChunks.push({
      id: entry.id,
      title: entry.title,
      category: entry.category,
      url: entry.url || '/services',
      content: entry.content,
      keywords: [
        ...entry.title.toLowerCase().split(/\W+/),
        ...entry.category.toLowerCase().split(/\W+/),
        ...(entry.keywords || '').toLowerCase().split(/\W+/),
        ...entry.content.toLowerCase().split(/\W+/).slice(0, 15),
      ].filter(Boolean),
    });
  }

  const scored = allChunks
    .map((chunk) => {
      let score = 0;
      const haystack = `${chunk.title} ${chunk.content}`.toLowerCase();

      for (const tok of tokens) {
        if (chunk.keywords.some((k) => tokenMatchesKeyword(tok, k))) {
          score += 3;
        } else if (haystack.includes(tok)) {
          score += 1;
        }
      }

      // Prioritize admin overrides slightly if relevant tokens matched
      if (score > 0 && chunk.id.startsWith('admin-')) {
        score += 2;
      }

      return { chunk, score };
    })
    .filter((entry) => entry.score >= 2)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 4).map((s) => s.chunk);
}
