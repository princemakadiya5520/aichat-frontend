import { BRAND_CONFIG } from "../../config/brand";

export function PrivacyPolicyPage() {
  return (
    <div className="legal-wrap">
      <article className="legal-card">
        <h1>Privacy Policy</h1>
        <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>
          Last updated: {BRAND_CONFIG.lastUpdated} · Applies to {BRAND_CONFIG.name}
        </p>

        <div className="legal-highlight">
          <strong>Summary:</strong> Every customer workspace is strictly isolated per tenant. Chat history follows a{" "}
          <strong>{BRAND_CONFIG.retentionDays}-day retention policy</strong> with opt-in auto-export and fail-safe conditional deletion.
        </div>

        <h2>1. Information We Process</h2>
        <ul>
          <li><strong>Account &amp; Billing Metadata:</strong> Workspace name, contact email, plan code, and subscription status (card details are processed solely by our Merchant of Record, Dodo Payments).</li>
          <li><strong>Knowledge Base Content:</strong> Website URLs you choose to crawl, uploaded PDF/TXT/FAQ documents, and manual Approved Q&amp;A Overrides.</li>
          <li><strong>Chat Messages &amp; Leads:</strong> Visitor conversations submitted through your embedded widget, optional lead-capture details (name, email, message), and operational trace IDs.</li>
        </ul>

        <h2>2. Multi-Tenant Isolation &amp; Security</h2>
        <p>
          {BRAND_CONFIG.name} enforces strict multi-tenant separation across both the application and database layers:
        </p>
        <ul>
          <li>Every database table, vector embedding chunk, document, chat message, lead, and audit log is scoped by a mandatory <code>tenant_id</code>.</li>
          <li>PostgreSQL Row-Level Security (RLS) policies isolate workspace data during every transaction.</li>
          <li>Tenant API keys are stored only as keyed HMAC-SHA256 hashes (never plaintext) and embed requests are validated against each tenant&apos;s domain allowlist (<code>allowed_origins</code>).</li>
        </ul>

        <h2>3. {BRAND_CONFIG.retentionDays}-Day Data Retention &amp; Opt-In Auto-Export</h2>
        <p>
          By default, chat logs are retained for <strong>{BRAND_CONFIG.retentionDays} days</strong> to support analytics and troubleshooting. Tenants may opt in to automated exports before cleanup:
        </p>
        <ul>
          <li><strong>Opt-In Auto-Export:</strong> Choose Google Drive, Amazon S3, a signed webhook URL, or a signed download link.</li>
          <li><strong>Day 83 Warning:</strong> We send an advance notification email/webhook reminding your team before upcoming retention cleanup.</li>
          <li><strong>Day 89 Delivery Check:</strong> We verify export delivery and integrity before any deletion is allowed.</li>
          <li><strong>Day 90 Conditional Delete:</strong> Expired chat messages are permanently deleted <strong>only if</strong> the Day 89 export check succeeds. If an export fails, deletion is blocked and a 7-day grace period is applied so no customer data is lost.</li>
        </ul>

        <h2>4. AI Subprocessors</h2>
        <p>
          To generate grounded replies, relevant knowledge chunks and visitor queries are sent over encrypted HTTPS to configured AI providers (such as Google Gemini and Groq fallback) strictly for inference. We do not sell customer data.
        </p>

        <h2>5. Your Rights &amp; Contact</h2>
        <p>
          You may request access, export, correction, or deletion of your workspace data anytime by emailing{" "}
          <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#4f46e5", fontWeight: 500 }}>
            {BRAND_CONFIG.supportEmail}
          </a>.
        </p>
      </article>
    </div>
  );
}

export function TermsOfServicePage() {
  return (
    <div className="legal-wrap">
      <article className="legal-card">
        <h1>Terms of Service</h1>
        <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>
          Last updated: {BRAND_CONFIG.lastUpdated} · {BRAND_CONFIG.name}
        </p>

        <h2>1. Service Overview</h2>
        <p>
          {BRAND_CONFIG.name} provides a multi-tenant AI website support chatbot SaaS platform, including website/document training, an embeddable chat widget, lead capture forms, and an administrative dashboard.
        </p>

        <h2>2. Usage Limits &amp; Quota Enforcement</h2>
        <ul>
          <li>
            Each subscription plan includes a monthly AI token quota, 90-day chat retention + opt-in auto-export, and Automatic Lead Capture fallback:
            <ul>
              <li><strong>Starter Monthly:</strong> $49/month — 250,000 tokens/month</li>
              <li><strong>Quarterly Plan:</strong> $129 / 3 months — 350,000 tokens/month</li>
              <li><strong>Yearly Plan:</strong> $449 / year — 750,000 tokens/month</li>
            </ul>
          </li>
          <li>We send one proactive alert when usage reaches 90%. At 100% usage, AI generation pauses automatically and the widget switches to Automatic Lead Capture fallback until the next billing cycle or plan upgrade.</li>
          <li>Rate limiting and per-tenant circuit breakers apply to protect platform stability for all customers.</li>
        </ul>

        <h2>3. Acceptable Use</h2>
        <p>You agree not to use {BRAND_CONFIG.name} to:</p>
        <ul>
          <li>Crawl websites you do not own or lack permission to index.</li>
          <li>Send spam, malware, illegal content, or automated prompt-injection attacks against the service.</li>
          <li>Attempt to bypass tenant isolation, API key authentication, domain allowlists, or rate limits.</li>
          <li>Impersonate other businesses or collect sensitive payment/health credentials inside unencrypted chat messages.</li>
        </ul>

        <h2>4. Service Availability &amp; AI Disclaimer</h2>
        <p>
          We use sequential multi-provider AI fallback (cache, primary, backup providers, and Safe Mode lead capture) to maximize uptime, though we do not guarantee 100% uninterrupted availability of third-party AI APIs. AI replies are grounded in your supplied documentation, but you remain responsible for reviewing Approved Q&amp;A Overrides and customer-facing policies.
        </p>

        <h2>5. Billing &amp; Cancellation</h2>
        <p>
          Subscriptions are billed via Dodo Payments according to the selected billing interval ($49/month, $129/3 months, or $449/year) and renew automatically unless canceled prior to the renewal date. See our Refund Policy for refund eligibility.
        </p>

        <h2>6. Contact</h2>
        <p>
          Questions regarding these Terms may be sent to{" "}
          <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#4f46e5", fontWeight: 500 }}>
            {BRAND_CONFIG.supportEmail}
          </a>.
        </p>
      </article>
    </div>
  );
}

export function RefundPolicyPage() {
  return (
    <div className="legal-wrap">
      <article className="legal-card">
        <h1>Refund Policy</h1>
        <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>
          Last updated: {BRAND_CONFIG.lastUpdated} · {BRAND_CONFIG.name}
        </p>

        <div className="legal-highlight">
          <strong>{BRAND_CONFIG.refundWindowDays}-Day Refund Window:</strong> Unused plans purchased directly through {BRAND_CONFIG.name} are eligible for a full refund within <strong>{BRAND_CONFIG.refundWindowDays} days</strong> of purchase.
        </div>

        <h2>1. Eligibility</h2>
        <ul>
          <li><strong>Unused Plans ({BRAND_CONFIG.refundWindowDays}-Day Window):</strong> If you have consumed less than 10% of your monthly AI token quota (or experienced a technical issue preventing setup), contact us within <strong>{BRAND_CONFIG.refundWindowDays} days</strong> of your initial payment for a full refund.</li>
          <li><strong>Duplicate or Billing Errors:</strong> Any duplicate charge or confirmed billing error will be refunded promptly regardless of timing.</li>
          <li><strong>Used Plans &amp; Renewals:</strong> Plans with substantial AI token usage outside the {BRAND_CONFIG.refundWindowDays}-day window are generally non-refundable for the current billing period, though canceling stops all future renewals immediately.</li>
        </ul>

        <h2>2. Easy Subscription Cancellation</h2>
        <p>
          You can cancel your subscription anytime before your next billing date with zero cancellation fees — either through your Dodo Payments receipt/customer portal link or by emailing{" "}
          <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#4f46e5", fontWeight: 500 }}>
            {BRAND_CONFIG.supportEmail}
          </a>. After cancellation, your plan remains active until the end of the paid period, and no further charges will occur.
        </p>

        <h2>3. How to Request a Refund</h2>
        <ol style={{ color: "#334155", fontSize: 14.5, lineHeight: 1.75, paddingLeft: 20 }}>
          <li>
            Email{" "}
            <a href={`mailto:${BRAND_CONFIG.supportEmail}`} style={{ color: "#4f46e5", fontWeight: 500 }}>
              {BRAND_CONFIG.supportEmail}
            </a>{" "}
            with the subject line <code>Refund Request</code>.
          </li>
          <li>Include the email address used at checkout and your Dodo Payments order number.</li>
          <li>We respond within 2 business days. Approved refunds are returned to your original payment method in 5–10 business days.</li>
        </ol>
      </article>
    </div>
  );
}
