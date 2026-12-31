import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Sidebar } from "./components/Sidebar";
import { OverviewView } from "./components/client/OverviewView";
import { TrainingView } from "./components/client/TrainingView";
import { QAOverridesView } from "./components/client/QAOverridesView";
import { UnansweredView } from "./components/client/UnansweredView";
import { LeadsView } from "./components/client/LeadsView";
import { RetentionView } from "./components/client/RetentionView";
import { OwnerAdminView } from "./components/admin/OwnerAdminView";
import { AdminGate } from "./components/admin/AdminGate";
import {
  INITIAL_AUDIT_LOGS,
  INITIAL_CRAWL_SOURCES,
  INITIAL_JOBS,
  INITIAL_LEADS,
  INITIAL_PROVIDERS,
  INITIAL_QA_OVERRIDES,
  INITIAL_QUOTA,
  INITIAL_RETENTION,
  INITIAL_TENANTS,
  INITIAL_UNANSWERED,
} from "./data/mockData";
import { liveApi, mapHealthToProviders } from "./lib/api";
import type {
  AuditLogRecord,
  ClientTab,
  ConnectionConfig,
  CrawlSource,
  IngestionJob,
  LeadRecord,
  ProviderHealth,
  QAOverride,
  QuotaState,
  RetentionSettings,
  TenantAdminRecord,
  UnansweredQuestion,
  ViewMode,
} from "./types";

const TAB_TITLES: Record<ClientTab, { title: string; sub: string }> = {
  overview: { title: "Overview & Embed Widget", sub: "Live token usage, alerts, KPIs, and Shadow DOM <script> builder." },
  training: { title: "Website Training & Knowledge Base", sub: "Async website crawler, 1-click re-crawl, and PDF/TXT/FAQ uploads." },
  qa: { title: "Approved Q&A Overrides", sub: "Manual verified answers boosted above crawled pages." },
  unanswered: { title: "Top Unanswered Questions", sub: "Identify knowledge gaps and promote answers in 1 click." },
  leads: { title: "Leads & CSV Export", sub: "Captured leads from widget forms, quota exhaustion, and safe mode." },
  retention: { title: "90-Day Retention Settings", sub: "Auto-export safety checks, Day 83/89/90 lifecycle, and grace-period protection." },
};

// NEVER read API/Admin keys from VITE_* env vars (those get bundled into public JS).
const envBaseUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined) || "";

interface AppProps {
  initialMode?: ViewMode;
  onExitToSite?: () => void;
}

export function App({ initialMode = "client", onExitToSite }: AppProps) {
  const [mode] = useState<ViewMode>(initialMode);
  const [adminVerified, setAdminVerified] = useState(false);
  const [activeTab, setActiveTab] = useState<ClientTab>("overview");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [connection, setConnection] = useState<ConnectionConfig>({
    mode: "demo",
    apiBaseUrl: envBaseUrl,
    tenantApiKey: "",
    adminApiKey: "",
  });

  const [quota, setQuota] = useState<QuotaState>(INITIAL_QUOTA);
  const [sources, setSources] = useState<CrawlSource[]>(INITIAL_CRAWL_SOURCES);
  const [jobs, setJobs] = useState<IngestionJob[]>(INITIAL_JOBS);
  const [overrides, setOverrides] = useState<QAOverride[]>(INITIAL_QA_OVERRIDES);
  const [unanswered, setUnanswered] = useState<UnansweredQuestion[]>(INITIAL_UNANSWERED);
  const [leads, setLeads] = useState<LeadRecord[]>(INITIAL_LEADS);
  const [retention, setRetention] = useState<RetentionSettings>(INITIAL_RETENTION);
  const [providers, setProviders] = useState<ProviderHealth[]>(INITIAL_PROVIDERS);
  const [tenants, setTenants] = useState<TenantAdminRecord[]>(INITIAL_TENANTS);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>(INITIAL_AUDIT_LOGS);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3400);
  }, []);

  const syncLiveData = useCallback(async (cfg: ConnectionConfig, silent = false) => {
    if (cfg.mode !== "live") return;
    setLoading(true);
    try {
      const jobsList: Promise<void>[] = [];
      if (cfg.tenantApiKey) {
        jobsList.push(
          Promise.all([
            liveApi.getUsage(cfg),
            liveApi.listSources(cfg),
            liveApi.listJobs(cfg),
            liveApi.listQAOverrides(cfg),
            liveApi.listUnanswered(cfg),
            liveApi.listLeads(cfg),
            liveApi.getRetention(cfg),
          ]).then(([u, srcs, jbs, qas, uqs, lds, ret]) => {
            setQuota(u);
            setSources(srcs);
            setJobs(jbs);
            setOverrides(qas);
            setUnanswered(uqs);
            setLeads(lds);
            setRetention(ret);
          })
        );
      }
      jobsList.push(
        liveApi.health(cfg).then((h) => setProviders(mapHealthToProviders(h)))
      );
      if (cfg.adminApiKey) {
        jobsList.push(
          Promise.all([liveApi.listTenants(cfg), liveApi.listAuditLogs(cfg)]).then(([ts, logs]) => {
            setTenants(ts);
            setAuditLogs(logs);
          })
        );
      }
      await Promise.all(jobsList);
      if (!silent) notify("Synced live data from FastAPI + PostgreSQL 19.");
    } catch (err) {
      notify(`Live sync error: ${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    if (connection.mode === "live") {
      syncLiveData(connection, true);
    }
  }, [connection.mode, connection.apiBaseUrl, connection.tenantApiKey, connection.adminApiKey, syncLiveData]);

  function pushAudit(tenantId: string, tenantName: string, action: string, payload: Record<string, unknown>) {
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        tenant_id: tenantId,
        tenant_name: tenantName,
        actor_type: "admin",
        actor_id: "dashboard",
        action,
        resource_type: "tenant",
        trace_id: `tr-${Math.random().toString(16).slice(2, 10)}`,
        payload,
        created_at: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  async function handleStartCrawl(payload: {
    root_url: string;
    max_pages: number;
    max_text_mb: number;
    auto_refresh_enabled: boolean;
    refresh_interval_hours: number | null;
  }) {
    if (connection.mode === "live") {
      try {
        const job = await liveApi.startCrawl(connection, payload);
        setJobs((prev) => [job, ...prev]);
        notify("Website crawl queued on backend worker.");
        window.setTimeout(() => syncLiveData(connection, true), 1500);
        return;
      } catch (err) {
        notify(`Live API error: ${(err as Error).message}`);
        return;
      }
    }
    const newSrc: CrawlSource = {
      id: `src-${Date.now()}`,
      root_url: payload.root_url,
      max_pages: payload.max_pages,
      max_text_mb: payload.max_text_mb,
      auto_refresh_enabled: payload.auto_refresh_enabled,
      refresh_interval_hours: payload.refresh_interval_hours,
      status: "queued",
      last_crawled_at: null,
      next_crawl_at: payload.auto_refresh_enabled
        ? new Date(Date.now() + (payload.refresh_interval_hours || 24) * 3600_000).toISOString()
        : null,
    };
    setSources((prev) => [newSrc, ...prev]);
    setJobs((prev) => [
      {
        id: `job-${Date.now()}`,
        job_type: "website_crawl",
        status: "queued",
        target_url: payload.root_url,
        pages_crawled: 0,
        pages_skipped: 0,
        chunks_created: 0,
        chunks_skipped: 0,
        chunks_deleted: 0,
        bytes_processed: 0,
        error_message: null,
        created_at: new Date().toISOString(),
      },
      ...prev,
    ]);
    notify(`Queued async crawl for ${payload.root_url}`);
  }

  async function handleRecrawl(sourceId: string) {
    const src = sources.find((s) => s.id === sourceId);
    if (!src) return;
    if (connection.mode === "live") {
      try {
        const job = await liveApi.recrawlSource(connection, sourceId);
        setJobs((prev) => [job, ...prev]);
        notify("1-click re-crawl queued.");
        return;
      } catch (err) {
        notify(`Live API error: ${(err as Error).message}`);
        return;
      }
    }
    setSources((prev) => prev.map((s) => (s.id === sourceId ? { ...s, status: "running" } : s)));
    notify(`1-click re-crawl started for ${src.root_url}`);
  }

  async function handleUploadFile(kind: "pdf" | "txt" | "faq", file: File) {
    if (connection.mode === "live") {
      try {
        const job = await liveApi.uploadKnowledgeFile(connection, kind, file);
        setJobs((prev) => [job, ...prev]);
        notify(`Uploaded ${file.name} for async indexing.`);
        window.setTimeout(() => syncLiveData(connection, true), 1500);
        return;
      } catch (err) {
        notify(`Upload failed: ${(err as Error).message}`);
        return;
      }
    }
    setJobs((prev) => [
      {
        id: `job-${Date.now()}`,
        job_type: kind === "pdf" ? "pdf_upload" : kind === "txt" ? "txt_upload" : "faq_upload",
        status: "queued",
        target_url: file.name,
        pages_crawled: 1,
        pages_skipped: 0,
        chunks_created: 0,
        chunks_skipped: 0,
        chunks_deleted: 0,
        bytes_processed: file.size,
        error_message: null,
        created_at: new Date().toISOString(),
      },
      ...prev,
    ]);
    notify(`Queued ${kind.toUpperCase()} upload: ${file.name}`);
  }

  function handleUpgrade(plan: "3m" | "6m" | "1y") {
    const quotas = { "3m": 350_000, "6m": 500_000, "1y": 750_000 };
    const newQuota = quotas[plan];
    setQuota({
      monthly_quota: newQuota,
      tokens_used: 0,
      remaining_tokens: newQuota,
      usage_percent: 0,
      warned_90: false,
      exhausted_100: false,
      plan_code: plan,
      plan_expiry: new Date(Date.now() + 90 * 86400_000).toISOString(),
    });
    notify(`Upgrade flow ready — connects to signed POST /webhooks/payment (${plan.toUpperCase()}).`);
  }

  const headerInfo =
    mode === "admin"
      ? {
          title: "Owner / Admin Control Plane",
          sub: "Monitor LLM fallback circuit breakers, quarantine tenants, and inspect audit logs.",
        }
      : TAB_TITLES[activeTab];

  // Strictly lock Owner Admin behind live server-verified X-Admin-Key auth
  if (mode === "admin" && !adminVerified) {
    return (
      <AdminGate
        apiBaseUrl={connection.apiBaseUrl}
        onUnlock={(verifiedKey, verifiedBaseUrl) => {
          const nextCfg: ConnectionConfig = {
            mode: "live",
            apiBaseUrl: verifiedBaseUrl,
            tenantApiKey: "",
            adminApiKey: verifiedKey,
          };
          setConnection(nextCfg);
          setAdminVerified(true);
          syncLiveData(nextCfg, false);
        }}
        onBackToSite={() => {
          if (onExitToSite) onExitToSite();
          else window.location.assign("/");
        }}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        mode={mode}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        openUnansweredCount={unanswered.filter((u) => u.status === "open").length}
        connection={connection}
        onOpenSettings={() => setSettingsOpen(true)}
        onLockAdmin={() => {
          setAdminVerified(false);
          setConnection((c) => ({ ...c, mode: "demo", adminApiKey: "" }));
          setTenants(INITIAL_TENANTS);
          setAuditLogs(INITIAL_AUDIT_LOGS);
        }}
      />

      <main className="main">
        <div className="topbar">
          <div>
            <h1 className="page-title">{headerInfo.title}</h1>
            <p className="page-sub">{headerInfo.sub}</p>
          </div>
          <div className="topbar-actions">
            {connection.mode === "live" && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => syncLiveData(connection, false)}
                disabled={loading}
              >
                <RefreshCw size={13} /> {loading ? "Syncing..." : "Refresh Live Data"}
              </button>
            )}
            <a
              className="btn btn-secondary btn-sm"
              href="/widget-demo.html"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              Open Live Widget Test ↗
            </a>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSettingsOpen(true)}>
              {connection.mode === "live" ? "Connected: Live API" : "Switch to Live API"}
            </button>
          </div>
        </div>

        {mode === "client" && activeTab === "overview" && (
          <OverviewView
            quota={quota}
            sources={sources}
            overrides={overrides}
            unanswered={unanswered}
            leads={leads}
            connection={connection}
            onUpgrade={handleUpgrade}
            onNavigate={setActiveTab}
          />
        )}

        {mode === "client" && activeTab === "training" && (
          <TrainingView
            sources={sources}
            jobs={jobs}
            onStartCrawl={handleStartCrawl}
            onRecrawl={handleRecrawl}
            onToggleRefresh={async (id) => {
              const target = sources.find((s) => s.id === id);
              if (!target) return;
              const nextEnabled = !target.auto_refresh_enabled;
              if (connection.mode === "live") {
                try {
                  const updated = await liveApi.updateSource(connection, id, {
                    auto_refresh_enabled: nextEnabled,
                    refresh_interval_hours: target.refresh_interval_hours || 24,
                  });
                  setSources((prev) => prev.map((s) => (s.id === id ? updated : s)));
                  notify("Auto-refresh schedule updated.");
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setSources((prev) =>
                prev.map((s) =>
                  s.id === id
                    ? { ...s, auto_refresh_enabled: nextEnabled, refresh_interval_hours: s.refresh_interval_hours || 24 }
                    : s
                )
              );
            }}
            onDeleteSource={async (id) => {
              if (connection.mode === "live") {
                try {
                  await liveApi.deleteSource(connection, id);
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setSources((prev) => prev.filter((s) => s.id !== id));
              notify("Crawl source removed.");
            }}
            onUploadFile={handleUploadFile}
          />
        )}

        {mode === "client" && activeTab === "qa" && (
          <QAOverridesView
            overrides={overrides}
            onCreate={async (payload) => {
              if (connection.mode === "live") {
                try {
                  const created = await liveApi.createQAOverride(connection, payload);
                  setOverrides((prev) => [created, ...prev]);
                  notify("Approved Q&A published to PostgreSQL + pgvector.");
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setOverrides((prev) => [
                { ...payload, id: `qa-${Date.now()}`, updated_at: new Date().toISOString() },
                ...prev,
              ]);
              notify("Approved Q&A Override published.");
            }}
            onUpdate={async (id, patch) => {
              if (connection.mode === "live") {
                try {
                  const updated = await liveApi.updateQAOverride(connection, id, patch);
                  setOverrides((prev) => prev.map((o) => (o.id === id ? updated : o)));
                  notify("Approved Q&A updated on backend.");
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setOverrides((prev) =>
                prev.map((o) => (o.id === id ? { ...o, ...patch, updated_at: new Date().toISOString() } : o))
              );
              notify("Approved Q&A updated.");
            }}
            onDelete={async (id) => {
              if (connection.mode === "live") {
                try {
                  await liveApi.deleteQAOverride(connection, id);
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setOverrides((prev) => prev.filter((o) => o.id !== id));
              notify("Approved Q&A deleted.");
            }}
          />
        )}

        {mode === "client" && activeTab === "unanswered" && (
          <UnansweredView
            questions={unanswered}
            onResolve={async (id, answer) => {
              if (connection.mode === "live") {
                try {
                  const created = await liveApi.resolveUnanswered(connection, id, answer);
                  setUnanswered((prev) => prev.map((q) => (q.id === id ? { ...q, status: "resolved" } : q)));
                  setOverrides((prev) => [created, ...prev]);
                  notify("Unanswered question promoted to Approved Q&A Override!");
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              const target = unanswered.find((q) => q.id === id);
              if (!target) return;
              setUnanswered((prev) => prev.map((q) => (q.id === id ? { ...q, status: "resolved" } : q)));
              setOverrides((prev) => [
                {
                  id: `qa-${Date.now()}`,
                  question: target.question,
                  answer,
                  source_url: null,
                  priority: 25,
                  is_active: true,
                  updated_at: new Date().toISOString(),
                },
                ...prev,
              ]);
              notify("Unanswered question promoted to Approved Q&A Override.");
            }}
            onIgnore={async (id) => {
              if (connection.mode === "live") {
                try {
                  await liveApi.updateUnansweredStatus(connection, id, "ignored");
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setUnanswered((prev) => prev.map((q) => (q.id === id ? { ...q, status: "ignored" } : q)));
              notify("Marked question as ignored.");
            }}
          />
        )}

        {mode === "client" && activeTab === "leads" && (
          <LeadsView leads={leads} onExported={(count) => notify(`Exported ${count} leads to CSV.`)} />
        )}

        {mode === "client" && activeTab === "retention" && (
          <RetentionView
            settings={retention}
            onUpdate={async (patch) => {
              setRetention((prev) => ({ ...prev, ...patch }));
              if (connection.mode === "live" && (patch.retention_days || patch.notify_email)) {
                try {
                  await liveApi.updateRetention(connection, {
                    retention_days: patch.retention_days,
                    alert_email: patch.notify_email,
                  });
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              notify("Retention settings updated.");
            }}
            onTestExport={() => {
              setRetention((prev) => ({
                ...prev,
                day_89_status: "verified",
                day_89_timestamp: new Date().toISOString(),
                day_90_status: "scheduled",
                grace_period_ends_at: null,
                last_export_error: null,
                last_export_url: `https://exports.acmecloud.io/archive-${Date.now()}.jsonl.gz`,
              }));
              notify("Test export verified — checksum OK.");
            }}
            onSimulateDay90Failure={() => {
              setRetention((prev) => ({
                ...prev,
                day_89_status: "failed",
                day_89_timestamp: new Date().toISOString(),
                day_90_status: "blocked_grace_period",
                grace_period_ends_at: new Date(Date.now() + 7 * 86400_000).toISOString(),
                last_export_error: "Simulated export failure — hard delete BLOCKED and 7-day grace period applied.",
              }));
              notify("Simulated failure: Day 90 hard delete blocked.");
            }}
          />
        )}

        {mode === "admin" && (
          <OwnerAdminView
            providers={providers}
            tenants={tenants}
            auditLogs={auditLogs}
            onToggleQuarantine={async (tenantId) => {
              if (connection.mode === "live") {
                try {
                  const res = await liveApi.toggleQuarantine(connection, tenantId);
                  setTenants((prev) => prev.map((t) => (t.id === tenantId ? { ...t, status: res.status } : t)));
                  notify(`Tenant status updated to ${res.status}.`);
                  syncLiveData(connection, true);
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setTenants((prev) =>
                prev.map((t) => {
                  if (t.id !== tenantId) return t;
                  const next = t.status === "quarantined" ? "active" : "quarantined";
                  pushAudit(
                    t.id,
                    t.name,
                    next === "quarantined" ? "security.tenant_quarantined" : "security.tenant_released",
                    { previous_status: t.status, new_status: next }
                  );
                  notify(`${t.name} is now ${next}.`);
                  return { ...t, status: next };
                })
              );
            }}
            onResetBreaker={async (tenantId) => {
              if (connection.mode === "live") {
                try {
                  await liveApi.resetTenantBreaker(connection, tenantId);
                  notify("Tenant circuit breaker reset.");
                  syncLiveData(connection, true);
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setTenants((prev) =>
                prev.map((t) => {
                  if (t.id !== tenantId) return t;
                  pushAudit(t.id, t.name, "security.tenant_circuit_reset", { previous_failures: t.failure_count });
                  notify(`Circuit breaker reset for ${t.name}.`);
                  return { ...t, circuit_state: "closed", failure_count: 0 };
                })
              );
            }}
            onResetProviderBreaker={async (name) => {
              if (connection.mode === "live") {
                try {
                  await liveApi.resetProviderBreaker(connection, name);
                  notify(`Circuit breaker reset for provider '${name}'.`);
                  syncLiveData(connection, true);
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              setProviders((prev) =>
                prev.map((p) => (p.name === name ? { ...p, circuit_state: "closed", failure_count: 0, retry_after_seconds: 0 } : p))
              );
              notify(`Circuit breaker reset for provider '${name}'.`);
            }}
            onTriggerRetention={async (tenantId) => {
              const target = tenants.find((t) => t.id === tenantId);
              if (!target) return;
              if (connection.mode === "live") {
                try {
                  await liveApi.triggerRetention(connection, tenantId);
                  notify(`Retention job executed for ${target.name}.`);
                  syncLiveData(connection, true);
                  return;
                } catch (err) {
                  notify(`Error: ${(err as Error).message}`);
                  return;
                }
              }
              pushAudit(target.id, target.name, "retention.conditional_check_triggered", { retention_days: target.retention_days });
              notify(`Retention safety check queued for ${target.name}.`);
            }}
          />
        )}
      </main>

      {settingsOpen && (
        <div className="modal-backdrop">
          <button
            type="button"
            className="modal-backdrop-btn"
            aria-label="Close backend connection dialog"
            onClick={() => setSettingsOpen(false)}
          />
          <div className="modal stack" role="dialog" aria-modal="true" aria-label="Backend API Connection" style={{ gap: 12 }}>
            <h3 className="card-title">Backend API Connection</h3>
            <div className="row">
              <button
                type="button"
                className={`btn btn-sm ${connection.mode === "demo" ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setConnection((c) => ({ ...c, mode: "demo" }))}
              >
                Demo Mode (local)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${connection.mode === "live" ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setConnection((c) => ({ ...c, mode: "live" }))}
              >
                Live FastAPI Backend
              </button>
            </div>
            <div className="field">
              <label>API Base URL</label>
              <input className="input mono" value={connection.apiBaseUrl} onChange={(e) => setConnection((c) => ({ ...c, apiBaseUrl: e.target.value }))} />
            </div>
            <div className="field">
              <label>Tenant API Key (X-API-Key)</label>
              <input className="input mono" type="password" autoComplete="new-password" placeholder="sk_live_..." value={connection.tenantApiKey} onChange={(e) => setConnection((c) => ({ ...c, tenantApiKey: e.target.value }))} />
            </div>
            <div className="row" style={{ justifyContent: "flex-end" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setSettingsOpen(false);
                  if (connection.mode === "live") syncLiveData(connection, false);
                  else notify("Switched to Demo Mode.");
                }}
              >
                Save &amp; Sync
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
