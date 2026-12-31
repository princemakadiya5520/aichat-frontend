import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";

interface EmbedPreviewProps {
  apiBaseUrl: string;
  tenantApiKey: string;
}

const COLOR_PRESETS = [
  { name: "Emerald Teal", hex: "#0f766e" },
  { name: "Ocean Blue", hex: "#0369a1" },
  { name: "Obsidian Slate", hex: "#0f172a" },
  { name: "Deep Indigo", hex: "#3730a3" },
  { name: "Warm Terracotta", hex: "#c2410c" },
];

export function EmbedPreview({ apiBaseUrl, tenantApiKey }: EmbedPreviewProps) {
  const [brandName, setBrandName] = useState("aichat Support");
  const [brandColor, setBrandColor] = useState("#0f766e");
  const [logoUrl, setLogoUrl] = useState("");
  const [position, setPosition] = useState<"bottom-right" | "bottom-left">("bottom-right");
  const [copied, setCopied] = useState(false);
  const [hexCopied, setHexCopied] = useState(false);

  const safeKey = tenantApiKey || "sk_live_your_tenant_key";
  const safeApi = apiBaseUrl || "https://api.yourdomain.com";
  const snippet = `<script
  src="${safeApi.replace(/\/+$/, "")}/widget.js"
  data-api-key="${safeKey}"
  data-api-url="${safeApi.replace(/\/+$/, "")}"
  data-brand-name="${brandName}"
  data-brand-color="${brandColor}"${logoUrl ? `\n  data-logo-url="${logoUrl}"` : ""}
  data-position="${position}"
  async
></script>`;

  function handleCopy() {
    navigator.clipboard?.writeText(snippet).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  function handleCopyHex() {
    navigator.clipboard?.writeText(brandColor).catch(() => {});
    setHexCopied(true);
    window.setTimeout(() => setHexCopied(false), 1400);
  }

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title" style={{ fontWeight: 600 }}>Embeddable &lt;script&gt; Chat Widget</h3>
          <p className="card-sub">Shadow DOM isolated · zero host CSS leakage · streaming replies &amp; citations · automatic lead capture fallback</p>
        </div>
        <span className="badge badge-success">Under 25 KB target</span>
      </div>

      <div className="grid-2" style={{ alignItems: "start", gap: 20 }}>
        <div className="stack" style={{ gap: 14 }}>
          <div className="grid-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="widget-brand-name">Brand Name</label>
              <input
                id="widget-brand-name"
                className="input"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="widget-brand-color">Brand Color</label>
              <div className="row" style={{ gap: 6 }}>
                <input
                  type="color"
                  aria-label="Pick brand color"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  style={{ width: 38, height: 36, padding: 2, border: "1px solid #cbd5e1", borderRadius: 8, background: "#fff", cursor: "pointer" }}
                />
                <input
                  id="widget-brand-color"
                  className="input mono"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  style={{ flex: 1 }}
                />
              </div>
            </div>
          </div>

          <div className="field">
            <label>Curated Chatbot Color Themes</label>
            <div className="row" style={{ gap: 10 }}>
              {COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.hex}
                  type="button"
                  title={preset.name}
                  aria-label={`Use ${preset.name} (${preset.hex})`}
                  className={`color-swatch ${brandColor.toLowerCase() === preset.hex ? "active" : ""}`}
                  style={{ background: preset.hex }}
                  onClick={() => setBrandColor(preset.hex)}
                />
              ))}
              <span style={{ fontSize: 12, color: "#64748b" }}>
                {COLOR_PRESETS.find((p) => p.hex === brandColor.toLowerCase())?.name || "Custom"}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm mono"
                onClick={handleCopyHex}
                style={{ height: 24, padding: "0 8px", fontSize: 11 }}
              >
                {hexCopied ? "Copied!" : brandColor}
              </button>
            </div>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div className="field">
              <label htmlFor="widget-logo-url">Logo URL (optional)</label>
              <input
                id="widget-logo-url"
                className="input"
                placeholder="https://yourdomain.com/logo.png"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="widget-position">Position</label>
              <select
                id="widget-position"
                className="select"
                value={position}
                onChange={(e) => setPosition(e.target.value as "bottom-right" | "bottom-left")}
              >
                <option value="bottom-right">Bottom Right</option>
                <option value="bottom-left">Bottom Left</option>
              </select>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <pre className="code-block" style={{ margin: 0 }}>{snippet}</pre>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCopy}
              style={{ position: "absolute", top: 10, right: 10 }}
            >
              {copied ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy</>}
            </button>
          </div>
        </div>

        <div className="widget-preview-box" style={{ justifyContent: position === "bottom-left" ? "flex-start" : "flex-end" }}>
          <div
            className="mini-widget"
            style={{
              borderRadius: 16,
              border: "1px solid #e2e8f0",
              boxShadow: "0 18px 42px rgba(15, 23, 42, 0.14)",
              overflow: "hidden",
              width: "100%",
              maxWidth: 340,
            }}
          >
            <div
              className="mini-widget-hdr"
              style={{
                background: `linear-gradient(135deg, ${brandColor}, #0b1220)`,
                padding: "14px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                color: "#f8fafc",
              }}
            >
              <div className="row" style={{ gap: 10 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 9,
                    background: "rgba(255,255,255,0.18)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    fontWeight: 600,
                    overflow: "hidden",
                  }}
                >
                  {logoUrl ? <img src={logoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : (brandName || "A").slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13.5, lineHeight: 1.2 }}>{brandName || "Support"}</div>
                  <div style={{ fontSize: 11, color: "#cbd5e1", display: "inline-flex", alignItems: "center", gap: 5, marginTop: 2 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: "#5eead4", display: "inline-block" }} />
                    Online · AI Assistant
                  </div>
                </div>
              </div>
            </div>

            <div style={{ padding: 14, background: "#f8fafc", display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  alignSelf: "flex-end",
                  background: brandColor,
                  color: "#ffffff",
                  padding: "8px 12px",
                  borderRadius: "13px 13px 4px 13px",
                  fontSize: 12.5,
                  lineHeight: 1.45,
                  maxWidth: "85%",
                }}
              >
                What is your refund policy?
              </div>
              <div
                style={{
                  alignSelf: "flex-start",
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  color: "#0f172a",
                  padding: "9px 12px",
                  borderRadius: "13px 13px 13px 4px",
                  fontSize: 12.5,
                  lineHeight: 1.48,
                  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
                  maxWidth: "90%",
                }}
              >
                Unused plans (under 10% quota) are eligible for a full refund within 7 days.
                <div style={{ marginTop: 7 }}>
                  <span className="cite-tag" style={{ marginTop: 0, fontSize: 10.5 }}>
                    <span className="cite-dot" />
                    source: /refund
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 4, paddingTop: 10, borderTop: "1px solid #e2e8f0" }}>
                <div
                  style={{
                    flex: 1,
                    background: "#ffffff",
                    border: "1px solid #cbd5e1",
                    borderRadius: 10,
                    padding: "7px 11px",
                    fontSize: 12,
                    color: "#64748b",
                  }}
                >
                  Ask a question...
                </div>
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: brandColor,
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Send size={14} strokeWidth={1.75} aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
