import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "../../config/brand";

interface MarketingLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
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
            <span className="mkt-brand-mark">AI</span>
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
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => go("/app")}>
              Dashboard
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => go("/pricing")}>
              Start {BRAND_CONFIG.trialDays}-Day Trial
            </button>
          </div>

          <button
            type="button"
            className="mkt-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mkt-mobile-menu ${menuOpen ? "open" : ""}`}>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/")}>Home</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/pricing")}>Pricing</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/privacy")}>Privacy Policy</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/terms")}>Terms of Service</button>
          <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/refund")}>Refund Policy</button>
          <div className="row" style={{ marginTop: 6 }}>
            <button type="button" className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => go("/app")}>Dashboard</button>
            <button type="button" className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => go("/pricing")}>Start Trial</button>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer className="mkt-footer">
        <div className="mkt-container">
          <div className="mkt-footer-grid">
            <div>
              <div className="mkt-brand" style={{ color: "#fff", marginBottom: 10 }}>
                <span className="mkt-brand-mark">AI</span>
                <span>{BRAND_CONFIG.name}</span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "#94a3b8", maxWidth: 320, lineHeight: 1.6 }}>
                {BRAND_CONFIG.tagline}
              </p>
              <p style={{ margin: "12px 0 0", fontSize: 13 }}>
                Support:{" "}
                <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#818cf8", textDecoration: "none" }}>
                  {BRAND_CONFIG.supportEmail}
                </a>
              </p>
            </div>

            <div>
              <h4>Product</h4>
              <button type="button" className="mkt-footer-link" onClick={() => go("/")}>Overview</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/pricing")}>Pricing</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/app")}>Client Dashboard</button>
              <a className="mkt-footer-link" href="/widget-demo.html" target="_blank" rel="noreferrer">Live Widget Demo ↗</a>
            </div>

            <div>
              <h4>Policies</h4>
              <button type="button" className="mkt-footer-link" onClick={() => go("/privacy")}>Privacy Policy</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/terms")}>Terms of Service</button>
              <button type="button" className="mkt-footer-link" onClick={() => go("/refund")}>Refund Policy</button>
            </div>

            <div>
              <h4>Contact</h4>
              <a className="mkt-footer-link" href={`mailto:${BRAND_CONFIG.supportEmail}`}>{BRAND_CONFIG.supportEmail}</a>
              <span className="mkt-footer-link" style={{ cursor: "default" }}>Billing via Lemon Squeezy</span>
              <span className="mkt-footer-link" style={{ cursor: "default" }}>{BRAND_CONFIG.retentionDays}-day data retention</span>
            </div>
          </div>

          <div className="mkt-footer-bottom">
            <span>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</span>
            <span>Multi-tenant isolated · Automatic lead capture · Cancel anytime</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
