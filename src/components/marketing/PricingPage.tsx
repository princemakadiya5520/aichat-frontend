import { Check, HelpCircle } from "lucide-react";
import { BRAND_CONFIG, PRICING_PLANS } from "../../config/brand";

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

const FAQS = [
  {
    q: "What happens if my website uses 100% of the monthly token quota?",
    a: "We send a warning alert at 90% usage. At 100%, AI generation pauses cleanly to prevent surprise bills and the widget switches to a Lead Capture form so you never lose customer inquiries.",
  },
  {
    q: "How does the 90-day retention and auto-export work?",
    a: "Chat logs are retained for 90 days by default. With opt-in auto-export enabled, we notify you on Day 83, verify delivery on Day 89, and only delete on Day 90 after export succeeds. Failed exports enter a grace period instead of deleting data.",
  },
  {
    q: "Can I cancel or request a refund?",
    a: `Yes. Subscriptions can be canceled anytime with no lock-in. Unused plans are eligible for a full refund within ${BRAND_CONFIG.refundWindowDays} days — see our Refund Policy or email ${BRAND_CONFIG.supportEmail}.`,
  },
  {
    q: "Who processes payments?",
    a: "Payments, invoices, and applicable sales taxes/VAT are securely handled by Dodo Payments as our Merchant of Record.",
  },
];

export function PricingPage({ onNavigate }: PricingPageProps) {
  return (
    <>
      <section className="mkt-section mkt-section-alt" style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="mkt-container">
          <div className="mkt-section-hdr">
            <h1 className="mkt-h1" style={{ fontSize: "clamp(30px, 4vw, 44px)" }}>
              Predictable pricing for {BRAND_CONFIG.name}
            </h1>
            <p className="mkt-sub">
              Start with a {BRAND_CONFIG.trialDays}-day trial. No surprise overage fees — every plan includes automatic quota alerts, lead capture, and 90-day retention with auto-export.
            </p>
          </div>

          <div className="pricing-grid">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.highlighted ? "featured" : ""}`}>
                {plan.badge && <div className="pricing-badge">{plan.badge}</div>}
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700 }}>{plan.name}</h2>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span className="pricing-price">{plan.price}</span>
                    <span style={{ color: "#64748b", fontSize: 14 }}>{plan.period}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "#059669", fontWeight: 600, marginTop: 6 }}>
                    {plan.monthlyEquivalent}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "#475569" }}>{plan.description}</p>
                <div className="badge badge-primary" style={{ alignSelf: "flex-start" }}>{plan.tokensLabel}</div>
                <ul className="pricing-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={16} color="#059669" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`btn ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}
                  style={{ width: "100%", padding: "11px 16px" }}
                  onClick={() => onNavigate("/app")}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            ))}
          </div>

          <p style={{ textAlign: "center", fontSize: 13, color: "#64748b", marginTop: 24 }}>
            Questions about plans or invoices? Email{" "}
            <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#4f46e5", fontWeight: 600 }}>
              {BRAND_CONFIG.supportEmail}
            </a>{" "}
            · Covered by our{" "}
            <button type="button" className="mkt-link" style={{ fontSize: 13, color: "#4f46e5", textDecoration: "underline" }} onClick={() => onNavigate("/refund")}>
              {BRAND_CONFIG.refundWindowDays}-day Refund Policy
            </button>.
          </p>
        </div>
      </section>

      <section className="mkt-section">
        <div className="mkt-container" style={{ maxWidth: 820 }}>
          <div className="mkt-section-hdr" style={{ marginBottom: 28 }}>
            <h2 className="mkt-h2">Frequently asked questions</h2>
          </div>
          <div className="stack">
            {FAQS.map((item) => (
              <div key={item.q} className="mkt-feature-card">
                <h3 style={{ margin: "0 0 6px", fontSize: 15.5, display: "flex", alignItems: "center", gap: 8 }}>
                  <HelpCircle size={17} color="#4f46e5" />
                  {item.q}
                </h3>
                <p style={{ margin: 0, color: "#475569", fontSize: 14, lineHeight: 1.65 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
