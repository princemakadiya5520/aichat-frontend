import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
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
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function go(path: string) {
    setMenuOpen(false);
    onNavigate(path);
  }

  function goFeatures() {
    setMenuOpen(false);
    if (currentPath !== "/") {
      onNavigate("/");
      window.setTimeout(() => {
        document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="mkt-page">
        <motion.div className="mkt-scroll-bar" style={{ scaleX }} aria-hidden="true" />

        <header className={`mkt-nav ${scrolled ? "scrolled" : ""}`}>
          <div className="mkt-nav-inner">
            <button type="button" className="mkt-brand" onClick={() => go("/")}>
              <span className="mkt-brand-mark"><BrandGlyph /></span>
              <span>{BRAND_CONFIG.name}</span>
            </button>

            <nav className="mkt-links" aria-label="Main navigation">
              <button type="button" className="mkt-link" onClick={goFeatures}>
                Features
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
                Refund
              </button>
            </nav>

            <div className="mkt-nav-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => go("/pricing")}>
                Start Free Trial
              </button>
            </div>

            <button
              type="button"
              className="mkt-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </div>

          <div className={`mkt-mobile-menu ${menuOpen ? "open" : ""}`}>
            <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={goFeatures}>Features</button>
            <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/pricing")}>Pricing</button>
            <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/privacy")}>Privacy Policy</button>
            <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/terms")}>Terms of Service</button>
            <button type="button" className="mkt-link" style={{ textAlign: "left" }} onClick={() => go("/refund")}>Refund Policy</button>
            <div className="row" style={{ marginTop: 8 }}>
              <button type="button" className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => go("/app")}>Dashboard</button>
              <button type="button" className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => go("/pricing")}>Start Free Trial</button>
            </div>
          </div>
        </header>

        <main style={{ flex: 1 }}>{children}</main>

        <footer className="mkt-footer">
          <div className="mkt-container">
            <div className="mkt-footer-grid">
              <div>
                <div className="mkt-brand" style={{ color: "#0f172a", marginBottom: 12 }}>
                  <span className="mkt-brand-mark"><BrandGlyph /></span>
                  <span>{BRAND_CONFIG.name}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "#64748b", maxWidth: 320, lineHeight: 1.6 }}>
                  {BRAND_CONFIG.tagline}
                </p>
                <p style={{ margin: "12px 0 0", fontSize: 13 }}>
                  <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#4f46e5", fontWeight: 500, textDecoration: "none" }}>
                    {BRAND_CONFIG.supportEmail}
                  </a>
                </p>
              </div>

              <div>
                <h4>Product</h4>
                <button type="button" className="mkt-footer-link" onClick={goFeatures}>Features</button>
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
                <h4>Support</h4>
                <p style={{ margin: 0, fontSize: 13.5, color: "#64748b", lineHeight: 1.6 }}>
                  Billing handled by Dodo Payments. {BRAND_CONFIG.refundWindowDays}-day refund window for unused plans.
                </p>
              </div>
            </div>

            <div className="mkt-footer-bottom">
              <span>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</span>
              <span>90-day chat retention · Opt-in auto-export</span>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
