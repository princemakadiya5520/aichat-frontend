import { useRef, useState } from "react";
import { RefreshCw, Trash2, Upload } from "lucide-react";
import type { CrawlSource, IngestionJob } from "../../types";

interface TrainingViewProps {
  sources: CrawlSource[];
  jobs: IngestionJob[];
  onStartCrawl: (payload: {
    root_url: string;
    max_pages: number;
    max_text_mb: number;
    auto_refresh_enabled: boolean;
    refresh_interval_hours: number | null;
  }) => void;
  onRecrawl: (sourceId: string) => void;
  onToggleRefresh: (sourceId: string) => void;
  onDeleteSource: (sourceId: string) => void;
  onUploadFile: (kind: "pdf" | "txt" | "faq", file: File) => void;
}

const STATUS_BADGE: Record<string, string> = {
  completed: "badge-success",
  running: "badge-info",
  queued: "badge-warning",
  failed: "badge-danger",
  idle: "badge-neutral",
};

export function TrainingView({
  sources,
  jobs,
  onStartCrawl,
  onRecrawl,
  onToggleRefresh,
  onDeleteSource,
  onUploadFile,
}: TrainingViewProps) {
  const [url, setUrl] = useState("https://");
  const [maxPages, setMaxPages] = useState(50);
  const [maxTextMb, setMaxTextMb] = useState(10);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [intervalHours, setIntervalHours] = useState(24);
  const [uploadKind, setUploadKind] = useState<"pdf" | "txt" | "faq">("pdf");
  const fileRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim() || url.trim() === "https://") return;
    onStartCrawl({
      root_url: url.trim(),
      max_pages: maxPages,
      max_text_mb: maxTextMb,
      auto_refresh_enabled: autoRefresh,
      refresh_interval_hours: autoRefresh ? intervalHours : null,
    });
    setUrl("https://");
  }

  return (
    <div className="stack">
      <div className="grid-2">
        <form className="card stack" style={{ gap: 12 }} onSubmit={handleSubmit}>
          <div>
            <h3 className="card-title">Crawl Website URL</h3>
            <p className="card-sub">Runs asynchronously in background worker — never blocks live chat.</p>
          </div>
          <div className="field">
            <label>Root Website URL</label>
            <input
              className="input mono"
              placeholder="https://docs.example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            <div className="field">
              <label>Max Pages</label>
              <input className="input" type="number" min={1} max={500} value={maxPages} onChange={(e) => setMaxPages(Number(e.target.value) || 50)} />
            </div>
            <div className="field">
              <label>Max Text (MB)</label>
              <input className="input" type="number" min={1} max={100} value={maxTextMb} onChange={(e) => setMaxTextMb(Number(e.target.value) || 10)} />
            </div>
          </div>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <label className="toggle">
              <input type="checkbox" checked={autoRefresh} onChange={(e) => setAutoRefresh(e.target.checked)} />
              <span className="toggle-track"><span className="toggle-thumb" /></span>
              <span style={{ fontSize: 13 }}>Scheduled auto-refresh</span>
            </label>
            {autoRefresh && (
              <div className="row" style={{ gap: 6 }}>
                <span style={{ fontSize: 12, color: "var(--text-subtle)" }}>Every</span>
                <select className="select" style={{ width: 100 }} value={intervalHours} onChange={(e) => setIntervalHours(Number(e.target.value))}>
                  <option value={6}>6 hrs</option>
                  <option value={24}>24 hrs</option>
                  <option value={168}>7 days</option>
                </select>
              </div>
            )}
          </div>
          <button type="submit" className="btn btn-primary">Queue Async Website Crawl</button>
        </form>

        <div className="card stack" style={{ gap: 12 }}>
          <div>
            <h3 className="card-title">Upload PDF / TXT / FAQ</h3>
            <p className="card-sub">Chunked (~500 tokens), SHA-256 deduplicated, embedded into pgvector.</p>
          </div>
          <div className="row">
            {(["pdf", "txt", "faq"] as const).map((k) => (
              <button
                key={k}
                type="button"
                className={`btn btn-sm ${uploadKind === k ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setUploadKind(k)}
              >
                {k.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="dropzone" onClick={() => fileRef.current?.click()}>
            <Upload size={22} strokeWidth={1.5} color="#0f766e" style={{ marginBottom: 6 }} />
            <div style={{ fontWeight: 600 }}>Click to upload {uploadKind.toUpperCase()} file</div>
            <div className="kpi-hint">
              {uploadKind === "faq" ? "Supports JSON, CSV (question,answer), or Q:/A: text" : "Up to 15 MB · background indexed"}
            </div>
            <input
              ref={fileRef}
              type="file"
              hidden
              accept={uploadKind === "pdf" ? ".pdf" : uploadKind === "txt" ? ".txt,.md" : ".json,.csv,.txt"}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUploadFile(uploadKind, file);
                e.target.value = "";
              }}
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Configured Website Sources</h3>
            <p className="card-sub">1-click re-crawl skips unchanged chunks and prunes stale pages automatically.</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Root URL</th>
                <th>Status</th>
                <th>Limits</th>
                <th>Auto-Refresh</th>
                <th>Last Crawled</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((src) => (
                <tr key={src.id}>
                  <td className="mono">{src.root_url}</td>
                  <td><span className={`badge ${STATUS_BADGE[src.status] || "badge-neutral"}`}>{src.status}</span></td>
                  <td>{src.max_pages} pages · {src.max_text_mb} MB</td>
                  <td>
                    <label className="toggle">
                      <input type="checkbox" checked={src.auto_refresh_enabled} onChange={() => onToggleRefresh(src.id)} />
                      <span className="toggle-track"><span className="toggle-thumb" /></span>
                      <span style={{ fontSize: 12, color: "var(--text-subtle)" }}>
                        {src.auto_refresh_enabled ? `${src.refresh_interval_hours || 24}h` : "Off"}
                      </span>
                    </label>
                  </td>
                  <td>{src.last_crawled_at ? new Date(src.last_crawled_at).toLocaleString() : "Never"}</td>
                  <td style={{ textAlign: "right" }}>
                    <div className="row" style={{ justifyContent: "flex-end", gap: 6 }}>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => onRecrawl(src.id)}>
                        <RefreshCw size={13} /> Re-crawl
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => onDeleteSource(src.id)} aria-label="Delete source">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!sources.length && (
                <tr><td colSpan={6} style={{ textAlign: "center", color: "var(--text-subtle)" }}>No crawl sources configured yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Background Ingestion Jobs</h3>
            <p className="card-sub">Incremental chunk deduplication (created vs. skipped vs. stale deleted).</p>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Job Type</th>
                <th>Target</th>
                <th>Status</th>
                <th>Pages</th>
                <th>Chunks (+ / skip / del)</th>
                <th>Size</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td><span className="badge badge-neutral">{job.job_type}</span></td>
                  <td className="mono">{job.target_url || "—"}</td>
                  <td><span className={`badge ${STATUS_BADGE[job.status] || "badge-neutral"}`}>{job.status}</span></td>
                  <td>{job.pages_crawled} <span style={{ color: "var(--text-subtle)" }}>({job.pages_skipped} skip)</span></td>
                  <td className="mono">
                    <span style={{ color: "#059669" }}>+{job.chunks_created}</span> / {job.chunks_skipped} /{" "}
                    <span style={{ color: "#dc2626" }}>-{job.chunks_deleted}</span>
                  </td>
                  <td>{(job.bytes_processed / 1024).toFixed(1)} KB</td>
                  <td>{new Date(job.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
