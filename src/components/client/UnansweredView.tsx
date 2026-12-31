import { useState } from "react";
import { CheckCircle2, EyeOff } from "lucide-react";
import type { UnansweredQuestion } from "../../types";

interface UnansweredViewProps {
  questions: UnansweredQuestion[];
  onResolve: (id: string, answer: string) => void;
  onIgnore: (id: string) => void;
}

export function UnansweredView({ questions, onResolve, onIgnore }: UnansweredViewProps) {
  const [filter, setFilter] = useState<"all" | "open" | "resolved" | "ignored">("open");
  const [resolving, setResolving] = useState<UnansweredQuestion | null>(null);
  const [answerDraft, setAnswerDraft] = useState("");

  const visible = questions
    .filter((q) => (filter === "all" ? true : q.status === filter))
    .sort((a, b) => b.occurrence_count - a.occurrence_count);

  function submitResolve(e: React.FormEvent) {
    e.preventDefault();
    if (!resolving || !answerDraft.trim()) return;
    onResolve(resolving.id, answerDraft.trim());
    setResolving(null);
    setAnswerDraft("");
  }

  return (
    <div className="stack">
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Top Unanswered Questions</h3>
            <p className="card-sub">Sorted by frequency so you can turn knowledge gaps into Approved Q&amp;A Overrides in 1 click.</p>
          </div>
          <div className="row" style={{ gap: 6 }}>
            {(["open", "resolved", "ignored", "all"] as const).map((s) => (
              <button
                key={s}
                type="button"
                className={`btn btn-sm ${filter === s ? "btn-primary" : "btn-secondary"}`}
                onClick={() => setFilter(s)}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Question</th>
                <th>Count</th>
                <th>Best Score</th>
                <th>Reason</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((q) => (
                <tr key={q.id}>
                  <td style={{ fontWeight: 500 }}>{q.question}</td>
                  <td><span className="badge badge-warning">{q.occurrence_count}x</span></td>
                  <td className="mono">{q.best_score !== null ? q.best_score.toFixed(2) : "—"}</td>
                  <td><span className="badge badge-neutral">{q.reason}</span></td>
                  <td>
                    <span className={`badge ${q.status === "resolved" ? "badge-success" : q.status === "ignored" ? "badge-neutral" : "badge-info"}`}>
                      {q.status}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {q.status === "open" && (
                      <div className="row" style={{ justifyContent: "flex-end", gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={() => {
                            setResolving(q);
                            setAnswerDraft("");
                          }}
                        >
                          <CheckCircle2 size={13} /> Resolve → Q&amp;A
                        </button>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onIgnore(q.id)}>
                          <EyeOff size={13} /> Ignore
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {!visible.length && (
                <tr><td colSpan={6} style={{ textAlign: "center", color: "var(--text-subtle)" }}>No questions in this filter.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {resolving && (
        <div className="modal-backdrop">
          <button
            type="button"
            className="modal-backdrop-btn"
            aria-label="Close promote dialog"
            onClick={() => setResolving(null)}
          />
          <form className="modal stack" role="dialog" aria-modal="true" aria-label="Promote to Approved Q&A Override" style={{ gap: 12 }} onSubmit={submitResolve}>
            <h3 className="card-title">Promote to Approved Q&amp;A Override</h3>
            <div style={{ background: "var(--surface-muted)", padding: 10, borderRadius: 8, fontSize: 13 }}>
              <strong>Q:</strong> {resolving.question}
            </div>
            <div className="field">
              <label>Approved Answer</label>
              <textarea
                className="textarea"
                rows={4}
                placeholder="Write the verified answer the bot should return..."
                value={answerDraft}
                onChange={(e) => setAnswerDraft(e.target.value)}
                required
              />
            </div>
            <div className="row" style={{ justifyContent: "flex-end" }}>
              <button type="button" className="btn btn-secondary" onClick={() => setResolving(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Publish &amp; Resolve</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
