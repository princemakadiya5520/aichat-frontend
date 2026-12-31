import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { BRAND_CONFIG, PRICING_PLANS } from "../../config/brand";
import { DemoVideoWalkthrough } from "./DemoVideoWalkthrough";

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FAQS = [
  {
    q: "What happens at 100% of the monthly token quota?",
    a: "You receive a warning alert at 90% usage. At 100%, AI generation pauses automatically to prevent surprise bills and the widget switches to Automatic Lead Capture fallback so visitors can still reach your team.",
  },
  {
    q: "How does 90-day retention and auto-export work?",
    a: "Chat logs are kept for 90 days. With opt-in auto-export enabled, a warning goes out on Day 83, delivery is verified on Day 89, and deletion runs on Day 90 only after export succeeds. Failed exports enter a 7-day grace period.",
  },
  {
    q: "Can I cancel or request a refund?",
    a: `Yes. Cancel anytime with no fee. Plans that have consumed less than 10% of their monthly AI token quota are eligible for a full refund within ${BRAND_CONFIG.refundWindowDays} days — email ${BRAND_CONFIG.supportEmail}.`,
  },
  {
    q: "Who processes payments?",
    a: "Payments, invoices, and applicable taxes are handled by Dodo Payments as our Merchant of Record.",
  },
];

export function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <>
      <section className="mkt-section mkt-section-alt" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div className="mkt-container">
          <motion.div
            className="mkt-section-hdr mkt-section-hdr-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
          >
            <div className="mkt-eyebrow">Transparent pricing</div>
            <h1 className="mkt-h1" style={{ fontSize: "clamp(34px, 4.2vw, 50px)" }}>
              Pricing for {BRAND_CONFIG.name}
            </h1>
            <p className="mkt-sub">
              Start with a {BRAND_CONFIG.trialDays}-day trial. Every plan includes 90-day chat retention, opt-in auto-export, and Automatic Lead Capture fallback.
            </p>
          </motion.div>

          <div className="pricing-grid">
            {PRICING_PLANS.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: plan.highlighted ? -7 : -4 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: LUXURY_EASE }}
                className={`pricing-card ${plan.highlighted ? "featured" : ""}`}
              >
                <div>
                  <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
                    <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "#0f172a" }}>{plan.name}</h2>
                    {plan.badge && <span className="badge badge-primary">{plan.badge}</span>}
                  </div>
                  <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="pricing-price">{plan.price}</span>
                    <span style={{ color: "#64748b", fontSize: 14 }}>{plan.period}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "#64748b", marginTop: 8 }}>
                    {plan.monthlyEquivalent}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "#475569", lineHeight: 1.6 }}>{plan.description}</p>
                <div className="mono" style={{ fontSize: 12, color: "#4f46e5" }}>{plan.tokensLabel}</div>
                <ul className="pricing-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={15} strokeWidth={2} color="#4f46e5" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`btn ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}
                  style={{ width: "100%", height: 42 }}
                  onClick={() => onNavigate("/app")}
                >
                  Start {BRAND_CONFIG.trialDays}-day trial
                </button>
              </motion.div>
            ))}
          </div>

          <p style={{ textAlign: "center", fontSize: 13, color: "#64748b", marginTop: 28 }}>
            Questions? Email{" "}
            <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#4f46e5", fontWeight: 500 }}>
              {BRAND_CONFIG.supportEmail}
            </a>{" "}
            · Covered by our{" "}
            <button type="button" className="mkt-link" style={{ fontSize: 13, color: "#4f46e5", textDecoration: "underline" }} onClick={() => onNavigate("/refund")}>
              {BRAND_CONFIG.refundWindowDays}-day refund policy
            </button>
          </p>

          <div
            style={{
              marginTop: 32,
              background: "#ffffff",
              border: "1px solid rgba(79, 70, 229, 0.22)",
              borderRadius: 18,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
              boxShadow: "0 10px 30px -15px rgba(79, 70, 229, 0.14)",
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 600, color: "#0f172a" }}>
                Free 10-minute done-for-you setup
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "#475569" }}>
                Send your website URL and we will train, match your brand colors, and configure your 14-day free trial for you.
              </p>
            </div>
            <a
              className="btn btn-primary"
              href={`mailto:${BRAND_CONFIG.supportEmail}?subject=Free%2014-Day%20Trial%20Setup%20-%20${encodeURIComponent(BRAND_CONFIG.name)}&body=Hi%20aichat%20team%2C%0A%0APlease%20set%20up%20my%2014-day%20free%20trial.%0AMy%20website%20URL%3A%20%0APreferred%20plan%20(Starter%20%2F%20Quarterly%20%2F%20Yearly)%3A%20`}
            >
              Request Free Setup
            </a>
          </div>
        </div>
      </section>

      <section className="mkt-section mkt-section-white">
        <div className="mkt-container">
          <motion.div
            className="mkt-section-hdr mkt-section-hdr-center"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
          >
            <div className="mkt-eyebrow">Plan Walkthrough</div>
            <h2 className="mkt-h2">What happens after you buy a plan</h2>
            <p className="mkt-sub">
              Preview the setup flow, live AI replies, automatic lead capture, and embed snippet before starting your {BRAND_CONFIG.trialDays}-day trial.
            </p>
          </motion.div>
          <DemoVideoWalkthrough onNavigate={onNavigate} compact />
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container" style={{ maxWidth: 780 }}>
          <motion.div
            className="mkt-section-hdr"
            style={{ marginBottom: 32 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
          >
            <h2 className="mkt-h2">Common questions</h2>
          </motion.div>
          <div className="stack">
            {FAQS.map((item, idx) => (
              <motion.div
                key={item.q}
                className="mkt-faq-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: LUXURY_EASE }}
              >
                <h3 style={{ margin: "0 0 8px", fontSize: 15.5, fontWeight: 600, color: "#0f172a" }}>{item.q}</h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 14, lineHeight: 1.65 }}>{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
