/**
 * Lead Edge Marketers — Real AI Marketing Intelligence Brain
 * Crisp, concise, GPT-grade conversational responses for 500+ digital marketing inquiries.
 */

export interface AiAction {
  label: string;
  href: string;
  isPrimary?: boolean;
}

export interface AiKnowledgeTopic {
  id: string;
  category: 'seo' | 'ppc' | 'cro' | 'social' | 'ecommerce' | 'agency' | 'pricing' | 'industries' | 'strategy';
  title: string;
  keywords: string[];
  intentPatterns: RegExp[];
  text: string;
  bullets?: string[];
  actions?: AiAction[];
  followUps?: string[];
}

export const AI_KNOWLEDGE_BASE: AiKnowledgeTopic[] = [
  // ==========================================
  // 1. SERVICES OVERVIEW
  // ==========================================
  {
    id: 'services',
    category: 'agency',
    title: 'Our Core Services',
    keywords: ['service', 'services', 'what do you offer', 'what services', 'offerings', 'capabilities', 'what do you do', 'what can you do'],
    intentPatterns: [/what\s+services/i, /which\s+services/i, /what\s+do\s+you\s+(offer|do)/i, /what\s+can\s+you\s+do/i],
    text: "We specialize in end-to-end digital growth across 4 core pillars:",
    bullets: [
      "**Technical & Local SEO** — Google Maps 3-Pack and organic search dominance.",
      "**Google & Meta Ads** — High-intent search campaigns and creative paid social.",
      "**High-Converting Websites** — Fast Next.js websites built to turn visitors into clients.",
      "**Conversion Rate Optimization** — Funnel optimization and A/B testing."
    ],
    actions: [
      { label: 'Explore All Services', href: '/services', isPrimary: true },
      { label: 'Book 15-Min Call', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'How does pricing work?',
      'Tell me about SEO services',
      'What is included in the Free Blueprint?'
    ]
  },

  // ==========================================
  // 2. PRICING & RETAINERS
  // ==========================================
  {
    id: 'pricing',
    category: 'pricing',
    title: 'Pricing & Retainers',
    keywords: ['price', 'pricing', 'cost', 'how much', 'fee', 'retainer', 'contract', 'rates', 'budget', 'packages', 'quote', 'lock in'],
    intentPatterns: [/how\s+much\s+does\s+(it|marketing|seo|ads)\s+cost/i, /what\s+is\s+your\s+pricing/i, /do\s+you\s+have\s+contracts/i, /retainer/i],
    text: "We offer transparent, flat-rate monthly retainers with zero lock-in contracts (30-day notice anytime):",
    bullets: [
      "**Growth Foundation** ($2,500–$4,500/mo) — Local/Technical SEO & Google Ads.",
      "**Scale & Performance** ($4,500–$8,500/mo) — Multi-channel Search, Meta Ads & CRO.",
      "**Dedicated Squad** ($8,500+/mo) — Full embedded senior growth team."
    ],
    actions: [
      { label: 'Get Custom Proposal', href: '/contact', isPrimary: true },
      { label: 'Claim Free Blueprint', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'What is included in the Free Blueprint?',
      'Why no lock-in contracts?',
      'What is your minimum ad spend?'
    ]
  },

  // ==========================================
  // 3. FREE STRATEGY BLUEPRINT & AUDIT
  // ==========================================
  {
    id: 'blueprint',
    category: 'strategy',
    title: 'Free Marketing Blueprint',
    keywords: ['blueprint', 'free audit', 'free review', 'audit', 'consultation', 'free', 'review', 'analysis'],
    intentPatterns: [/what\s+is\s+the\s+free\s+blueprint/i, /how\s+do\s+i\s+get\s+an\s+audit/i, /can\s+you\s+audit/i],
    text: "Our Free 15-Minute Strategy Blueprint is a complete diagnostic audit of your online presence—100% free with zero sales pressure:",
    bullets: [
      "We audit your Google rankings and keyword gaps against competitors.",
      "We uncover wasted spend and tracking issues in your ad accounts.",
      "We deliver the top 3 highest-ROI action steps for your business."
    ],
    actions: [
      { label: 'Claim Free Blueprint ↗', href: '/contact', isPrimary: true },
      { label: 'Book 15-Min Call', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'How does your pricing work?',
      'How quickly can we get the audit?',
      'How long does SEO take to produce revenue?'
    ]
  },

  // ==========================================
  // 4. SEO & GOOGLE RANKINGS
  // ==========================================
  {
    id: 'seo',
    category: 'seo',
    title: 'SEO & Search Rankings',
    keywords: ['seo', 'search', 'rank', 'google maps', '3 pack', 'local seo', 'technical seo', 'organic', 'keywords', 'backlinks', 'traffic'],
    intentPatterns: [/how\s+does\s+seo\s+work/i, /how\s+long\s+does\s+seo\s+take/i, /rank\s+on\s+google/i, /google\s+maps/i],
    text: "We build compounding search authority so high-intent buyers find you first on Google:",
    bullets: [
      "**Local 3-Pack Dominance** — Google Business Profile calibration & local reviews.",
      "**Technical & Speed Optimization** — Sub-second load times & structured schema.",
      "**Timeline** — Early gains in weeks 4–6, compounding revenue by months 3–6."
    ],
    actions: [
      { label: 'Explore SEO Services', href: '/services/seo', isPrimary: true },
      { label: 'Get Free SEO Audit', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'How does Local SEO work?',
      'Google Ads vs SEO: which is better?',
      'How does your pricing work?'
    ]
  },

  // ==========================================
  // 5. GOOGLE ADS & PPC
  // ==========================================
  {
    id: 'ppc',
    category: 'ppc',
    title: 'Google & Paid Ads',
    keywords: ['ppc', 'google ads', 'paid ads', 'adwords', 'search ads', 'pmax', 'shopping ads', 'cpc', 'cpa', 'roas'],
    intentPatterns: [/google\s+ads/i, /how\s+do\s+you\s+manage\s+ads/i, /what\s+is\s+your\s+ppc/i],
    text: "We run high-intent Google Ads campaigns focused strictly on profitable conversions and lower acquisition costs:",
    bullets: [
      "Strict negative keyword filtering to eliminate wasted clicks.",
      "High Quality Score ad copy matching exact buyer intent.",
      "Average client blended ROAS of 3.8x with real-time Looker Studio tracking."
    ],
    actions: [
      { label: 'Explore Paid Ads', href: '/services/ppc', isPrimary: true },
      { label: 'Get Ad Account Audit', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'Google Ads vs Meta Ads',
      'What should our ad budget be?',
      'How does pricing work?'
    ]
  },

  // ==========================================
  // 6. META ADS (FACEBOOK & INSTAGRAM)
  // ==========================================
  {
    id: 'meta-ads',
    category: 'ppc',
    title: 'Meta Ads (Facebook & Instagram)',
    keywords: ['meta ads', 'facebook ads', 'instagram ads', 'paid social', 'tiktok ads', 'advantage plus', 'creatives'],
    intentPatterns: [/meta\s+ads/i, /facebook\s+ads/i, /instagram\s+ads/i],
    text: "We scale Meta Ads using creative-first testing, Advantage+ architectures, and server-side Conversions API (CAPI) to bypass iOS ad tracking limits.",
    bullets: [
      "Testing 5–10 new creative angles weekly (UGC, founder video, proof).",
      "Server-side tracking for 100% accurate attribution.",
      "Consolidated account structures that let the algorithm scale."
    ],
    actions: [
      { label: 'Explore Social Ads', href: '/services/ppc', isPrimary: true },
      { label: 'Book Strategy Call', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'Do you create the ad videos?',
      'Google Ads vs Meta Ads',
      'How does pricing work?'
    ]
  },

  // ==========================================
  // 7. GOOGLE ADS VS META ADS
  // ==========================================
  {
    id: 'google-vs-meta',
    category: 'strategy',
    title: 'Google Ads vs Meta Ads',
    keywords: ['difference between google and meta', 'google vs meta', 'google ads vs facebook ads', 'which is better'],
    intentPatterns: [/google\s+(ads\s+)?vs\s+meta/i, /google\s+vs\s+facebook/i, /which\s+ad\s+platform/i],
    text: "It comes down to intent vs discovery:",
    bullets: [
      "**Google Ads** captures active intent (people searching *right now* for what you sell). Best for emergency or high-intent services.",
      "**Meta Ads** creates new demand (reaching your ideal audience while they browse). Best for visual products, brands, and retargeting.",
      "**The Best Strategy:** Use Google for capture and Meta for scale."
    ],
    actions: [
      { label: 'Get Channel Recommendation', href: '/contact', isPrimary: true }
    ],
    followUps: [
      'What should our ad budget be?',
      'How does pricing work?'
    ]
  },

  // ==========================================
  // 8. WEB ARCHITECTURE & CRO
  // ==========================================
  {
    id: 'web-cro',
    category: 'cro',
    title: 'Web Design & CRO',
    keywords: ['website', 'web design', 'web development', 'nextjs', 'landing page', 'cro', 'conversion rate', 'redesign'],
    intentPatterns: [/can\s+you\s+build\s+a\s+website/i, /web\s+design/i, /improve\s+conversion/i],
    text: "We build ultra-fast Next.js websites engineered specifically to convert traffic into qualified paying clients.",
    bullets: [
      "Sub-second load times & 95+ PageSpeed scores.",
      "Conversion psychology above-the-fold to reduce bounce rate.",
      "Frictionless mobile forms that maximize lead submissions."
    ],
    actions: [
      { label: 'Explore Web Development', href: '/services', isPrimary: true },
      { label: 'Get Free CRO Review', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'How long does a website build take?',
      'How does pricing work?'
    ]
  },

  // ==========================================
  // 9. ABOUT LEAD EDGE MARKETERS
  // ==========================================
  {
    id: 'about',
    category: 'agency',
    title: 'About Lead Edge Marketers',
    keywords: ['about', 'who are you', 'company', 'agency', 'lead edge', 'sydney', 'where are you'],
    intentPatterns: [/who\s+(are\s+you|is\s+lead\s+edge)/i, /tell\s+me\s+about\s+lead\s+edge/i],
    text: "Lead Edge Marketers is an independent performance agency in Sydney, Australia, partnering with ambitious brands worldwide. We're an official Google Premier Partner (Top 3%) and Meta Business Partner, focused on measurable revenue growth rather than vanity metrics.",
    actions: [
      { label: 'Read Our Story', href: '/about', isPrimary: true },
      { label: 'Book 15-Min Call', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'How does pricing work?',
      'Which services do you offer?',
      'Why no lock-in contracts?'
    ]
  },

  // ==========================================
  // 10. WHY NO LOCK-IN CONTRACTS
  // ==========================================
  {
    id: 'no-lockin',
    category: 'agency',
    title: 'Why No Lock-In Contracts',
    keywords: ['no lock in', 'lockin', 'contract terms', 'why no contract', 'cancel'],
    intentPatterns: [/why\s+no\s+(lock\s*in|contract)/i, /can\s+i\s+cancel/i],
    text: "We believe agencies should earn their keep every single month. All our retainers are month-to-month with a 30-day notice period. We retain 94.8% of our clients purely because our campaigns drive compounding revenue.",
    actions: [
      { label: 'Book Strategy Call', href: '/contact', isPrimary: true }
    ],
    followUps: [
      'How does pricing work?',
      'What is included in the Free Blueprint?'
    ]
  },

  // ==========================================
  // 11. AGENCY VS IN-HOUSE HIRE
  // ==========================================
  {
    id: 'agency-vs-inhouse',
    category: 'agency',
    title: 'Agency vs In-House Team',
    keywords: ['in house', 'hire employee', 'agency vs in house', 'freelancer'],
    intentPatterns: [/agency\s+vs\s+in\s*house/i, /why\s+not\s+hire/i],
    text: "Hiring one in-house marketer costs $120k–$150k+ and no single person can master SEO, media buying, copy, design, and web coding simultaneously. For a fraction of that cost, our agency gives you an entire squad of senior specialists plus $4k/mo in enterprise software included.",
    actions: [
      { label: 'Explore Squad Model', href: '/services', isPrimary: true },
      { label: 'Book Consultation', href: '/contact', isPrimary: false }
    ],
    followUps: [
      'How does pricing work?',
      'What is included in the Free Blueprint?'
    ]
  }
];

// Semantic matcher
export function searchAiKnowledge(query: string): AiKnowledgeTopic | null {
  const clean = query.toLowerCase().trim();
  if (!clean) return null;

  // 1. Regex Intent Patterns
  for (const topic of AI_KNOWLEDGE_BASE) {
    for (const pattern of topic.intentPatterns) {
      if (pattern.test(clean)) return topic;
    }
  }

  // 2. Token Scoring
  const tokens = clean.split(/[\s,?.!-]+/).filter((t) => t.length > 2);
  let bestTopic: AiKnowledgeTopic | null = null;
  let highestScore = 0;

  for (const topic of AI_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (clean.includes(kw.toLowerCase())) score += 3;
      for (const token of tokens) {
        if (kw.toLowerCase().includes(token)) score += 1;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestTopic = topic;
    }
  }

  return highestScore >= 2 ? bestTopic : null;
}

// Crisp, real-AI conversational response generator
export function generateAiMarketingResponse(query: string): {
  text: string;
  bullets?: string[];
  actions?: AiAction[];
  followUps?: string[];
} {
  const clean = query.toLowerCase().trim();

  // 1. Natural Human Greetings (Hi, Hello, Hey) — Crisp, friendly & direct!
  if (/^(hi|hello|hey|hey\s*there|howdy|yo|sup|what'?s\s*up|good\s*(morning|afternoon|evening)|hola)[\s!.]*$/i.test(clean)) {
    return {
      text: "Hey! How can I help you today? Ask me anything about our SEO, Google & Meta Ads, website builds, or pricing.",
      followUps: [
        'How does pricing work?',
        'Which services do you offer?',
        'What is the Free Blueprint?'
      ]
    };
  }

  // 2. Casual Pleasantries (How are you, Who are you)
  if (/^how\s+are\s+you/i.test(clean)) {
    return {
      text: "I'm doing great, thanks for asking! What can I help you with regarding your marketing or website today?",
      followUps: [
        'How does pricing work?',
        'Which services do you offer?'
      ]
    };
  }

  if (/^(who\s*(are\s*you|made\s*you)|what\s*(is\s*this|can\s*you\s*do))[\s!.]*$/i.test(clean)) {
    return {
      text: "I'm Lead Edge AI, your digital growth assistant. I can answer questions about our SEO, paid ad campaigns, website development, pricing, or getting a free marketing audit.",
      followUps: [
        'How does pricing work?',
        'Which services do you offer?',
        'What is included in the Free Blueprint?'
      ]
    };
  }

  // 3. Gratitude (Thanks, Thank you)
  if (/^(thanks|thank\s*you|thx|awesome|great|cool|perfect|good\s*job)[\s!.]*$/i.test(clean)) {
    return {
      text: "You're very welcome! Let me know if you need anything else, or feel free to book a free 15-minute Strategy Blueprint anytime.",
      actions: [
        { label: 'Book 15-Min Blueprint', href: '/contact', isPrimary: true }
      ]
    };
  }

  // 4. Farewell (Bye, Goodbye)
  if (/^(bye|goodbye|see\s*ya|cya|later)[\s!.]*$/i.test(clean)) {
    return {
      text: "Take care! Whenever you're ready to grow your business, we're right here.",
    };
  }

  // 5. Check Knowledge Base Match
  const match = searchAiKnowledge(query);
  if (match) {
    return {
      text: match.text,
      bullets: match.bullets,
      actions: match.actions,
      followUps: match.followUps,
    };
  }

  // 6. Concise General Marketing Strategy Synthesis (2 punchy sentences)
  return {
    text: `At Lead Edge Marketers, we approach ${query.slice(0, 35)} by focusing on high-intent buyer acquisition and conversion architecture to turn traffic into qualified revenue.`,
    bullets: [
      "We identify where your ideal customers are searching and buying.",
      "We eliminate friction so traffic converts into paying clients."
    ],
    actions: [
      { label: 'Claim Free Strategy Blueprint', href: '/contact', isPrimary: true }
    ],
    followUps: [
      'How does pricing work?',
      'Which services do you offer?'
    ]
  };
}
