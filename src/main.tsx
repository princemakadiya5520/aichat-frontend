import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { BRAND_CONFIG } from "./config/brand";
import { LandingPage } from "./components/marketing/LandingPage";
import { MarketingLayout } from "./components/marketing/MarketingLayout";
import { PricingPage } from "./components/marketing/PricingPage";
import {
  PrivacyPolicyPage,
  RefundPolicyPage,
  TermsOfServicePage,
} from "./components/marketing/LegalPages";
import "./index.css";
import "./marketing.css";

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "");
  return clean || "/";
}

function RouterRoot() {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": `${BRAND_CONFIG.name} — 24/7 AI Website Support Chatbot`,
      "/pricing": `Pricing — ${BRAND_CONFIG.name}`,
      "/privacy": `Privacy Policy — ${BRAND_CONFIG.name}`,
      "/terms": `Terms of Service — ${BRAND_CONFIG.name}`,
      "/refund": `Refund Policy — ${BRAND_CONFIG.name}`,
      "/app": `Dashboard — ${BRAND_CONFIG.name}`,
      "/dashboard": `Dashboard — ${BRAND_CONFIG.name}`,
      "/admin": `Owner Admin — ${BRAND_CONFIG.name}`,
    };
    document.title = titles[path] || `${BRAND_CONFIG.name}`;
  }, [path]);

  function navigate(target: string) {
    const next = normalizePath(target);
    if (next !== path) {
      window.history.pushState({}, "", next);
      setPath(next);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (path === "/admin" || path.startsWith("/admin/")) {
    return <App initialMode="admin" onExitToSite={() => navigate("/")} />;
  }

  if (path === "/app" || path.startsWith("/app/") || path === "/dashboard" || path.startsWith("/dashboard/")) {
    return <App initialMode="client" onExitToSite={() => navigate("/")} />;
  }

  let page = <LandingPage onNavigate={navigate} />;
  if (path === "/pricing") {
    page = <PricingPage onNavigate={navigate} />;
  } else if (path === "/privacy") {
    page = <PrivacyPolicyPage />;
  } else if (path === "/terms") {
    page = <TermsOfServicePage />;
  } else if (path === "/refund") {
    page = <RefundPolicyPage />;
  }

  return (
    <MarketingLayout currentPath={path} onNavigate={navigate}>
      {page}
    </MarketingLayout>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterRoot />
  </StrictMode>
);
