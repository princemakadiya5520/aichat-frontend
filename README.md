# SupportBot SaaS — React Dashboard & Embeddable Widget

React (Vite + TypeScript) admin/client dashboard paired with a zero-dependency, Shadow DOM-isolated `<script>` chat widget (< 25 KB).

## Included
1. **Embeddable `<script>` Widget (`widget/chatbot-widget.js` → `public/widget.js`)**:
   - Shadow DOM style isolation (`:host { all: initial }`) so host CSS never leaks in.
   - Brand name, color, logo, greeting, and corner position via `data-*` attributes.
   - Progressive SSE + JSON streaming replies with clickable source citations (`★` badge for Approved Q&A Overrides).
   - Automatic Lead Capture form on `require_lead_capture` (100% quota exhausted, plan expired, `safe_mode`, or `unanswered`).
   - Full `try/catch` + `AbortController` timeout + CORS/401/403/429 handling so it never breaks the host website.
   - Test page: `public/widget-demo.html` (intentionally aggressive host CSS proving isolation).
2. **Client Dashboard**:
   - Live token meter with **90% warning banner** & **100% exhausted banner** + Upgrade / Top-Up CTA.
   - Website URL training (async crawl, `max_pages`/`max_text_mb`, 1-click re-crawl, scheduled refresh toggle), ingestion job monitor, and PDF/TXT/FAQ uploads.
   - Approved Q&A Overrides CRUD editor.
   - Top unanswered questions sorted by occurrence count with 1-click promote to Approved Q&A.
   - Leads table with search, source filter, and RFC-4180 CSV export.
   - **90-Day Retention Settings**: opt-in auto-export (Google Drive, S3, Webhook, Signed Download Link), **Day 83** warning status, **Day 89** delivery verification check, and **Day 90** conditional delete (blocks hard delete & applies 7-day grace period if export failed).
3. **Owner / Admin View**:
   - Sequential LLM fallback chain status (`Gemini → Groq → OpenAI/OpenRouter`) & circuit-breaker reset.
   - Tenant quarantine / release, per-tenant circuit-breaker reset, and retention check triggers.
   - Filterable audit log viewer with expandable JSON payload and `trace_id`.

## Commands
```bash
npm install
npm run build:widget   # Minifies widget/chatbot-widget.js -> public/widget.js and checks < 25KB
npm run build          # Builds widget + TypeScript type-check + Vite production bundle
npm run dev            # Dev server at http://localhost:5173 (proxies /v1, /admin, /health to :8000)
```

> Defaults to interactive **Demo Mode** so every view works immediately; click **API Connection** in the sidebar to connect to the live FastAPI backend (`chatbot-saas-backend`).
