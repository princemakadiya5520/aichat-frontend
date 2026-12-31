export type ViewMode = "client" | "admin";

export type ClientTab =
  | "overview"
  | "training"
  | "qa"
  | "unanswered"
  | "leads"
  | "retention";

export interface QuotaState {
  monthly_quota: number;
  tokens_used: number;
  remaining_tokens: number;
  usage_percent: number;
  warned_90: boolean;
  exhausted_100: boolean;
  plan_code: "1d" | "1m" | "3m" | "6m" | "1y";
  plan_expiry: string;
}

export interface CrawlSource {
  id: string;
  root_url: string;
  max_pages: number;
  max_text_mb: number;
  auto_refresh_enabled: boolean;
  refresh_interval_hours: number | null;
  status: "idle" | "queued" | "running" | "completed" | "failed";
  last_crawled_at: string | null;
  next_crawl_at: string | null;
}

export interface IngestionJob {
  id: string;
  job_type: "website_crawl" | "pdf_upload" | "txt_upload" | "faq_upload" | "qa_override";
  status: "queued" | "running" | "completed" | "failed";
  target_url: string | null;
  pages_crawled: number;
  pages_skipped: number;
  chunks_created: number;
  chunks_skipped: number;
  chunks_deleted: number;
  bytes_processed: number;
  error_message: string | null;
  created_at: string;
}

export interface QAOverride {
  id: string;
  question: string;
  answer: string;
  source_url: string | null;
  priority: number;
  is_active: boolean;
  updated_at: string;
}

export interface UnansweredQuestion {
  id: string;
  question: string;
  best_score: number | null;
  reason: "no_context" | "low_relevance" | "model_unknown";
  occurrence_count: number;
  status: "open" | "resolved" | "ignored";
  last_seen_at: string;
}

export interface LeadRecord {
  id: string;
  name: string | null;
  email: string;
  company: string | null;
  message: string | null;
  source_reason: "widget" | "quota_exhausted" | "plan_expired" | "safe_mode" | "unanswered";
  created_at: string;
}

export type ExportDestination = "gdrive" | "s3" | "webhook" | "signed_link";

export interface RetentionSettings {
  retention_days: number;
  auto_export_enabled: boolean;
  destination: ExportDestination;
  destination_target: string;
  notify_email: string;
  day_83_status: "pending" | "sent" | "overdue";
  day_83_timestamp: string | null;
  day_89_status: "pending" | "verified" | "failed";
  day_89_timestamp: string | null;
  day_90_status: "scheduled" | "deleted" | "blocked_grace_period";
  grace_period_ends_at: string | null;
  last_export_url: string | null;
  last_export_error: string | null;
  current_cycle_day: number;
}

export interface ProviderHealth {
  name: string;
  role: string;
  configured: boolean;
  model: string;
  circuit_state: "closed" | "open" | "half_open";
  failure_count: number;
  retry_after_seconds: number;
}

export interface TenantAdminRecord {
  id: string;
  name: string;
  slug: string;
  status: "active" | "quarantined" | "suspended" | "expired";
  plan_code: "1d" | "1m" | "3m" | "6m" | "1y";
  allowed_origins: string[];
  monthly_quota: number;
  tokens_used: number;
  warned_90: boolean;
  exhausted_100: boolean;
  circuit_state: "closed" | "open" | "half_open";
  failure_count: number;
  retention_days: number;
  last_active_at: string;
}

export interface AuditLogRecord {
  id: string;
  tenant_id: string;
  tenant_name: string;
  actor_type: "api_key" | "admin" | "webhook" | "system" | "widget_user";
  actor_id: string | null;
  action: string;
  resource_type: string | null;
  trace_id: string | null;
  payload: Record<string, unknown>;
  created_at: string;
}

export interface ConnectionConfig {
  mode: "demo" | "live";
  apiBaseUrl: string;
  tenantApiKey: string;
  adminApiKey: string;
}
