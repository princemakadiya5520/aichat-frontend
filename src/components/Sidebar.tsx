import {
  Activity,
  Archive,
  BookOpen,
  Globe,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldAlert,
  Users,
} from "lucide-react";
import type { ClientTab, ConnectionConfig, ViewMode } from "../types";

interface SidebarProps {
  mode: ViewMode;
  activeTab: ClientTab;
  onTabChange: (tab: ClientTab) => void;
  openUnansweredCount: number;
  connection: ConnectionConfig;
  onOpenSettings: () => void;
  onLockAdmin?: () => void;
}

const CLIENT_ITEMS: { id: ClientTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview & Widget", icon: LayoutDashboard },
  { id: "training", label: "Website Training", icon: Globe },
  { id: "qa", label: "Approved Q&A", icon: BookOpen },
  { id: "unanswered", label: "Unanswered", icon: HelpCircle },
  { id: "leads", label: "Leads & Export", icon: Users },
  { id: "retention", label: "90-Day Retention", icon: Archive },
];

export function Sidebar({
  mode,
  activeTab,
  onTabChange,
  openUnansweredCount,
  connection,
  onOpenSettings,
  onLockAdmin,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <div>
          <div className="brand-name">aichat</div>
          <div className="brand-tag">{mode === "admin" ? "Owner Admin" : "Workspace"}</div>
        </div>
      </div>

      {mode === "client" ? (
        <nav className="nav-section" aria-label="Client dashboard">
          <div className="nav-label">Workspace</div>
          {CLIENT_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-item ${activeTab === id ? "active" : ""}`}
              onClick={() => onTabChange(id)}
            >
              <span className="nav-item-left">
                <Icon size={16} />
                <span>{label}</span>
              </span>
              {id === "unanswered" && openUnansweredCount > 0 && (
                <span className="nav-pill">{openUnansweredCount}</span>
              )}
            </button>
          ))}
        </nav>
      ) : (
        <nav className="nav-section" aria-label="Owner admin">
          <div className="nav-label">Platform Operations</div>
          <button type="button" className="nav-item active">
            <span className="nav-item-left">
              <ShieldAlert size={16} />
              <span>Tenants &amp; Security</span>
            </span>
          </button>
          <div className="nav-item" style={{ cursor: "default", opacity: 0.72 }}>
            <span className="nav-item-left">
              <Activity size={16} />
              <span>LLM Fallback Chain</span>
            </span>
          </div>
        </nav>
      )}

      <div className="sidebar-footer">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "4px 8px",
            fontSize: 12,
          }}
        >
          <span style={{ color: "#94a3b8" }}>Data Source</span>
          <span className={`badge ${connection.mode === "live" ? "badge-success" : "badge-info"}`}>
            {connection.mode === "live" ? "Live API" : "Demo Mode"}
          </span>
        </div>
        {mode === "admin" && onLockAdmin ? (
          <button type="button" className="nav-item" onClick={onLockAdmin}>
            <span className="nav-item-left">
              <LogOut size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Lock &amp; Sign Out</span>
            </span>
          </button>
        ) : (
          <button type="button" className="nav-item" onClick={onOpenSettings}>
            <span className="nav-item-left">
              <Settings size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>API Connection</span>
            </span>
          </button>
        )}
      </div>
    </aside>
  );
}
