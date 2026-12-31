import { CheckCircle2, CloudUpload, ShieldAlert, ShieldCheck } from "lucide-react";
import type { ExportDestination, RetentionSettings } from "../../types";

interface RetentionViewProps {
  settings: RetentionSettings;
  onUpdate: (patch: Partial<RetentionSettings>) => void;
  onTestExport: () => void;
  onSimulateDay90Failure: () => void;
}

const DEST_LABELS: Record<ExportDestination, { label: string; placeholder: string }> = {
  gdrive: { label: "Google Drive Folder", placeholder: "gdrive://folder_id/chatbot-archives" },
  s3: { label: "Amazon S3 Bucket", placeholder: "s3://bucket-name/prefix/" },
  webhook: { label: "Signed Webhook URL", placeholder: "https://hooks.company.com/retention-export" },
  signed_link: { label: "Signed Download Link", placeholder: "Emailed to compliance contact (72h TTL)" },
};

export function RetentionView({
  settings,
  onUpdate,
  onTestExport,
  onSimulateDay90Failure,
}: RetentionViewProps) {
  const deleteBlocked = settings.day_90_status === "blocked_grace_period";
  const verified = settings.day_89_status === "verified";

  return (
    <div className="stack">
      {deleteBlocked && (
        <div className="banner banner-danger" role="alert">
          <div className="row">
            <ShieldAlert size={20} />
            <div>
              <strong>Day 90 Conditional Delete BLOCKED — Grace Period Active</strong>
              <div style={{ fontSize: 12.5, marginTop: 2 }}>
                {settings.last_export_error || "Export delivery verification failed."} Hard delete will{" "}
                <strong>never</strong> execute until export succeeds. Grace period ends{" "}
                {settings.grace_period_ends_at ? new Date(settings.grace_period_ends_at).toLocaleDateString() : "in 7 days"}.
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={onTestExport}>
            Retry Export Now
          </button>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">90-Day Retention Safety Lifecycle</h3>
            <p className="card-sub">
              Current cycle day: <strong>Day {settings.current_cycle_day} / {settings.retention_days}</strong> · Conditional delete requires verified Day 89 export delivery.
            </p>
          </div>
          <span className={`badge ${deleteBlocked ? "badge-danger" : verified ? "badge-success" : "badge-info"}`}>
            {deleteBlocked ? "Delete Blocked (Grace Period)" : verified ? "Safe to Purge" : "Monitoring"}
          </span>
        </div>

        <div className="timeline">
          <div className={`timeline-step ${settings.day_83_status === "sent" ? "success" : "warning"}`}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>Day 83 · Warning Status</strong>
              <span className={`badge ${settings.day_83_status === "sent" ? "badge-success" : "badge-warning"}`}>
                {settings.day_83_status}
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
              Pre-purge notification sent to {settings.notify_email} and configured webhook/Telegram channels.
            </div>
            <div className="kpi-hint">
              {settings.day_83_timestamp ? `Sent ${new Date(settings.day_83_timestamp).toLocaleString()}` : "Scheduled automatically"}
            </div>
          </div>

          <div className={`timeline-step ${settings.day_89_status === "verified" ? "success" : settings.day_89_status === "failed" ? "danger" : ""}`}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>Day 89 · Delivery Check</strong>
              <span className={`badge ${settings.day_89_status === "verified" ? "badge-success" : settings.day_89_status === "failed" ? "badge-danger" : "badge-neutral"}`}>
                {settings.day_89_status}
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
              Verifies archive checksum, destination HTTP/IAM write success, and download link accessibility.
            </div>
            <div className="kpi-hint">
              {settings.day_89_timestamp ? `Checked ${new Date(settings.day_89_timestamp).toLocaleString()}` : "Pending Day 89"}
            </div>
          </div>

          <div className={`timeline-step ${deleteBlocked ? "danger" : settings.day_90_status === "deleted" ? "success" : ""}`}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <strong style={{ fontSize: 13 }}>Day 90 · Conditional Delete</strong>
              <span className={`badge ${deleteBlocked ? "badge-danger" : settings.day_90_status === "deleted" ? "badge-success" : "badge-info"}`}>
                {deleteBlocked ? "grace period" : settings.day_90_status}
              </span>
            </div>
            <div style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
              Hard-deletes expired chat logs <strong>only</strong> if Day 89 export is verified. On failure, enters a 7-day grace period.
            </div>
            <div className="kpi-hint">
              {deleteBlocked && settings.grace_period_ends_at
                ? `Grace ends ${new Date(settings.grace_period_ends_at).toLocaleDateString()}`
                : settings.last_export_url
                ? "Verified archive ready"
                : "Awaiting Day 89 verification"}
            </div>
          </div>
        </div>
      </div>

      <div className="card stack" style={{ gap: 14 }}>
        <div className="card-header" style={{ marginBottom: 0 }}>
          <div>
            <h3 className="card-title">Auto-Export Settings (Opt-In)</h3>
            <p className="card-sub">Export chat history before Day 90 cleanup to Google Drive, S3, Webhook, or Signed Download Link.</p>
          </div>
          <label className="toggle">
            <input
              type="checkbox"
              checked={settings.auto_export_enabled}
              onChange={(e) => onUpdate({ auto_export_enabled: e.target.checked })}
            />
            <span className="toggle-track"><span className="toggle-thumb" /></span>
            <span style={{ fontWeight: 600, fontSize: 13 }}>
              {settings.auto_export_enabled ? "Auto-Export Enabled" : "Opted Out"}
            </span>
          </label>
        </div>

        <div className="grid-4">
          {(Object.keys(DEST_LABELS) as ExportDestination[]).map((dest) => (
            <button
              key={dest}
              type="button"
              className={`btn ${settings.destination === dest ? "btn-primary" : "btn-secondary"}`}
              disabled={!settings.auto_export_enabled}
              onClick={() => onUpdate({ destination: dest })}
            >
              {DEST_LABELS[dest].label}
            </button>
          ))}
        </div>

        <div className="grid-2" style={{ gap: 12 }}>
          <div className="field">
            <label>Destination Target ({DEST_LABELS[settings.destination].label})</label>
            <input
              className="input mono"
              disabled={!settings.auto_export_enabled}
              placeholder={DEST_LABELS[settings.destination].placeholder}
              value={settings.destination_target}
              onChange={(e) => onUpdate({ destination_target: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Warning &amp; Delivery Check Email (Day 83 / 89)</label>
            <input
              className="input"
              type="email"
              value={settings.notify_email}
              onChange={(e) => onUpdate({ notify_email: e.target.value })}
            />
          </div>
        </div>

        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="row" style={{ fontSize: 12.5, color: "var(--text-muted)" }}>
            {settings.day_89_status === "verified" ? (
              <><CheckCircle2 size={15} color="#059669" /> Export checksum verified &amp; safe for Day 90 cleanup.</>
            ) : (
              <><ShieldCheck size={15} strokeWidth={1.5} color="#0f766e" /> Fail-safe active: deletion is skipped if export fails.</>
            )}
          </div>
          <div className="row">
            <button type="button" className="btn btn-secondary" onClick={onSimulateDay90Failure}>
              Simulate Export Failure
            </button>
            <button type="button" className="btn btn-primary" disabled={!settings.auto_export_enabled} onClick={onTestExport}>
              <CloudUpload size={14} /> Run Test Export &amp; Verify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
