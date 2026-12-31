import { AlertTriangle, ArrowUpRight, Gauge } from "lucide-react";
import type { QuotaState } from "../types";

interface TokenMeterProps {
  quota: QuotaState;
  onUpgrade: (plan: "3m" | "6m" | "1y") => void;
}

export function TokenMeter({ quota, onUpgrade }: TokenMeterProps) {
  const pct = Math.min(100, Math.max(0, quota.usage_percent));
  const isExhausted = quota.exhausted_100 || pct >= 100;
  const isWarning = !isExhausted && (quota.warned_90 || pct >= 90);
  const fillColor = isExhausted ? "#dc2626" : isWarning ? "#d97706" : "#0f766e";

  return (
    <div className="stack">
      {isExhausted && (
        <div className="banner banner-danger" role="alert">
          <div className="row">
            <AlertTriangle size={18} />
            <div>
              <strong>100% Monthly Token Quota Exhausted</strong> — AI replies are paused and the widget is automatically rendering the Lead Capture fallback form.
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onUpgrade("3m")}>
            Upgrade / Top-Up Now <ArrowUpRight size={14} />
          </button>
        </div>
      )}

      {isWarning && (
        <div className="banner banner-warning" role="alert">
          <div className="row">
            <AlertTriangle size={18} />
            <div>
              <strong>Approaching Quota Limit ({pct.toFixed(1)}% used)</strong> — One background warning alert was dispatched. Top up or upgrade before hitting 100% to avoid pausing AI chat.
            </div>
          </div>
          <button type="button" className="btn btn-warning btn-sm" onClick={() => onUpgrade("3m")}>
            Upgrade / Top-Up <ArrowUpRight size={14} />
          </button>
        </div>
      )}

      <div className="card">
        <div className="card-header" style={{ marginBottom: 10 }}>
          <div>
            <h3 className="card-title" style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Gauge size={16} strokeWidth={1.5} color={fillColor} />
              Live Monthly Token Meter
            </h3>
            <p className="card-sub">
              Plan: <strong className="mono">{quota.plan_code.toUpperCase()}</strong> · Renews / expires{" "}
              {new Date(quota.plan_expiry).toLocaleDateString()}
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 20, fontWeight: 600, fontVariantNumeric: "tabular-nums", color: fillColor }}>
              {pct.toFixed(1)}%
            </div>
            <div className="kpi-hint">
              {quota.remaining_tokens.toLocaleString()} tokens left
            </div>
          </div>
        </div>

        <div className="meter-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="meter-fill" style={{ width: `${pct}%`, background: fillColor }} />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 8,
            fontSize: 12.5,
            color: "var(--text-subtle)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span>Used: <strong>{quota.tokens_used.toLocaleString()}</strong></span>
          <span>90% alert threshold: {Math.floor(quota.monthly_quota * 0.9).toLocaleString()}</span>
          <span>Quota: <strong>{quota.monthly_quota.toLocaleString()}</strong></span>
        </div>
      </div>
    </div>
  );
}
