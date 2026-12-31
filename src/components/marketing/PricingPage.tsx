import { Check } from "lucide-react";
import { BRAND_CONFIG, PRICING_PLANS } from "../../config/brand";

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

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
      <section className="mkt-section mkt-section-alt" style={{ paddingTop: 64, paddingBottom: 64 }}>
        <div className="mkt-container">
          <div className="mkt-section-hdr mkt-section-hdr-center">
            <h1 className="mkt-h1" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
              Pricing for {BRAND_CONFIG.name}
            </h1>
            <p className="mkt-sub">
              Start with a {BRAND_CONFIG.trialDays}-day trial. Every plan includes 90-day chat retention, opt-in auto-export, and Automatic Lead Capture fallback.
            </p>
          </div>

          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.highlighted ? "featured" : ""}`}>
                <div>
                  <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline" }}>
                    <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "#0f172a" }}>{plan.name}</h2>
                    {plan.badge && <span className="badge badge-primary">{plan.badge}</span>}
                  </div>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="pricing-price">{plan.price}</span>
                    <span className="pricing-meta" style={{ color: "#64748b", fontSize: 14 }}>{plan.period}</span>
                  </div>
                  <div className="pricing-meta" style={{ fontSize: 13, color: "#475569", marginTop: 8 }}>
                    {plan.monthlyEquivalent}
                  </div>
                </div>
                <p className="pricing-meta" style={{ margin: 0, fontSize: 13.5, color: "#475569" }}>{plan.description}</p>
                <div className="mono pricing-tokens" style={{ fontSize: 12, color: "#0f766e" }}>{plan.tokensLabel}</div>
                <ul className="pricing-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={15} strokeWidth={1.75} color={plan.highlighted ? "#2dd4bf" : "#0f766e"} style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`btn ${plan.highlighted ? "btn-accent" : "btn-secondary"}`}
                  style={{ width: "100%", height: 40 }}
                  onClick={() => onNavigate("/app")}
                >
                  Start {BRAND_CONFIG.trialDays}-day trial
                </button>
              </div>
            ))}
          </div>

          <p style={{ textAlign: "center", fontSize: 13, color: "#666666", marginTop: 24 }}>
            Questions? Email{" "}
            <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#0f766e", fontWeight: 500 }}>
              {BRAND_CONFIG.supportEmail}
            </a>{" "}
            · Covered by our{" "}
            <button type="button" className="mkt-link" style={{ fontSize: 13, color: "#0f766e", textDecoration: "underline" }} onClick={() => onNavigate("/refund")}>
              {BRAND_CONFIG.refundWindowDays}-day refund policy
            </button>
          </p>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container" style={{ maxWidth: 780 }}>
          <div className="mkt-section-hdr" style={{ marginBottom: 32 }}>
            <h2 className="mkt-h2">Common questions</h2>
          </div>
          <div className="stack">
            {FAQS.map((item) => (
              <div key={item.q} className="mkt-faq-card">
                <h3 style={{ margin: "0 0 8px", fontSize: 15, fontWeight: 600, color: "#0f172a" }}>{item.q}</h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 14, lineHeight: 1.6 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
