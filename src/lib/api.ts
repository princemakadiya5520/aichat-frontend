import type {
  AuditLogRecord,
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
} from "../types";

async function requestJson<T>(
  cfg: ConnectionConfig,
  path: string,
  options: RequestInit = {},
  useAdmin = false
): Promise<T> {
  const base = cfg.apiBaseUrl.replace(/\/+$/, "");
  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  if (useAdmin && cfg.adminApiKey) {
    headers["X-Admin-Key"] = cfg.adminApiKey;
  } else if (cfg.tenantApiKey) {
    headers["X-API-Key"] = cfg.tenantApiKey;
  }

  const resp = await fetch(`${base}${path}`, { ...options, headers });
  if (!resp.ok) {
    const text = await resp.text().catch(() => "");
    throw new Error(`API ${resp.status}: ${text || resp.statusText}`);
  }
  if (resp.status === 204) return undefined as T;
  return resp.json() as Promise<T>;
}

export interface HealthPayload {
  status: string;
  environment: string;
  database: string;
  pgvector: string;
  llm_providers: Record<
    string,
    {
      configured: boolean;
      model: string;
      circuit_state: "closed" | "open" | "half_open";
      failure_count: number;
      retry_after_seconds: number;
    }
  >;
}

export const liveApi = {
  health: (cfg: ConnectionConfig) => requestJson<HealthPayload>(cfg, "/health"),
  getUsage: (cfg: ConnectionConfig) => requestJson<QuotaState>(cfg, "/v1/usage"),
  listLeads: (cfg: ConnectionConfig) => requestJson<LeadRecord[]>(cfg, "/v1/leads"),
  getRetention: (cfg: ConnectionConfig) => requestJson<RetentionSettings>(cfg, "/v1/retention"),
  updateRetention: (
    cfg: ConnectionConfig,
    payload: { retention_days?: number; alert_email?: string }
  ) =>
    requestJson<RetentionSettings>(cfg, "/v1/retention", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  listSources: (cfg: ConnectionConfig) => requestJson<CrawlSource[]>(cfg, "/v1/knowledge/sources"),
  startCrawl: (
    cfg: ConnectionConfig,
    payload: {
      root_url: string;
      max_pages: number;
      max_text_mb: number;
      auto_refresh_enabled: boolean;
      refresh_interval_hours: number | null;
    }
  ) =>
    requestJson<IngestionJob>(cfg, "/v1/knowledge/crawl", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  recrawlSource: (cfg: ConnectionConfig, sourceId: string) =>
    requestJson<IngestionJob>(cfg, `/v1/knowledge/sources/${sourceId}/recrawl`, { method: "POST" }),
  updateSource: (
    cfg: ConnectionConfig,
    sourceId: string,
    payload: { auto_refresh_enabled?: boolean; refresh_interval_hours?: number | null }
  ) =>
    requestJson<CrawlSource>(cfg, `/v1/knowledge/sources/${sourceId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  deleteSource: (cfg: ConnectionConfig, sourceId: string) =>
    requestJson<void>(cfg, `/v1/knowledge/sources/${sourceId}`, { method: "DELETE" }),
  listJobs: (cfg: ConnectionConfig) => requestJson<IngestionJob[]>(cfg, "/v1/knowledge/jobs"),
  uploadKnowledgeFile: (
    cfg: ConnectionConfig,
    kind: "pdf" | "txt" | "faq",
    file: File,
    title?: string
  ) => {
    const form = new FormData();
    form.append("file", file);
    if (title) form.append("title", title);
    return requestJson<IngestionJob>(cfg, `/v1/knowledge/upload/${kind}`, {
      method: "POST",
      body: form,
    });
  },
  listQAOverrides: (cfg: ConnectionConfig) =>
    requestJson<QAOverride[]>(cfg, "/v1/knowledge/qa-overrides"),
  createQAOverride: (
    cfg: ConnectionConfig,
    payload: { question: string; answer: string; source_url?: string | null; priority: number; is_active: boolean }
  ) =>
    requestJson<QAOverride>(cfg, "/v1/knowledge/qa-overrides", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateQAOverride: (
    cfg: ConnectionConfig,
    id: string,
    payload: Partial<{ question: string; answer: string; source_url: string | null; priority: number; is_active: boolean }>
  ) =>
    requestJson<QAOverride>(cfg, `/v1/knowledge/qa-overrides/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteQAOverride: (cfg: ConnectionConfig, id: string) =>
    requestJson<void>(cfg, `/v1/knowledge/qa-overrides/${id}`, { method: "DELETE" }),
  listUnanswered: (cfg: ConnectionConfig) =>
    requestJson<UnansweredQuestion[]>(cfg, "/v1/knowledge/unanswered"),
  resolveUnanswered: (cfg: ConnectionConfig, id: string, answer: string) =>
    requestJson<QAOverride>(cfg, `/v1/knowledge/unanswered/${id}/resolve`, {
      method: "POST",
      body: JSON.stringify({ answer, priority: 20 }),
    }),
  updateUnansweredStatus: (cfg: ConnectionConfig, id: string, status: "open" | "resolved" | "ignored") =>
    requestJson<UnansweredQuestion>(cfg, `/v1/knowledge/unanswered/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  listTenants: (cfg: ConnectionConfig) =>
    requestJson<TenantAdminRecord[]>(cfg, "/admin/tenants", {}, true),
  toggleQuarantine: (cfg: ConnectionConfig, tenantId: string) =>
    requestJson<{ tenant_id: string; status: TenantAdminRecord["status"] }>(
      cfg,
      `/admin/tenants/${tenantId}/quarantine`,
      { method: "POST" },
      true
    ),
  resetTenantBreaker: (cfg: ConnectionConfig, tenantId: string) =>
    requestJson<{ tenant_id: string; circuit_state: "closed"; failure_count: number }>(
      cfg,
      `/admin/tenants/${tenantId}/reset-breaker`,
      { method: "POST" },
      true
    ),
  resetProviderBreaker: (cfg: ConnectionConfig, providerName: string) =>
    requestJson<{ provider: string; circuit_state: "closed"; failure_count: number }>(
      cfg,
      `/admin/providers/${providerName}/reset-breaker`,
      { method: "POST" },
      true
    ),
  listAuditLogs: (cfg: ConnectionConfig) =>
    requestJson<AuditLogRecord[]>(cfg, "/admin/audit-logs", {}, true),
  triggerRetention: (cfg: ConnectionConfig, tenantId: string) =>
    requestJson<Record<string, unknown>>(
      cfg,
      `/admin/tenants/${tenantId}/retention`,
      { method: "POST" },
      true
    ),
};

export function mapHealthToProviders(health: HealthPayload): ProviderHealth[] {
  const roleMap: Record<string, string> = {
    gemini: "Primary",
    groq: "Backup 1",
    openai: "Backup 2",
    openrouter: "Backup 2",
  };
  return Object.entries(health.llm_providers || {}).map(([name, info]) => ({
    name,
    role: roleMap[name] || "Backup",
    configured: info.configured,
    model: info.model,
    circuit_state: info.circuit_state,
    failure_count: info.failure_count,
    retry_after_seconds: info.retry_after_seconds,
  }));
}
