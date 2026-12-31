import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Database,
  Globe,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { BRAND_CONFIG, PRICING_PLANS } from "../../config/brand";
import { DemoWidgetPreview } from "./DemoWidgetPreview";
import { DemoVideoWalkthrough } from "./DemoVideoWalkthrough";

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_STAGGER = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: LUXURY_EASE } },
};

const BENTO_CONTAINER = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const BENTO_ITEM = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: LUXURY_EASE } },
};

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Connect Site & Docs",
    text: "Point to your website URL (up to 50 pages) or upload PDF, TXT, and FAQ files. Chunks are deduplicated with SHA-256 and embedded automatically.",
    detail: "BFS crawler · SSRF guard · 768-dim pgvector",
  },
  {
    num: "02",
    title: "Train & Isolate per Tenant",
    text: "Every workspace is scoped strictly by tenant_id with PostgreSQL Row-Level Security, HMAC-hashed API keys, origin allowlists, and prompt guards.",
    detail: "PostgreSQL RLS · Approved Q&A Overrides",
  },
  {
    num: "03",
    title: "Capture Leads 24/7",
    text: "Embed one 13 KB Shadow DOM script tag. When a question is outside your docs, quota hits 100%, or an upstream LLM fails, visitors get a lead form.",
    detail: "Gemini → Groq → Safe Mode fallback",
  },
];

const TRUST_ITEMS = [
  "13 KB Shadow DOM widget",
  "90-day retention + auto-export",
  "Multi-LLM fallback chain",
  "Dodo Payments checkout",
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const previewY = useTransform(heroScroll, [0, 1], [0, -34]);
  const previewScale = useTransform(heroScroll, [0, 1], [1, 0.96]);

  return (
    <>
      <section className="mkt-hero" ref={heroRef}>
        <div className="mkt-container mkt-hero-grid">
          <motion.div variants={HERO_STAGGER} initial="hidden" animate="show">
            <motion.div variants={HERO_ITEM} className="mkt-pill-badge">
              <span className="mkt-pill-dot" aria-hidden="true" />
              <span>Multi-tenant AI support · 90-day retention built in</span>
            </motion.div>

            <motion.h1 variants={HERO_ITEM} className="mkt-h1">
              24/7 website support trained on your docs,{" "}
              <span className="mkt-h1-accent">with automatic lead capture</span>
            </motion.h1>

            <motion.p variants={HERO_ITEM} className="mkt-lead">
              {BRAND_CONFIG.shortDescription}
            </motion.p>

            <motion.div variants={HERO_ITEM} className="mkt-cta-row">
              <button
                type="button"
                className="btn btn-primary mkt-hero-btn"
                onClick={() => onNavigate("/pricing")}
              >
                Start Free Trial
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn-secondary mkt-hero-btn"
                onClick={() => onNavigate("/app")}
              >
                Open dashboard
              </button>
            </motion.div>

            <motion.div variants={HERO_ITEM} className="mkt-trust-row" aria-label="Platform highlights">
              {TRUST_ITEMS.map((item) => (
                <span key={item} className="mkt-trust-item">
                  <span className="mkt-trust-dot" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: LUXURY_EASE }}
            style={{ y: previewY, scale: previewScale }}
          >
            <DemoWidgetPreview />
          </motion.div>
        </div>
      </section>

      {/* Interactive Product Walkthrough ("Demo Video") */}
      <section className="mkt-section mkt-section-alt">
        <div className="mkt-container">
          <motion.div
            className="mkt-section-hdr mkt-section-hdr-center"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div className="mkt-eyebrow">Interactive Demo Video</div>
            <h2 className="mkt-h2">See how {BRAND_CONFIG.name} works after you pick a plan</h2>
            <p className="mkt-sub">
              Watch the 5-step walkthrough: choose your plan, train on your site, chat with citations, capture leads 24/7, and embed in one line.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
          >
            <DemoVideoWalkthrough onNavigate={onNavigate} />
          </motion.div>
        </div>
      </section>

      {/* Sticky Scrollytelling Workflow Strip */}
      <section className="mkt-section mkt-section-white">
        <div className="mkt-container story-grid">
          <motion.div
            className="story-sticky"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div className="mkt-eyebrow">How it works</div>
            <h2 className="mkt-h2">From docs to verified answers in minutes</h2>
            <p className="mkt-sub">
              Follow the three-step pipeline designed for reliability, strict tenant isolation, and predictable AI bills.
            </p>
            <div style={{ marginTop: 28 }}>
              <div className="bento-pill indigo" style={{ display: "inline-flex" }}>
                Active step: {WORKFLOW_STEPS[activeStep].num} — {WORKFLOW_STEPS[activeStep].title}
              </div>
            </div>
          </motion.div>

          <div className="story-steps">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.button
                key={step.num}
                type="button"
                className={`story-step ${activeStep === idx ? "active" : ""}`}
                onClick={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                onViewportEnter={() => setActiveStep(idx)}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: LUXURY_EASE }}
              >
                <div className="story-step-num">Step {step.num}</div>
                <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 600, color: "#0f172a" }}>
                  {step.title}
                </h3>
                <p style={{ margin: "0 0 14px", color: "#475569", fontSize: 14, lineHeight: 1.62 }}>
                  {step.text}
                </p>
                <div className="mono" style={{ fontSize: 11.5, color: "#64748b" }}>
                  {step.detail}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Staggered 12-Column Light Luxury Bento Grid */}
      <section id="features" className="mkt-section">
        <div className="mkt-container">
          <motion.div
            className="mkt-section-hdr"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div className="mkt-eyebrow">Platform capabilities</div>
            <h2 className="mkt-h2">Accurate support without losing inquiries</h2>
            <p className="mkt-sub">
              Crafted for SaaS and ecommerce teams that demand grounded citations, tenant isolation, and zero surprise bills.
            </p>
          </motion.div>

          <motion.div
            className="bento-grid"
            variants={BENTO_CONTAINER}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
          >
            <motion.div variants={BENTO_ITEM} whileHover={{ y: -3 }} className="bento-card bento-card-tint bento-span-7">
              <div>
                <div className="mkt-icon-box">
                  <BookOpen size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 19, fontWeight: 600, color: "#0f172a" }}>
                  Cited answers and Approved Q&amp;A overrides
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 14, lineHeight: 1.62, maxWidth: 480 }}>
                  Replies draw strictly from your indexed pages and pinned answers, attaching clickable source links underneath every response so customers trust every reply.
                </p>
              </div>
              <div className="bento-pill-row">
                <span className="bento-pill indigo">source: /pricing</span>
                <span className="bento-pill indigo">source: /refund</span>
                <span className="bento-pill indigo">source: /privacy</span>
                <span className="bento-pill">anti-hallucination</span>
              </div>
            </motion.div>

            <motion.div variants={BENTO_ITEM} whileHover={{ y: -3 }} className="bento-card bento-span-5">
              <div>
                <div className="mkt-icon-box slate">
                  <Code2 size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17.5, fontWeight: 600, color: "#0f172a" }}>
                  13 KB Shadow DOM widget
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.62 }}>
                  One async script tag that matches your exact brand color hex and logo without letting host CSS leak into the chat window.
                </p>
              </div>
              <div className="bento-pill-row">
                <span className="bento-pill">13.03 KB raw</span>
                <span className="bento-pill">5.00 KB gzip</span>
              </div>
            </motion.div>

            <motion.div variants={BENTO_ITEM} whileHover={{ y: -3 }} className="bento-card bento-span-5">
              <div>
                <div className="mkt-icon-box">
                  <Database size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17.5, fontWeight: 600, color: "#0f172a" }}>
                  90-day retention with safe export
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.62 }}>
                  Opt-in auto-export to Google Drive, S3, webhook, or signed link with fail-safe verification before deletion.
                </p>
              </div>
              <div className="bento-timeline">
                <div className="bento-day"><strong>Day 83</strong>Warning</div>
                <div className="bento-day"><strong>Day 89</strong>Verify</div>
                <div className="bento-day"><strong>Day 90</strong>Clean</div>
              </div>
            </motion.div>

            <motion.div variants={BENTO_ITEM} whileHover={{ y: -3 }} className="bento-card bento-span-7">
              <div>
                <div className="mkt-icon-box slate">
                  <Globe size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 18.5, fontWeight: 600, color: "#0f172a" }}>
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
            </motion.div>

            <motion.div variants={BENTO_ITEM} whileHover={{ y: -3 }} className="bento-card bento-span-6">
              <div>
                <div className="mkt-icon-box">
                  <UserPlus size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17.5, fontWeight: 600, color: "#0f172a" }}>
                  Automatic lead capture fallback
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.62 }}>
                  When a question is outside your docs, monthly quota reaches 100%, or an upstream model fails, visitors automatically see a clean lead form.
                </p>
              </div>
            </motion.div>

            <motion.div variants={BENTO_ITEM} whileHover={{ y: -3 }} className="bento-card bento-span-6">
              <div>
                <div className="mkt-icon-box slate">
                  <ShieldCheck size={19} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 style={{ margin: "0 0 8px", fontSize: 17.5, fontWeight: 600, color: "#0f172a" }}>
                  Per-tenant database isolation
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 13.5, lineHeight: 1.62 }}>
                  Every row is scoped by tenant_id with PostgreSQL Row-Level Security, HMAC-hashed API keys, origin allowlists, and prompt guards.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Animated Pricing Cards */}
      <section className="mkt-section mkt-section-alt">
        <div className="mkt-container">
          <motion.div
            className="mkt-section-hdr mkt-section-hdr-center"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div className="mkt-eyebrow">Simple pricing</div>
            <h2 className="mkt-h2">Straightforward, predictable plans</h2>
            <p className="mkt-sub">
              Every plan includes 90-day chat retention, opt-in auto-export, Automatic Lead Capture fallback, and a {BRAND_CONFIG.refundWindowDays}-day refund window for unused plans.
            </p>
          </motion.div>

          <motion.div
            className="pricing-grid"
            variants={BENTO_CONTAINER}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
          >
            {PRICING_PLANS.map((plan) => (
              <motion.div
                key={plan.id}
                variants={BENTO_ITEM}
                whileHover={{ y: plan.highlighted ? -7 : -4 }}
                className={`pricing-card ${plan.highlighted ? "featured" : ""}`}
              >
                <div>
                  <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
                    <h3 style={{ margin: 0, fontSize: 17.5, fontWeight: 600, color: "#0f172a" }}>{plan.name}</h3>
                    {plan.badge && <span className="badge badge-primary">{plan.badge}</span>}
                  </div>
                  <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="pricing-price">{plan.price}</span>
                    <span style={{ color: "#64748b", fontSize: 13.5 }}>{plan.period}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: "#64748b", marginTop: 8 }}>
                    {plan.monthlyEquivalent}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "#475569", lineHeight: 1.6 }}>{plan.description}</p>
                <div className="mono" style={{ fontSize: 12, color: "#4f46e5" }}>{plan.tokensLabel}</div>
                <button
                  type="button"
                  className={`btn ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}
                  style={{ width: "100%", marginTop: "auto" }}
                  onClick={() => onNavigate("/pricing")}
                >
                  Start {BRAND_CONFIG.trialDays}-day trial
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Light Luxury Final CTA */}
      <section className="mkt-section">
        <div className="mkt-container">
          <motion.div
            className="mkt-cta-banner"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
          >
            <div style={{ maxWidth: 560 }}>
              <h2 className="mkt-h2">Ready to put {BRAND_CONFIG.name} on your site</h2>
              <p className="mkt-sub">
                Start your {BRAND_CONFIG.trialDays}-day trial today or write to {BRAND_CONFIG.supportEmail} for onboarding help.
              </p>
            </div>
            <div className="mkt-cta-row">
              <button type="button" className="btn btn-primary mkt-hero-btn" onClick={() => onNavigate("/pricing")}>
                Start Free Trial
              </button>
              <a className="btn btn-secondary mkt-hero-btn" href={`mailto:${BRAND_CONFIG.supportEmail}`}>
                Email support
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
