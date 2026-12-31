import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "../../config/brand";

interface MarketingLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}

function BrandGlyph() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function MarketingLayout({ currentPath, onNavigate, children }: MarketingLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function go(path: string) {
    setMenuOpen(false);
    onNavigate(path);
  }

  return (
    <div className="mkt-page">
      <header className="mkt-nav">
        <div className="mkt-nav-inner">
          <button type="button" className="mkt-brand" onClick={() => go("/")}>
            <span className="mkt-brand-mark"><BrandGlyph /></span>
            <span>{BRAND_CONFIG.name}</span>
          </button>

          <nav className="mkt-links" aria-label="Main navigation">
            <button type="button" className={`mkt-link ${currentPath === "/" ? "active" : ""}`} onClick={() => go("/")}>
              Home
            </button>
            <button type="button" className={`mkt-link ${currentPath === "/pricing" ? "active" : ""}`} onClick={() => go("/pricing")}>
              Pricing
            </button>
            <button type="button" className={`mkt-link ${currentPath === "/privacy" ? "active" : ""}`} onClick={() => go("/privacy")}>
              Privacy
            </button>
            <button type="button" className={`mkt-link ${currentPath === "/terms" ? "active" : ""}`} onClick={() => go("/terms")}>
              Terms
            </button>
            <button type="button" className={`mkt-link ${currentPath === "/refund" ? "active" : ""}`} onClick={() => go("/refund")}>
              Refunds
            </button>
          </nav>

          <div className="mkt-nav-actions">
            <button type="button" className="mkt-link" onClick={() => go("/app")}>
              Dashboard
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => go("/pricing")}>
              Start {BRAND_CONFIG.trialDays}-day trial
            </button>
          </div>

          <button
            type="button"
            className="mkt-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>

        <div className={`mkt-mobile-menu ${menuOpen ? "open" : ""}`}>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/")}>Home</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/pricing")}>Pricing</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/privacy")}>Privacy Policy</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/terms")}>Terms of Service</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/refund")}>Refund Policy</button>
          <div className="row" style={{ marginTop: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => go("/app")}>Dashboard</button>
            <button type="button" className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => go("/pricing")}>Start trial</button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer className="mkt-footer">
        <div className="mkt-container">
          <div className="mkt-footer-grid">
            <div>
              <div className="mkt-brand" style={{ color: "#ededed", marginBottom: 12 }}>
                <span className="mkt-brand-mark" style={{ background: "#ededed", color: "#141415" }}>
                  <BrandGlyph />
                </span>
                <span>{BRAND_CONFIG.name}</span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "#85858b", maxWidth: 320, lineHeight: 1.6 }}>
                {BRAND_CONFIG.tagline}
              </p>
              <p style={{ margin: "12px 0 0", fontSize: 13 }}>
                <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#ededed", textDecoration: "none" }}>
                  {BRAND_CONFIG.supportEmail}
                </a>
              </p>
            </div>

            <div>
              <h4>Product</h4>
              <button type="button" className="mkt-footer-link" onClick={() => go("/")}>Overview</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/pricing")}>Pricing</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/app")}>Dashboard</button>
              <a className="mkt-footer-link" href="/widget-demo.html" target="_blank" rel="noreferrer">Widget isolation demo</a>
            </div>

            <div>
              <h4>Policies</h4>
              <button type="button" className="mkt-footer-link" onClick={() => go("/privacy")}>Privacy Policy</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/terms")}>Terms of Service</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/refund")}>Refund Policy</button>
            </div>

            <div>
              <h4>Billing</h4>
              <a className="mkt-footer-link" href={`mailto:${BRAND_CONFIG.supportEmail}`}>{BRAND_CONFIG.supportEmail}</a>
              <span className="mkt-footer-link" style={{ cursor: "default" }}>Billing via Dodo Payments</span>
              <span className="mkt-footer-link" style={{ cursor: "default" }}>{BRAND_CONFIG.retentionDays}-day data retention</span>
            </div>
          </div>

          <div className="mkt-footer-bottom">
            <span>© {new Date().getFullYear()} {BRAND_CONFIG.name}</span>
            <span>Multi-tenant isolated · 7-day refund window · Cancel anytime</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
