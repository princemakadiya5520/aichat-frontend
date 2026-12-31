import { Fragment, useState } from "react";
import { Activity, Lock, RefreshCw, ShieldAlert, Unlock } from "lucide-react";
import type { AuditLogRecord, ProviderHealth, TenantAdminRecord } from "../../types";

interface OwnerAdminViewProps {
  providers: ProviderHealth[];
  tenants: TenantAdminRecord[];
  auditLogs: AuditLogRecord[];
  onToggleQuarantine: (tenantId: string) => void;
  onResetBreaker: (tenantId: string) => void;
  onResetProviderBreaker: (providerName: string) => void;
  onTriggerRetention: (tenantId: string) => void;
}

export function OwnerAdminView({
  providers,
  tenants,
  auditLogs,
  onToggleQuarantine,
  onResetBreaker,
  onResetProviderBreaker,
  onTriggerRetention,
}: OwnerAdminViewProps) {
  const [logSearch, setLogSearch] = useState("");
  const [actorFilter, setActorFilter] = useState("all");
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  const filteredLogs = auditLogs.filter((log) => {
    const matchesActor = actorFilter === "all" || log.actor_type === actorFilter;
    const matchesText = `${log.tenant_name} ${log.action} ${log.trace_id ?? ""} ${JSON.stringify(log.payload)}`
      .toLowerCase()
      .includes(logSearch.toLowerCase());
    return matchesActor && matchesText;
  });

  return (
    <div className="stack">
      {/* Sequential LLM Fallback Chain Health */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title" style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Activity size={16} strokeWidth={1.5} color="#4f46e5" />
              Sequential LLM Fallback Chain &amp; Circuit Breakers
            </h3>
            <p className="card-sub">Cache → Gemini (Primary) → Groq (Backup 1) → OpenAI/OpenRouter (Backup 2) → Safe Mode (Lead Capture + Telegram Alert)</p>
          </div>
        </div>
        <div className="grid-3">
          {providers.map((p) => (
            <div
              key={p.name}
              style={{
                border: `1px solid ${p.circuit_state === "open" ? "#fca5a5" : "var(--border)"}`,
                background: p.circuit_state === "open" ? "var(--danger-soft)" : "var(--surface-muted)",
                borderRadius: 12,
                padding: 14,
              }}
            >
              <div className="row" style={{ justifyContent: "space-between", marginBottom: 6 }}>
                <div>
                  <span style={{ fontWeight: 600, textTransform: "capitalize" }}>{p.name}</span>{" "}
                  <span style={{ fontSize: 12, color: "var(--text-subtle)" }}>· {p.role}</span>
                </div>
                <span className={`badge ${p.circuit_state === "open" ? "badge-danger" : p.circuit_state === "half_open" ? "badge-warning" : "badge-success"}`}>
                  {p.circuit_state}
                </span>
              </div>
              <div className="mono" style={{ fontSize: 11.5, color: "var(--text-muted)" }}>{p.model}</div>
              <div className="row" style={{ justifyContent: "space-between", marginTop: 10, fontSize: 12 }}>
                <span>Failures: <strong>{p.failure_count}/3</strong></span>
                {p.circuit_state !== "closed" && (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => onResetProviderBreaker(p.name)}>
                    <RefreshCw size={12} /> Reset CB
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tenant Quarantine & Circuit-Breaker Controls */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title" style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <ShieldAlert size={16} color="#dc2626" />
              Tenants, Quarantine &amp; Circuit-Breaker Controls
            </h3>
            <p className="card-sub">Isolate abusive or failing tenants so they never impact healthy tenants.</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tenant</th>
                <th>Status</th>
                <th>Plan / Usage</th>
                <th>Tenant Circuit Breaker</th>
                <th>Allowed Origins</th>
                <th style={{ textAlign: "right" }}>Controls</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((t) => {
                const pct = Math.min(100, Math.round((t.tokens_used / Math.max(1, t.monthly_quota)) * 100));
                const quarantined = t.status === "quarantined";
                return (
                  <tr key={t.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{t.name}</div>
                      <div className="mono" style={{ fontSize: 11, color: "var(--text-subtle)" }}>{t.slug}</div>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          t.status === "active"
                            ? "badge-success"
                            : t.status === "quarantined"
                            ? "badge-danger"
                            : "badge-warning"
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td>
                      <div className="mono" style={{ fontSize: 12 }}>
                        {t.plan_code.toUpperCase()} · {pct}%
                      </div>
                      <div style={{ width: 100, height: 6, background: "#e2e8f0", borderRadius: 999, marginTop: 4 }}>
                        <div
                          style={{
                            width: `${pct}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: pct >= 100 ? "#dc2626" : pct >= 90 ? "#d97706" : "#4f46e5",
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${t.circuit_state === "open" ? "badge-danger" : "badge-success"}`}>
                        {t.circuit_state} ({t.failure_count} fails)
                      </span>
                    </td>
                    <td className="mono" style={{ fontSize: 11, maxWidth: 190 }}>
                      {t.allowed_origins.join(", ")}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div className="row" style={{ justifyContent: "flex-end", gap: 6 }}>
                        {t.circuit_state !== "closed" && (
                          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onResetBreaker(t.id)}>
                            <RefreshCw size={12} /> Reset CB
                          </button>
                        )}
                        <button
                          type="button"
                          className={`btn btn-sm ${quarantined ? "btn-primary" : "btn-danger"}`}
                          onClick={() => onToggleQuarantine(t.id)}
                        >
                          {quarantined ? <><Unlock size={12} /> Release</> : <><Lock size={12} /> Quarantine</>}
                        </button>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onTriggerRetention(t.id)}>
                          Retention
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Log Viewer */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Audit Log Viewer</h3>
            <p className="card-sub">Immutable tenant-scoped security, billing, ingestion, and retention events.</p>
          </div>
          <div className="row">
            <input className="input" style={{ width: 220 }} placeholder="Search action, tenant, trace_id..." value={logSearch} onChange={(e) => setLogSearch(e.target.value)} />
            <select className="select" style={{ width: 150 }} value={actorFilter} onChange={(e) => setActorFilter(e.target.value)}>
              <option value="all">All actors</option>
              <option value="system">system</option>
              <option value="admin">admin</option>
              <option value="api_key">api_key</option>
              <option value="webhook">webhook</option>
              <option value="widget_user">widget_user</option>
            </select>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Tenant</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Trace ID</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => (
                <Fragment key={log.id}>
                  <tr
                    style={{ cursor: "pointer" }}
                    onClick={() => setExpandedLogId(expandedLogId === log.id ? null : log.id)}
                  >
                    <td style={{ whiteSpace: "nowrap", fontSize: 12 }}>{new Date(log.created_at).toLocaleString()}</td>
                    <td style={{ fontWeight: 500 }}>{log.tenant_name}</td>
                    <td><span className="badge badge-neutral">{log.actor_type}</span></td>
                    <td className="mono" style={{ color: log.action.startsWith("security.") ? "#dc2626" : "var(--text)" }}>
                      {log.action}
                    </td>
                    <td className="mono" style={{ fontSize: 11.5, color: "var(--primary)" }}>{log.trace_id || "—"}</td>
                  </tr>
                  {expandedLogId === log.id && (
                    <tr>
                      <td colSpan={5} style={{ paddingTop: 0 }}>
                        <pre className="code-block" style={{ margin: "6px 0 2px" }}>
                          {JSON.stringify(log.payload, null, 2)}
                        </pre>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
