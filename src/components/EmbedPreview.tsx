import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";

interface EmbedPreviewProps {
  apiBaseUrl: string;
  tenantApiKey: string;
}

export function EmbedPreview({ apiBaseUrl, tenantApiKey }: EmbedPreviewProps) {
  const [brandName, setBrandName] = useState("Acme Support");
  const [brandColor, setBrandColor] = useState("#4f46e5");
  const [logoUrl, setLogoUrl] = useState("");
  const [position, setPosition] = useState<"bottom-right" | "bottom-left">("bottom-right");
  const [copied, setCopied] = useState(false);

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

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Embeddable &lt;script&gt; Chat Widget</h3>
          <p className="card-sub">Shadow DOM isolated · zero host CSS leakage · streaming replies &amp; citations · automatic lead capture fallback</p>
        </div>
        <span className="badge badge-success">Under 25 KB target</span>
      </div>

      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="stack" style={{ gap: 12 }}>
          <div className="grid-2" style={{ gap: 10 }}>
            <div className="field">
              <label>Brand Name</label>
              <input className="input" value={brandName} onChange={(e) => setBrandName(e.target.value)} />
            </div>
            <div className="field">
              <label>Brand Color</label>
              <div className="row" style={{ gap: 6 }}>
                <input
                  type="color"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  style={{ width: 38, height: 34, padding: 2, border: "1px solid #cbd5e1", borderRadius: 6, background: "#fff" }}
                />
                <input className="input mono" value={brandColor} onChange={(e) => setBrandColor(e.target.value)} style={{ flex: 1 }} />
              </div>
            </div>
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            <div className="field">
              <label>Logo URL (optional)</label>
              <input className="input" placeholder="https://acme.com/logo.png" value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} />
            </div>
            <div className="field">
              <label>Position</label>
              <select className="select" value={position} onChange={(e) => setPosition(e.target.value as "bottom-right" | "bottom-left")}>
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
          <div className="mini-widget">
            <div className="mini-widget-hdr" style={{ background: brandColor }}>
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 7,
                  background: "rgba(255,255,255,0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  overflow: "hidden",
                }}
              >
                {logoUrl ? <img src={logoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : brandName.slice(0, 1).toUpperCase()}
              </div>
              <div>
                <div>{brandName || "Support"}</div>
                <div style={{ fontSize: 10, opacity: 0.85, fontWeight: 400 }}>AI Support Assistant</div>
              </div>
            </div>
            <div style={{ padding: 12, background: "#f8fafc", display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ alignSelf: "flex-end", background: brandColor, color: "#fff", padding: "7px 10px", borderRadius: 10, fontSize: 12 }}>
                What is your refund policy?
              </div>
              <div style={{ alignSelf: "flex-start", background: "#fff", border: "1px solid #e2e8f0", padding: "8px 10px", borderRadius: 10, fontSize: 12 }}>
                Annual plans include a full 30-day money-back guarantee.
                <div style={{ marginTop: 6 }}>
                  <span className="badge badge-primary" style={{ fontSize: 10 }}>★ Approved Q&amp;A · Refunds</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                <div style={{ flex: 1, background: "#fff", border: "1px solid #cbd5e1", borderRadius: 8, padding: "6px 9px", fontSize: 11.5, color: "#94a3b8" }}>
                  Ask a question...
                </div>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: brandColor, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Send size={13} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
