import type { ClientTab, ConnectionConfig, CrawlSource, LeadRecord, QAOverride, QuotaState, UnansweredQuestion } from "../../types";
import { EmbedPreview } from "../EmbedPreview";
import { TokenMeter } from "../TokenMeter";

interface OverviewViewProps {
  quota: QuotaState;
  sources: CrawlSource[];
  overrides: QAOverride[];
  unanswered: UnansweredQuestion[];
  leads: LeadRecord[];
  connection: ConnectionConfig;
  onUpgrade: (plan: "3m" | "6m" | "1y") => void;
  onNavigate: (tab: ClientTab) => void;
}

export function OverviewView({
  quota,
  sources,
  overrides,
  unanswered,
  leads,
  connection,
  onUpgrade,
  onNavigate,
}: OverviewViewProps) {
  const openUnanswered = unanswered.filter((u) => u.status === "open").length;
  const activeOverrides = overrides.filter((o) => o.is_active).length;

  return (
    <div className="stack">
      <TokenMeter quota={quota} onUpgrade={onUpgrade} />

      <div className="grid-4">
        <button type="button" className="card kpi-card-btn" onClick={() => onNavigate("training")}>
          <div className="kpi-label">Website Sources</div>
          <div className="kpi-value">{sources.length}</div>
          <div className="kpi-hint">
            {sources.filter((s) => s.auto_refresh_enabled).length} auto-refreshing
          </div>
        </button>
        <button type="button" className="card kpi-card-btn" onClick={() => onNavigate("qa")}>
          <div className="kpi-label">Approved Q&amp;A Overrides</div>
          <div className="kpi-value">{activeOverrides}</div>
          <div className="kpi-hint">Prioritized above crawled pages</div>
        </button>
        <button type="button" className="card kpi-card-btn" onClick={() => onNavigate("unanswered")}>
          <div className="kpi-label">Open Unanswered</div>
          <div className="kpi-value" style={{ color: openUnanswered > 0 ? "#d97706" : undefined }}>
            {openUnanswered}
          </div>
          <div className="kpi-hint">1-click promote to Q&amp;A</div>
        </button>
        <button type="button" className="card kpi-card-btn" onClick={() => onNavigate("leads")}>
          <div className="kpi-label">Leads Captured</div>
          <div className="kpi-value">{leads.length}</div>
          <div className="kpi-hint">Widget, quota &amp; safe-mode forms</div>
        </button>
      </div>

      <EmbedPreview
        apiBaseUrl={connection.apiBaseUrl}
        tenantApiKey={connection.tenantApiKey}
      />
    </div>
  );
}
