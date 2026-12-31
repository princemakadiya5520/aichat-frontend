import { useState, type FormEvent } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "../../config/brand";

interface AdminGateProps {
  apiBaseUrl: string;
  onUnlock: (verifiedAdminKey: string, verifiedApiBaseUrl: string) => void;
  onBackToSite: () => void;
}

export function AdminGate({ apiBaseUrl, onUnlock, onBackToSite }: AdminGateProps) {
  const [baseUrl, setBaseUrl] = useState(apiBaseUrl);
  const [adminKey, setAdminKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const cleanedBase = baseUrl.trim().replace(/\/+$/, "");
    const cleanedKey = adminKey.trim();

    if (!cleanedBase || !cleanedKey) {
      setError("Enter both API Base URL and your Owner Admin Key.");
      return;
    }

    setChecking(true);
    try {
      const resp = await fetch(`${cleanedBase}/admin/tenants`, {
        method: "GET",
        headers: {
          "X-Admin-Key": cleanedKey,
        },
        cache: "no-store",
      });

      if (resp.status === 429) {
        setError("Too many failed attempts. Please wait 60 seconds and try again.");
        setAdminKey("");
        return;
      }

      if (!resp.ok) {
        setError("Access denied. Invalid Owner Admin Key.");
        setAdminKey("");
        return;
      }

      // Keep verified key in React memory only (never stored in localStorage/sessionStorage)
      onUnlock(cleanedKey, cleanedBase);
    } catch {
      setError("Unable to reach the backend server to verify admin credentials.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        background: "radial-gradient(circle at 20% 20%, rgba(15, 118, 110, 0.14), transparent 45%), #0b1220",
      }}
    >
      <div
        className="card stack"
        style={{
          width: "100%",
          maxWidth: 420,
          gap: 18,
          padding: 28,
          borderRadius: 16,
          border: "1px solid #cbd5e1",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
        }}
      >
        <div className="row" style={{ gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "#f0fdfa",
              border: "1px solid #99f6e4",
              color: "#0f766e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Lock size={19} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "#0f172a" }}>
              {BRAND_CONFIG.name} Owner Admin
            </h1>
            <p style={{ margin: 0, fontSize: 12.5, color: "#64748b" }}>
              Server-verified access required. Keys stay in memory only.
            </p>
          </div>
        </div>

        <form className="stack" style={{ gap: 14 }} onSubmit={handleSubmit} autoComplete="off">
          <div className="field">
            <label htmlFor="admin-api-url">Backend API URL</label>
            <input
              id="admin-api-url"
              className="input mono"
              type="url"
              required
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://api.yourdomain.com"
            />
          </div>

          <div className="field">
            <label htmlFor="admin-api-key">Owner Admin Key</label>
            <input
              id="admin-api-key"
              className="input mono"
              type="password"
              required
              autoComplete="new-password"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter ADMIN_API_KEY"
            />
          </div>

          {error && (
            <div className="banner banner-danger" role="alert" style={{ padding: "10px 12px", fontSize: 12.5 }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-accent" disabled={checking} style={{ width: "100%", height: 42 }}>
            <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
            {checking ? "Verifying with server..." : "Verify & Unlock Admin"}
          </button>
        </form>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onBackToSite}
          style={{ width: "100%" }}
        >
          Back to website
        </button>
      </div>
    </div>
  );
}
