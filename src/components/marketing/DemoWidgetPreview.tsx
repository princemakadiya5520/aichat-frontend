import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { BRAND_CONFIG } from "../../config/brand";

interface DemoMessage {
  role: "bot" | "user";
  text: string;
  citation?: string;
  showLead?: boolean;
}

const BOT_THEMES = [
  { name: "Emerald Teal", hex: "#0f766e" },
  { name: "Ocean Blue", hex: "#0369a1" },
  { name: "Midnight Slate", hex: "#1e293b" },
  { name: "Deep Indigo", hex: "#3730a3" },
  { name: "Warm Terracotta", hex: "#c2410c" },
];

const CANNED_REPLIES: { match: string[]; reply: string; citation?: string; showLead?: boolean }[] = [
  {
    match: ["price", "pricing", "cost", "plan", "how much"],
    reply: "Starter Monthly is $49/month (250,000 tokens), Quarterly is $129 / 3 months, and Yearly is $449 / year. All plans include 90-day chat retention and auto-export.",
    citation: "/pricing",
  },
  {
    match: ["refund", "cancel", "money back"],
    reply: "Unused plans (under 10% quota consumed) are eligible for a full refund within 7 days. You can cancel your subscription anytime.",
    citation: "/refund",
  },
  {
    match: ["data", "privacy", "retention", "delete", "export"],
    reply: "Every workspace is isolated per tenant with PostgreSQL RLS. Chat logs follow a 90-day retention cycle with opt-in auto-export before deletion.",
    citation: "/privacy",
  },
  {
    match: ["helicopter", "unknown", "custom enterprise", "mars"],
    reply: "That is not covered in the verified documentation. Leave your email below and the team will follow up.",
    showLead: true,
  },
];

export function DemoWidgetPreview() {
  const [themeHex, setThemeHex] = useState("#0f766e");
  const [messages, setMessages] = useState<DemoMessage[]>([
    {
      role: "bot",
      text: `Ask about ${BRAND_CONFIG.name} pricing, refunds, or data retention. Switch theme colors above or try an unknown question.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSaved, setLeadSaved] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function ask(question: string) {
    const q = question.trim();
    if (!q || isTyping) return;
    const lower = q.toLowerCase();
    const hit: { reply: string; citation?: string; showLead?: boolean } =
      CANNED_REPLIES.find((c) => c.match.some((m) => lower.includes(m))) || {
        reply: "Not found in the demo documentation. In production the widget captures the visitor's email automatically.",
        showLead: true,
      };
    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setIsTyping(true);
    const delay =
      typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 340;
    timerRef.current = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: hit.reply, citation: hit.citation, showLead: hit.showLead },
      ]);
      setIsTyping(false);
    }, delay);
  }

  return (
    <div className="demo-stage">
      <div className="demo-theme-bar">
        <div className="demo-swatches" role="group" aria-label="Preview chatbot color themes">
          {BOT_THEMES.map((t) => (
            <button
              key={t.hex}
              type="button"
              title={t.name}
              aria-label={`Switch demo bot color to ${t.name}`}
              className={`demo-swatch ${themeHex === t.hex ? "active" : ""}`}
              style={{ background: t.hex }}
              onClick={() => setThemeHex(t.hex)}
            />
          ))}
        </div>
        <span className="demo-hex-pill">{themeHex}</span>
      </div>

      <div className="demo-widget" aria-label="Interactive chatbot preview">
        <div
          className="demo-widget-hdr"
          style={{ background: `linear-gradient(135deg, ${themeHex}, #070d19)` }}
        >
          <div className="row" style={{ gap: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 13.5 }}>{BRAND_CONFIG.name}</span>
            <span style={{ fontSize: 12, color: "#cbd5e1" }}>Live preview</span>
          </div>
          <span className="demo-status">
            <span className="demo-live-dot" aria-hidden="true" />
            grounded
          </span>
        </div>

        <div className="demo-widget-body" ref={bodyRef} aria-live="polite">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`demo-bubble ${m.role}`}
              style={m.role === "user" ? { background: themeHex } : undefined}
            >
              <div>{m.text}</div>
              {m.citation && (
                <div className="cite-tag">
                  <span className="cite-dot" />
                  <span>source: {m.citation}</span>
                </div>
              )}
              {m.showLead && (
                <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(15,23,42,0.08)" }}>
                  {leadSaved ? (
                    <div style={{ fontSize: 12, color: "#15803d", fontWeight: 500 }}>
                      Saved in demo lead queue ({leadEmail})
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (leadEmail.includes("@")) setLeadSaved(true);
                      }}
                      style={{ display: "flex", gap: 8 }}
                    >
                      <input
                        className="input"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        style={{ padding: "6px 10px", fontSize: 12.5, height: 32 }}
                      />
                      <button type="submit" className="btn btn-accent btn-sm" style={{ background: themeHex }}>
                        Send
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="demo-bubble bot" aria-label="Assistant is typing">
              <div className="demo-typing">
                <span style={{ background: themeHex }} />
                <span style={{ background: themeHex }} />
                <span style={{ background: themeHex }} />
              </div>
            </div>
          )}
        </div>

        <div className="demo-chips">
          <button type="button" className="demo-chip" onClick={() => ask("What are your pricing plans?")}>Pricing</button>
          <button type="button" className="demo-chip" onClick={() => ask("What is your refund policy?")}>Refunds</button>
          <button type="button" className="demo-chip" onClick={() => ask("How do you protect privacy & data?")}>Privacy</button>
          <button type="button" className="demo-chip" onClick={() => ask("Do you sell helicopters?")}>Unknown question</button>
        </div>

        <form
          className="demo-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <input
            className="input"
            placeholder="Ask a question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ padding: "6px 10px", fontSize: 13, height: 36 }}
          />
          <button
            type="submit"
            className="btn"
            style={{ width: 36, padding: 0, background: themeHex, color: "#ffffff" }}
            aria-label="Send message"
          >
            <Send size={15} strokeWidth={1.75} />
          </button>
        </form>
      </div>
    </div>
  );
}
