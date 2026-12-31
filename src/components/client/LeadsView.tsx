import { useState } from "react";
import { Download } from "lucide-react";
import { exportLeadsToCsv } from "../../lib/csv";
import type { LeadRecord } from "../../types";

interface LeadsViewProps {
  leads: LeadRecord[];
  onExported: (count: number) => void;
}

const REASON_BADGE: Record<LeadRecord["source_reason"], string> = {
  widget: "badge-info",
  quota_exhausted: "badge-danger",
  plan_expired: "badge-danger",
  safe_mode: "badge-warning",
  unanswered: "badge-primary",
};

export function LeadsView({ leads, onExported }: LeadsViewProps) {
  const [search, setSearch] = useState("");
  const [reasonFilter, setReasonFilter] = useState("all");

  const filtered = leads.filter((l) => {
    const matchesReason = reasonFilter === "all" || l.source_reason === reasonFilter;
    const matchesSearch = `${l.name ?? ""} ${l.email} ${l.company ?? ""} ${l.message ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesReason && matchesSearch;
  });

  function handleExport() {
    exportLeadsToCsv(filtered, `aichat-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    onExported(filtered.length);
  }

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h3 className="card-title">Captured Leads ({filtered.length})</h3>
          <p className="card-sub">Collected from widget forms, 100% quota fallback, safe mode, and unanswered questions.</p>
        </div>
        <div className="row">
          <input className="input" style={{ width: 200 }} placeholder="Search name, email..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="select" style={{ width: 170 }} value={reasonFilter} onChange={(e) => setReasonFilter(e.target.value)}>
            <option value="all">All sources</option>
            <option value="widget">widget</option>
            <option value="unanswered">unanswered</option>
            <option value="quota_exhausted">quota_exhausted</option>
            <option value="safe_mode">safe_mode</option>
            <option value="plan_expired">plan_expired</option>
          </select>
          <button type="button" className="btn btn-primary" onClick={handleExport} disabled={!filtered.length}>
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Contact</th>
              <th>Company</th>
              <th>Source</th>
              <th>Message</th>
              <th>Captured</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((lead) => (
              <tr key={lead.id}>
                <td>
                  <div style={{ fontWeight: 600 }}>{lead.name || "—"}</div>
                  <div className="mono" style={{ fontSize: 12, color: "var(--primary)" }}>{lead.email}</div>
                </td>
                <td>{lead.company || "—"}</td>
                <td><span className={`badge ${REASON_BADGE[lead.source_reason]}`}>{lead.source_reason}</span></td>
                <td style={{ maxWidth: 340, fontSize: 12.5, color: "var(--text-muted)" }}>{lead.message || "—"}</td>
                <td>{new Date(lead.created_at).toLocaleString()}</td>
              </tr>
            ))}
            {!filtered.length && (
              <tr><td colSpan={5} style={{ textAlign: "center", color: "var(--text-subtle)" }}>No matching leads.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
