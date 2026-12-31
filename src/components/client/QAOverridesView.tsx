import { useState } from "react";
import { Edit2, Plus, Trash2 } from "lucide-react";
import type { QAOverride } from "../../types";

interface QAOverridesViewProps {
  overrides: QAOverride[];
  onCreate: (payload: { question: string; answer: string; source_url: string | null; priority: number; is_active: boolean }) => void;
  onUpdate: (id: string, payload: Partial<QAOverride>) => void;
  onDelete: (id: string) => void;
}

export function QAOverridesView({ overrides, onCreate, onUpdate, onDelete }: QAOverridesViewProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [priority, setPriority] = useState(20);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;
    if (editingId) {
      onUpdate(editingId, {
        question: question.trim(),
        answer: answer.trim(),
        source_url: sourceUrl.trim() || null,
        priority,
      });
    } else {
      onCreate({
        question: question.trim(),
        answer: answer.trim(),
        source_url: sourceUrl.trim() || null,
        priority,
        is_active: true,
      });
    }
    setQuestion("");
    setAnswer("");
    setSourceUrl("");
    setPriority(20);
    setEditingId(null);
  }

  function startEdit(ov: QAOverride) {
    setEditingId(ov.id);
    setQuestion(ov.question);
    setAnswer(ov.answer);
    setSourceUrl(ov.source_url || "");
    setPriority(ov.priority);
  }

  const filtered = overrides.filter((o) =>
    `${o.question} ${o.answer}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="stack">
      <form className="card stack" style={{ gap: 12 }} onSubmit={handleSave}>
        <div className="card-header" style={{ marginBottom: 0 }}>
          <div>
            <h3 className="card-title">{editingId ? "Edit Approved Q&A Override" : "Add Approved Q&A Override"}</h3>
            <p className="card-sub">Boosted above crawled website pages during retrieval.</p>
          </div>
          {editingId && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setEditingId(null);
                setQuestion("");
                setAnswer("");
                setSourceUrl("");
              }}
            >
              Cancel Edit
            </button>
          )}
        </div>
        <div className="field">
          <label>Customer Question</label>
          <input className="input" placeholder="e.g. Do you offer volume discounts?" value={question} onChange={(e) => setQuestion(e.target.value)} required />
        </div>
        <div className="field">
          <label>Approved Answer</label>
          <textarea className="textarea" placeholder="Exact verified response the bot must use..." value={answer} onChange={(e) => setAnswer(e.target.value)} required />
        </div>
        <div className="grid-2" style={{ gap: 10 }}>
          <div className="field">
            <label>Citation URL (optional)</label>
            <input className="input mono" placeholder="https://example.com/pricing" value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} />
          </div>
          <div className="field">
            <label>Priority (1–100): {priority}</label>
            <input type="range" min={1} max={100} value={priority} onChange={(e) => setPriority(Number(e.target.value))} />
          </div>
        </div>
        <div>
          <button type="submit" className="btn btn-primary">
            <Plus size={15} /> {editingId ? "Save Changes" : "Publish Approved Q&A"}
          </button>
        </div>
      </form>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Published Overrides ({filtered.length})</h3>
          <input className="input" style={{ width: 240 }} placeholder="Search Q&A..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Question / Answer</th>
                <th>Priority</th>
                <th>Active</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ov) => (
                <tr key={ov.id}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{ov.question}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: 12.5, marginTop: 3 }}>{ov.answer}</div>
                    {ov.source_url && <div className="mono" style={{ fontSize: 11, color: "var(--primary)", marginTop: 3 }}>{ov.source_url}</div>}
                  </td>
                  <td><span className="badge badge-primary">P{ov.priority}</span></td>
                  <td>
                    <label className="toggle">
                      <input type="checkbox" checked={ov.is_active} onChange={() => onUpdate(ov.id, { is_active: !ov.is_active })} />
                      <span className="toggle-track"><span className="toggle-thumb" /></span>
                    </label>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div className="row" style={{ justifyContent: "flex-end", gap: 6 }}>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => startEdit(ov)}>
                        <Edit2 size={13} /> Edit
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(ov.id)}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
