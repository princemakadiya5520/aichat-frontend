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

const STEPS = [
  {
    num: "01",
    title: "Connect your docs",
    text: "Enter your website URL or upload PDF, TXT, and FAQ files. Chunks are deduplicated and indexed in pgvector.",
  },
  {
    num: "02",
    title: "Verify replies & Q&A",
    text: "Preview grounded answers with citations, pin Approved Q&A Overrides, and review unanswered visitor questions.",
  },
  {
    num: "03",
    title: "Paste one script tag",
    text: "Embed the isolated 13 KB widget on any site with automatic lead capture, quota alerts, and Dodo Payments billing.",
  },
];

const TRUST_ITEMS = [
  "13 KB Shadow DOM widget",
  "90-day retention + auto-export",
  "Multi-LLM fallback chain",
  "Dodo Payments checkout",
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <>
      <section className="mkt-hero">
        <div className="mkt-container mkt-hero-grid">
          <div>
            <h1 className="mkt-h1">
              24/7 website support trained on your docs,{" "}
              <span className="mkt-h1-accent">with automatic lead capture</span>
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
                className="btn mkt-hero-secondary mkt-hero-btn"
                onClick={() => onNavigate("/app")}
              >
                Open dashboard
              </button>
            </div>
            <div className="mkt-trust-row" aria-label="Platform highlights">
              {TRUST_ITEMS.map((item) => (
                <span key={item} className="mkt-trust-item">
                  <span className="mkt-trust-dot" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <DemoWidgetPreview />
        </div>
      </section>

      <section className="mkt-section mkt-section-white" style={{ paddingTop: 68, paddingBottom: 68 }}>
        <div className="mkt-container">
          <div className="mkt-section-hdr" style={{ marginBottom: 32 }}>
            <h2 className="mkt-h2">Go live in three simple steps</h2>
            <p className="mkt-sub">
              No complex workflow builders or fragile prompts. Train once and keep answers synced automatically.
            </p>
          </div>
          <div className="mkt-steps">
            {STEPS.map((step) => (
              <div key={step.num} className="mkt-step-card">
                <div className="mkt-step-num">{step.num}</div>
                <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 600, color: "#0f172a" }}>{step.title}</h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.6 }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container">
          <div className="mkt-section-hdr">
            <h2 className="mkt-h2">Accurate support without losing inquiries</h2>
            <p className="mkt-sub">
              Built for SaaS and ecommerce teams that want predictable bills, verified citations, and zero missed leads.
            </p>
          </div>

          <div className="bento-grid">
            <div className="bento-card bento-card-dark bento-span-7">
              <div>
                <div className="mkt-icon-box">
                  <BookOpen size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 19, fontWeight: 600, color: "#f8fafc" }}>
                  Cited answers and Approved Q&amp;A overrides
                </h3>
                <p style={{ margin: 0, color: "#cbd5e1", fontSize: 14, lineHeight: 1.62, maxWidth: 480 }}>
                  Replies draw strictly from your indexed pages and pinned answers, attaching clickable source badges directly underneath every response so customers trust every reply.
                </p>
              </div>
              <div className="bento-pill-row">
                <span className="bento-pill">source: /pricing</span>
                <span className="bento-pill">source: /refund</span>
                <span className="bento-pill">source: /privacy</span>
                <span className="bento-pill">anti-hallucination</span>
              </div>
            </div>

            <div className="bento-card bento-span-5">
              <div>
                <div className="mkt-icon-box blue">
                  <Code2 size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 600, color: "#0f172a" }}>
                  13 KB Shadow DOM widget
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.6 }}>
                  One async script tag that matches your exact brand color hex and logo without letting host CSS leak into the chat window.
                </p>
              </div>
              <div className="bento-pill-row">
                <span className="bento-pill">13.03 KB raw</span>
                <span className="bento-pill">5.00 KB gzip</span>
              </div>
            </div>

            <div className="bento-card bento-card-tint bento-span-5">
              <div>
                <div className="mkt-icon-box">
                  <Database size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 600, color: "#0f172a" }}>
                  90-day retention with safe export
                </h3>
                <p style={{ margin: 0, color: "#334155", fontSize: 13.5, lineHeight: 1.6 }}>
                  Opt-in auto-export to Google Drive, S3, webhook, or signed link with fail-safe verification before deletion.
                </p>
              </div>
              <div className="bento-timeline">
                <div className="bento-day"><strong>Day 83</strong>Warning</div>
                <div className="bento-day"><strong>Day 89</strong>Verify</div>
                <div className="bento-day"><strong>Day 90</strong>Clean</div>
              </div>
            </div>

            <div className="bento-card bento-span-7">
              <div>
                <div className="mkt-icon-box blue">
                  <Globe size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 600, color: "#0f172a" }}>
                  Website and document training
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 14, lineHeight: 1.62, maxWidth: 480 }}>
                  Crawl your site up to 50 pages or upload PDF, TXT, and FAQ files. Background workers deduplicate unchanged chunks using SHA-256 on every re-crawl.
                </p>
              </div>
              <div className="bento-pill-row">
                <span className="bento-pill">URL crawl</span>
                <span className="bento-pill">PDF</span>
                <span className="bento-pill">TXT / MD</span>
                <span className="bento-pill">FAQ JSON / CSV</span>
                <span className="bento-pill">pgvector 768-dim</span>
              </div>
            </div>

            <div className="bento-card bento-span-6">
              <div>
                <div className="mkt-icon-box">
                  <UserPlus size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 600, color: "#0f172a" }}>
                  Automatic lead capture fallback
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.6 }}>
                  When a question is outside your docs, monthly quota reaches 100%, or an upstream model fails, visitors automatically see a clean lead form.
                </p>
              </div>
            </div>

            <div className="bento-card bento-span-6">
              <div>
                <div className="mkt-icon-box blue">
                  <ShieldCheck size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 600, color: "#0f172a" }}>
                  Per-tenant database isolation
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.6 }}>
                  Every row is scoped by tenant_id with PostgreSQL Row-Level Security, HMAC-hashed API keys, origin allowlists, and prompt guards.
                </p>
              </div>
            </div>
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
                    <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, color: "#0f172a" }}>{plan.name}</h3>
                    {plan.badge && <span className="badge badge-primary">{plan.badge}</span>}
                  </div>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="pricing-price">{plan.price}</span>
                    <span className="pricing-meta" style={{ color: "#64748b", fontSize: 13.5 }}>{plan.period}</span>
                  </div>
                  <div className="pricing-meta" style={{ fontSize: 12.5, color: "#475569", marginTop: 8 }}>
                    {plan.monthlyEquivalent}
                  </div>
                </div>
                <p className="pricing-meta" style={{ margin: 0, fontSize: 13.5, color: "#475569" }}>{plan.description}</p>
                <div className="mono pricing-tokens" style={{ fontSize: 12, color: "#0f766e" }}>{plan.tokensLabel}</div>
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
        <div className="mkt-container">
          <div className="mkt-cta-banner">
            <div style={{ maxWidth: 560 }}>
              <h2 className="mkt-h2">Ready to put {BRAND_CONFIG.name} on your site</h2>
              <p className="mkt-sub">
                Start your {BRAND_CONFIG.trialDays}-day trial today or write to {BRAND_CONFIG.supportEmail} for onboarding help.
              </p>
            </div>
            <div className="mkt-cta-row">
              <button type="button" className="btn btn-accent mkt-hero-btn" onClick={() => onNavigate("/pricing")}>
                View pricing
              </button>
              <a className="btn mkt-cta-ghost mkt-hero-btn" href={`mailto:${BRAND_CONFIG.supportEmail}`}>
                Email support
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
