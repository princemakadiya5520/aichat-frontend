import {
  BookOpen,
  Code2,
  Database,
  Globe,
  ShieldCheck,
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
    title: "Website and document training",
    text: "Crawl your site up to 50 pages or upload PDF, TXT, and FAQ files. Background workers skip unchanged chunks on re-crawl.",
  },
  {
    icon: BookOpen,
    title: "Cited answers and Q&A overrides",
    text: "Replies draw strictly from your indexed content and approved answers, with clickable source links under every response.",
  },
  {
    icon: UserPlus,
    title: "Automatic lead capture fallback",
    text: "When a question is outside your docs, monthly quota reaches 100%, or an upstream model fails, visitors get a lead form.",
  },
  {
    icon: ShieldCheck,
    title: "Per-tenant database isolation",
    text: "Every row is scoped by tenant_id with PostgreSQL Row-Level Security, HMAC-hashed API keys, domain allowlists, and prompt guards.",
  },
  {
    icon: Database,
    title: "90-day retention with safe export",
    text: "Opt-in auto-export to Google Drive, S3, webhook, or signed link. Warnings go out on Day 83, delivery verifies on Day 89.",
  },
  {
    icon: Code2,
    title: "13 KB Shadow DOM widget",
    text: "One async script tag that matches your brand colors and logo without letting host CSS leak into the chat window.",
  },
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <>
      <section className="mkt-hero">
        <div className="mkt-container mkt-hero-grid">
          <div>
            <h1 className="mkt-h1">
              24/7 website support trained on your docs, with automatic lead capture
            </h1>
            <p className="mkt-lead">{BRAND_CONFIG.shortDescription}</p>
            <div className="mkt-cta-row">
              <button
                type="button"
                className="btn btn-accent mkt-hero-btn"
                onClick={() => onNavigate("/pricing")}
              >
                Start {BRAND_CONFIG.trialDays}-day trial
              </button>
              <button
                type="button"
                className="btn btn-secondary mkt-hero-btn"
                onClick={() => onNavigate("/app")}
              >
                Open dashboard
              </button>
            </div>
          </div>

          <DemoWidgetPreview />
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <div className="mkt-section-hdr">
            <h2 className="mkt-h2">Accurate support without losing inquiries</h2>
            <p className="mkt-sub">
              Built for small SaaS and ecommerce teams that want predictable bills and verified answers.
            </p>
          </div>
          <div className="mkt-features">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="mkt-feature-card">
                <div className="mkt-icon-plain">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 500, color: "#171717" }}>{title}</h3>
                <p style={{ margin: 0, color: "#525252", fontSize: 13.5, lineHeight: 1.55 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section mkt-section-alt">
        <div className="mkt-container">
          <div className="mkt-section-hdr">
            <h2 className="mkt-h2">Straightforward pricing</h2>
            <p className="mkt-sub">
              Every plan includes 90-day chat retention, opt-in auto-export, Automatic Lead Capture fallback, and a {BRAND_CONFIG.refundWindowDays}-day refund window for unused plans.
            </p>
          </div>
          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.highlighted ? "featured" : ""}`}>
                <div>
                  <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
                    <h3 style={{ margin: 0, fontSize: 17, fontWeight: 500 }}>{plan.name}</h3>
                    {plan.badge && <span className="badge badge-primary">{plan.badge}</span>}
                  </div>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="pricing-price">{plan.price}</span>
                    <span style={{ color: "#666666", fontSize: 13.5 }}>{plan.period}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: "#525252", marginTop: 8 }}>
                    {plan.monthlyEquivalent}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "#525252" }}>{plan.description}</p>
                <div className="mono" style={{ fontSize: 12, color: "#0f766e" }}>{plan.tokensLabel}</div>
                <button
                  type="button"
                  className={`btn ${plan.highlighted ? "btn-accent" : "btn-secondary"}`}
                  style={{ width: "100%", marginTop: "auto" }}
                  onClick={() => onNavigate("/pricing")}
                >
                  Start {BRAND_CONFIG.trialDays}-day trial
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
          <div style={{ maxWidth: 540 }}>
            <h2 className="mkt-h2">Ready to put {BRAND_CONFIG.name} on your site</h2>
            <p className="mkt-sub">
              Questions about onboarding or plans? Write to {BRAND_CONFIG.supportEmail}.
            </p>
          </div>
          <div className="mkt-cta-row">
            <button type="button" className="btn btn-primary mkt-hero-btn" onClick={() => onNavigate("/pricing")}>
              View pricing
            </button>
            <a className="btn btn-secondary mkt-hero-btn" href={`mailto:${BRAND_CONFIG.supportEmail}`}>
              Email support
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
