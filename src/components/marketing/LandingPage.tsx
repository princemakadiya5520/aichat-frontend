import {
  ArrowRight,
  Check,
  Code2,
  Database,
  Globe,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { BRAND_CONFIG, PRICING_PLANS } from "../../config/brand";
import { DemoWidgetPreview } from "./DemoWidgetPreview";

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

const FEATURES = [
  {
    icon: Globe,
    title: "Trained on your website in minutes",
    text: "Paste your URL, upload PDFs/TXT/FAQs, and auto-refresh on schedule. Unchanged chunks are skipped automatically.",
  },
  {
    icon: Sparkles,
    title: "Grounded answers with citations",
    text: "Answers strictly from your verified content and Approved Q&A Overrides — showing clickable source citations under every reply.",
  },
  {
    icon: UserPlus,
    title: "Automatic lead capture fallback",
    text: "When a question isn't documented, quota hits 100%, or an upstream AI hiccups, visitors seamlessly see a lead-capture form.",
  },
  {
    icon: ShieldCheck,
    title: "Strict multi-tenant isolation",
    text: "Every tenant's data is scoped by tenant_id with PostgreSQL Row-Level Security, hashed API keys, domain allowlists, and prompt guards.",
  },
  {
    icon: Database,
    title: "90-day retention + safe auto-export",
    text: "Opt-in auto-export to Google Drive, S3, webhook, or signed link with Day 83 warnings and Day 89 delivery verification before deletion.",
  },
  {
    icon: Code2,
    title: "Drop-in <13 KB isolated widget",
    text: "One async <script> tag renders inside Shadow DOM so your website CSS never breaks — matched to your brand colors and logo.",
  },
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <>
      <section className="mkt-hero">
        <div className="mkt-container mkt-hero-grid">
          <div>
            <div className="mkt-eyebrow">
              <Sparkles size={13} />
              <span>Multi-Tenant AI Website Support SaaS</span>
            </div>
            <h1 className="mkt-h1">
              24/7 AI support trained on your site — with{" "}
              <span className="mkt-gradient-text">automatic lead capture</span>.
            </h1>
            <p className="mkt-lead">{BRAND_CONFIG.shortDescription}</p>
            <div className="mkt-cta-row">
              <button type="button" className="btn btn-primary" style={{ padding: "12px 20px", fontSize: 15 }} onClick={() => onNavigate("/pricing")}>
                Start {BRAND_CONFIG.trialDays}-Day Trial <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn-secondary" style={{ padding: "12px 18px", fontSize: 15 }} onClick={() => onNavigate("/app")}>
                Explore Dashboard
              </button>
            </div>
            <div className="mkt-trust">
              <span><Check size={15} color="#059669" /> {BRAND_CONFIG.refundWindowDays}-day refund window</span>
              <span><Check size={15} color="#059669" /> Cancel anytime</span>
              <span><Check size={15} color="#059669" /> {BRAND_CONFIG.retentionDays}-day retention + export</span>
            </div>
          </div>

          <DemoWidgetPreview />
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <div className="mkt-section-hdr">
            <h2 className="mkt-h2">Built for accurate support &amp; zero lost leads</h2>
            <p className="mkt-sub">
              Everything you need to run a reliable, brand-safe AI support assistant on your website.
            </p>
          </div>
          <div className="mkt-features">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="mkt-feature-card">
                <div className="mkt-icon-box"><Icon size={20} /></div>
                <h3 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700 }}>{title}</h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.6 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section mkt-section-alt">
        <div className="mkt-container">
          <div className="mkt-section-hdr">
            <h2 className="mkt-h2">Simple, transparent pricing</h2>
            <p className="mkt-sub">
              Every plan includes 90-day chat retention, opt-in auto-export, and a {BRAND_CONFIG.refundWindowDays}-day refund window for unused plans.
            </p>
          </div>
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.highlighted ? "featured" : ""}`}>
                {plan.badge && <div className="pricing-badge">{plan.badge}</div>}
                <div>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{plan.name}</h3>
                  <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="pricing-price">{plan.price}</span>
                    <span style={{ color: "#64748b", fontSize: 14 }}>{plan.period}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: "#059669", fontWeight: 600, marginTop: 6 }}>
                    {plan.monthlyEquivalent}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "#475569" }}>{plan.description}</p>
                <div className="badge badge-primary" style={{ alignSelf: "flex-start" }}>{plan.tokensLabel}</div>
                <button
                  type="button"
                  className={`btn ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}
                  style={{ width: "100%", marginTop: "auto" }}
                  onClick={() => onNavigate("/pricing")}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container" style={{ textAlign: "center" }}>
          <div style={{ maxWidth: 620, margin: "0 auto" }}>
            <div className="mkt-icon-box" style={{ margin: "0 auto 14px" }}>
              <RefreshCw size={20} />
            </div>
            <h2 className="mkt-h2">Go live in under 5 minutes</h2>
            <p className="mkt-sub" style={{ marginBottom: 24 }}>
              Train {BRAND_CONFIG.name} on your website, paste one lightweight script tag, and never miss a customer question or lead again.
            </p>
            <div className="mkt-cta-row" style={{ justifyContent: "center" }}>
              <button type="button" className="btn btn-primary" style={{ padding: "12px 22px", fontSize: 15 }} onClick={() => onNavigate("/pricing")}>
                Start {BRAND_CONFIG.trialDays}-Day Trial <ArrowRight size={16} />
              </button>
              <a className="btn btn-secondary" style={{ padding: "12px 18px", fontSize: 15, textDecoration: "none" }} href={`mailto:${BRAND_CONFIG.supportEmail}`}>
                Contact {BRAND_CONFIG.supportEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
