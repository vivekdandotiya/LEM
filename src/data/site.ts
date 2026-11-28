export interface ClientConfig {
  showPlaceholders: boolean;
  experienceClaimApproved: boolean;
  statsVerified: boolean;
  enableExtraServices: boolean;
  enableMarquee: boolean;
}

export const BRAND_NAME = "LeadEdge";
export const BRAND_DESCRIPTOR = "MARKETING AGENCY";
export const BRAND_NAME_DOC = "LeadEdge Marketing Agency";

export const clientConfig: ClientConfig = {
  showPlaceholders: true,
  experienceClaimApproved: false,
  statsVerified: false,
  enableExtraServices: false,
  enableMarquee: true,
};

export const siteConfig = {
  name: BRAND_NAME,
  descriptor: BRAND_DESCRIPTOR,
  shortName: "LeadEdge",
  tagline: "Built to Lead. Made to Grow.",
  description:
    "LeadEdge Marketing Agency combines strategy, creativity, and technology to build brands, generate leads, and deliver measurable business growth.",
  url: "https://leadedge.agency",
  ogImage: "/logo/logo-stacked.svg",
  contact: {
    email: "hello@leadedge.agency",
    phone: "+44 (0) 20 7946 0921",
    address: "100 Bishopsgate, London EC2N 4AG",
    hours: "Monday – Friday: 09:00 – 18:00 GMT",
  },
  socials: [
    { name: "LinkedIn", href: "https://linkedin.com/company/lead-edge-marketing", label: "Connect on LinkedIn" },
    { name: "X (Twitter)", href: "https://x.com/leadedgeagency", label: "Follow on X" },
    { name: "Instagram", href: "https://instagram.com/leadedgeagency", label: "View on Instagram" },
  ],
};
