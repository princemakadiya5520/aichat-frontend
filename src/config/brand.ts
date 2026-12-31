export const BRAND_CONFIG = {
  name: "aichat",
  tagline: "24/7 AI website support chatbot trained on your site with automatic lead capture.",
  shortDescription:
    "Deploy a lightweight, brand-matched support chatbot trained on your website, PDFs, and FAQs. Answer customers accurately with citations and capture leads automatically when needed.",
  domain: "aichat.app",
  supportEmail: "princemakadiya185@gmail.com",
  legalEntity: "aichat",
  lastUpdated: "December 31, 2026",
  trialDays: 14,
  refundWindowDays: 7,
  retentionDays: 90,
  primaryColor: "#0f766e",
} as const;

export interface PricingPlan {
  id: "monthly" | "quarterly" | "yearly";
  name: string;
  price: string;
  period: string;
  monthlyEquivalent: string;
  badge?: string;
  highlighted?: boolean;
  tokensLabel: string;
  description: string;
  features: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "monthly",
    name: "Starter Monthly",
    price: "$49",
    period: "/month",
    monthlyEquivalent: "Billed monthly · cancel anytime",
    tokensLabel: "250,000 tokens/month",
    description: "Everything a growing website needs for accurate 24/7 automated support.",
    features: [
      "Trained on your website URL, PDFs, TXT & FAQs",
      "90-day chat retention + opt-in auto-export",
      "Automatic Lead Capture fallback",
      "Approved Q&A Overrides with source citations",
      "Lightweight Shadow DOM widget (< 13 KB)",
      "90% quota warning alert + Safe Mode fallback",
    ],
    ctaLabel: "Start 14-Day Trial",
  },
  {
    id: "quarterly",
    name: "Quarterly Plan",
    price: "$129",
    period: "/ 3 months",
    monthlyEquivalent: "$43 / month · save 12%",
    badge: "Most Popular",
    highlighted: true,
    tokensLabel: "350,000 tokens/month",
    description: "Lower effective rate with extra monthly capacity and scheduled re-crawls.",
    features: [
      "Everything in Starter Monthly",
      "90-day chat retention + opt-in auto-export",
      "Automatic Lead Capture fallback",
      "Scheduled auto-re-crawl & stale chunk cleanup",
      "Multi-provider AI fallback (Gemini → Groq → Backup)",
      "Priority email support (princemakadiya185@gmail.com)",
    ],
    ctaLabel: "Start 14-Day Trial",
  },
  {
    id: "yearly",
    name: "Yearly Plan",
    price: "$449",
    period: "/ year",
    monthlyEquivalent: "$37.42 / month · save 24%",
    badge: "Best Value",
    tokensLabel: "750,000 tokens/month",
    description: "Maximum savings and token headroom for established SaaS and ecommerce teams.",
    features: [
      "Everything in Quarterly Plan",
      "90-day chat retention + opt-in auto-export",
      "Automatic Lead Capture fallback",
      "Custom brand colors, logo & domain allowlist",
      "Webhook / S3 / Google Drive retention exports",
      "7-day refund window for unused plans",
    ],
    ctaLabel: "Start 14-Day Trial",
  },
];
