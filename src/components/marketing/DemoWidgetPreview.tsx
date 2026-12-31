import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "../../config/brand";

interface DemoMessage {
  role: "bot" | "user";
  text: string;
  citation?: string;
  showLead?: boolean;
}

const CANNED_REPLIES: { match: string[]; reply: string; citation?: string; showLead?: boolean }[] = [
  {
    match: ["price", "pricing", "cost", "plan", "how much"],
    reply: "Starter Monthly is $49/month (250k tokens), Quarterly is $129 / 3 months, and Yearly is $449 / year. All plans include 90-day retention and auto-export.",
    citation: "★ Pricing Page · /pricing",
  },
  {
    match: ["refund", "cancel", "money back"],
    reply: "Unused plans are covered by a 7-day refund window, and you can cancel your subscription anytime with zero friction.",
    citation: "★ Refund Policy · /refund",
  },
  {
    match: ["data", "privacy", "retention", "delete", "export"],
    reply: "Every workspace is strictly isolated per tenant. Chat logs follow a 90-day retention policy with opt-in auto-export (S3, Google Drive, Webhook, or signed link) before deletion.",
    citation: "Privacy Policy · /privacy",
  },
  {
    match: ["helicopter", "unknown", "custom enterprise", "mars"],
    reply: "I don't have that exact detail in our verified documentation yet. Leave your email below and our team will follow up right away!",
    showLead: true,
  },
];

export function DemoWidgetPreview() {
  const [messages, setMessages] = useState<DemoMessage[]>([
    {
      role: "bot",
      text: `Hi! I'm ${BRAND_CONFIG.name}'s interactive preview widget. Ask about pricing, refunds, data privacy, or try an unknown question to see lead capture.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSaved, setLeadSaved] = useState(false);

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    const hit: { reply: string; citation?: string; showLead?: boolean } =
      CANNED_REPLIES.find((c) => c.match.some((m) => lower.includes(m))) || {
        reply: "I couldn't find that in the demo knowledge base — in production I'll answer strictly from your site and capture the visitor's email automatically.",
        showLead: true,
      };
    setMessages((prev) => [
      ...prev,
      { role: "user", text: q },
      { role: "bot", text: hit.reply, citation: hit.citation, showLead: hit.showLead },
    ]);
    setInput("");
  }

  return (
    <div className="demo-widget" aria-label="Interactive chatbot demo preview">
      <div className="demo-widget-hdr">
        <div className="row" style={{ gap: 9 }}>
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              background: "rgba(255,255,255,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 12,
            }}
          >
            AI
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13.5 }}>{BRAND_CONFIG.name}</div>
            <div style={{ fontSize: 11, opacity: 0.88 }}>Interactive Live Preview</div>
          </div>
        </div>
        <span className="badge" style={{ background: "rgba(255,255,255,0.2)", color: "#fff", fontSize: 10.5 }}>
          <Sparkles size={11} /> Online
        </span>
      </div>

      <div className="demo-widget-body">
        {messages.map((m, idx) => (
          <div key={idx} className={`demo-bubble ${m.role}`}>
            <div>{m.text}</div>
            {m.citation && (
              <div style={{ marginTop: 6 }}>
                <span className="badge badge-primary" style={{ fontSize: 10.5 }}>{m.citation}</span>
              </div>
            )}
            {m.showLead && (
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid #e2e8f0" }}>
                {leadSaved ? (
                  <div style={{ fontSize: 12, color: "#047857", fontWeight: 600 }}>
                    Thanks! Demo lead captured ({leadEmail}).
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (leadEmail.includes("@")) setLeadSaved(true);
                    }}
                    style={{ display: "flex", gap: 6 }}
                  >
                    <input
                      className="input"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      style={{ padding: "5px 8px", fontSize: 12 }}
                    />
                    <button type="submit" className="btn btn-primary btn-sm" style={{ padding: "5px 9px", fontSize: 11.5 }}>
                      Send
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="demo-chips">
        <button type="button" className="demo-chip" onClick={() => ask("What are your pricing plans?")}>Pricing?</button>
        <button type="button" className="demo-chip" onClick={() => ask("What is your refund policy?")}>Refunds?</button>
        <button type="button" className="demo-chip" onClick={() => ask("How do you protect privacy & data?")}>Privacy?</button>
        <button type="button" className="demo-chip" onClick={() => ask("Do you sell helicopters?")}>Unknown Q</button>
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
          placeholder="Try asking a question..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ padding: "7px 10px", fontSize: 13 }}
        />
        <button type="submit" className="btn btn-primary btn-sm" aria-label="Send message">
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
