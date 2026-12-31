import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Globe,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { BRAND_CONFIG, PRICING_PLANS } from "../../config/brand";

interface DemoVideoWalkthroughProps {
  onNavigate: (path: string) => void;
  compact?: boolean;
}

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SCENE_DURATION_MS = 5800;

interface SceneMeta {
  id: string;
  num: string;
  label: string;
  caption: string;
}

const SCENES: SceneMeta[] = [
  {
    id: "plans",
    num: "01",
    label: "Pick Your Plan",
    caption: "Choose the quota that matches your traffic — every plan includes 90-day retention, auto-export, and automatic lead capture.",
  },
  {
    id: "train",
    num: "02",
    label: "Train in 60s",
    caption: "Paste your website URL or upload PDF, TXT, and FAQ files. Background workers index chunks into pgvector automatically.",
  },
  {
    id: "chat",
    num: "03",
    label: "Live AI Chat",
    caption: "Visitors get accurate, cited answers 24/7 with clickable source badges — zero hallucinated pricing or policies.",
  },
  {
    id: "leads",
    num: "04",
    label: "Capture Leads",
    caption: "When a question isn't in your docs or quota reaches 100%, aichat automatically displays a clean lead capture form.",
  },
  {
    id: "embed",
    num: "05",
    label: "Embed & Go Live",
    caption: "Copy one 13 KB Shadow DOM script tag onto any site. Your brand colors stay sharp with zero CSS conflicts.",
  },
];

export function DemoVideoWalkthrough({ onNavigate, compact = false }: DemoVideoWalkthroughProps) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const tickMs = 100;
    const step = (tickMs / SCENE_DURATION_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setSceneIdx((cur) => (cur + 1) % SCENES.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [playing, sceneIdx]);

  function selectScene(index: number) {
    setSceneIdx(index);
    setProgress(0);
  }

  function handleReplay() {
    setSceneIdx(0);
    setProgress(0);
    setPlaying(true);
  }

  const current = SCENES[sceneIdx];

  return (
    <div id="product-demo" className={`vid-shell ${compact ? "vid-compact" : ""}`}>
      {/* Window chrome */}
      <div className="vid-chrome">
        <div className="vid-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="vid-chrome-title mono">
          {BRAND_CONFIG.name} — product walkthrough · scene {current.num}/0{SCENES.length}
        </div>
        <div className="vid-controls">
          <button
            type="button"
            className="vid-ctrl-btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
          >
            {playing ? <Pause size={13} strokeWidth={2} /> : <Play size={13} strokeWidth={2} />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button
            type="button"
            className="vid-ctrl-btn"
            onClick={handleReplay}
            aria-label="Replay walkthrough"
          >
            <RotateCcw size={13} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Main animated stage */}
      <div className="vid-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="vid-scene"
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.985 }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
          >
            {current.id === "plans" && (
              <div className="vid-plans-scene">
                <div className="vid-scene-kicker">Step 1 · Choose your plan</div>
                <h3 className="vid-scene-title">Predictable plans built for 24/7 website support</h3>
                <div className="vid-plan-row">
                  {PRICING_PLANS.map((plan) => (
                    <div key={plan.id} className={`vid-plan-card ${plan.highlighted ? "active" : ""}`}>
                      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontWeight: 600, fontSize: 13.5, color: "#0f172a" }}>{plan.name}</span>
                        {plan.badge && <span className="badge badge-primary" style={{ fontSize: 10 }}>{plan.badge}</span>}
                      </div>
                      <div className="vid-plan-price">
                        {plan.price}
                        <span>{plan.period}</span>
                      </div>
                      <div className="mono" style={{ fontSize: 11, color: "#4f46e5" }}>{plan.tokensLabel}</div>
                      <div className="vid-plan-perks">
                        <span><Check size={12} strokeWidth={2.2} color="#4f46e5" /> 90-day retention</span>
                        <span><Check size={12} strokeWidth={2.2} color="#4f46e5" /> Lead capture fallback</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="vid-benefit-strip">
                  <span><ShieldCheck size={14} color="#4f46e5" /> 7-day refund (under 10% quota)</span>
                  <span><CheckCircle2 size={14} color="#15803d" /> Cancel anytime via Dodo Payments</span>
                </div>
              </div>
            )}

            {current.id === "train" && (
              <div className="vid-split-scene">
                <div>
                  <div className="vid-scene-kicker">Step 2 · Train automatically</div>
                  <h3 className="vid-scene-title">Paste your URL or drop docs — ready in under a minute</h3>
                  <p className="vid-scene-text">
                    {BRAND_CONFIG.name} crawls up to 50 pages, strips navbars and noise, deduplicates unchanged chunks with SHA-256, and indexes everything securely inside your isolated workspace.
                  </p>
                  <div className="bento-pill-row" style={{ marginTop: 14 }}>
                    <span className="bento-pill indigo">URL Crawl</span>
                    <span className="bento-pill">PDF</span>
                    <span className="bento-pill">TXT / MD</span>
                    <span className="bento-pill">FAQ JSON / CSV</span>
                  </div>
                </div>
                <div className="vid-mock-card">
                  <div className="vid-mock-hdr">
                    <Globe size={15} color="#4f46e5" />
                    <span>Knowledge Ingestion Queue</span>
                  </div>
                  <div className="vid-queue-list">
                    <div className="vid-queue-row done">
                      <span>https://yourstore.com/pricing</span>
                      <span className="mono">indexed · 12 chunks</span>
                    </div>
                    <div className="vid-queue-row done">
                      <span>https://yourstore.com/refund</span>
                      <span className="mono">indexed · 6 chunks</span>
                    </div>
                    <div className="vid-queue-row active">
                      <span>faq-upload-2026.json</span>
                      <span className="mono">embedding...</span>
                    </div>
                  </div>
                  <div className="vid-progress-wrap">
                    <div className="vid-progress-label">
                      <span>SHA-256 deduplication active</span>
                      <span className="mono">84%</span>
                    </div>
                    <div className="meter-track">
                      <motion.div
                        className="meter-fill"
                        initial={{ width: "18%" }}
                        animate={{ width: "84%" }}
                        transition={{ duration: 1.6, ease: LUXURY_EASE }}
                        style={{ background: "linear-gradient(90deg, #0f172a, #4f46e5)" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {current.id === "chat" && (
              <div className="vid-split-scene">
                <div>
                  <div className="vid-scene-kicker">Step 3 · Grounded AI replies</div>
                  <h3 className="vid-scene-title">Instant customer answers with clickable citations</h3>
                  <p className="vid-scene-text">
                    Watch how {BRAND_CONFIG.name} answers visitor questions 24/7 in seconds — backed strictly by your docs and Approved Q&amp;A Overrides, with multi-LLM failover (Gemini → Groq → Backup).
                  </p>
                  <div className="vid-benefit-col">
                    <span><CheckCircle2 size={14} color="#15803d" /> Cuts repetitive support tickets</span>
                    <span><CheckCircle2 size={14} color="#15803d" /> Shows exact source link on every reply</span>
                  </div>
                </div>
                <div className="vid-mock-card vid-chat-mock">
                  <div className="vid-chat-hdr">
                    <MessageSquare size={14} />
                    <span>{BRAND_CONFIG.name} · Live Support</span>
                  </div>
                  <div className="vid-chat-body">
                    <motion.div
                      className="vid-bubble usr"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.15 }}
                    >
                      What is your refund policy and monthly quota?
                    </motion.div>
                    <motion.div
                      className="vid-bubble bot"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.85 }}
                    >
                      Starter Monthly is $49/month (250,000 tokens). Unused plans under 10% quota qualify for a full refund within 7 days.
                      <div className="cite-tag" style={{ marginTop: 8 }}>
                        <span className="cite-dot" />
                        <span>source: /pricing · /refund</span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            )}

            {current.id === "leads" && (
              <div className="vid-split-scene">
                <div>
                  <div className="vid-scene-kicker">Step 4 · Never lose a buyer</div>
                  <h3 className="vid-scene-title">Automatic lead capture fallback saves every inquiry</h3>
                  <p className="vid-scene-text">
                    If a question isn&apos;t in your docs or your monthly quota reaches 100%, {BRAND_CONFIG.name} never guesses or crashes. It switches smoothly to a clean lead form and saves the contact straight to your dashboard.
                  </p>
                  <div className="vid-benefit-col">
                    <span><UserPlus size={14} color="#4f46e5" /> Zero hallucinated promises</span>
                    <span><CheckCircle2 size={14} color="#15803d" /> Export captured leads to CSV anytime</span>
                  </div>
                </div>
                <div className="vid-mock-card vid-chat-mock">
                  <div className="vid-chat-hdr">
                    <UserPlus size={14} />
                    <span>Lead Capture Fallback Active</span>
                  </div>
                  <div className="vid-chat-body">
                    <div className="vid-bubble usr">Do you offer custom on-premise enterprise contracts?</div>
                    <motion.div
                      className="vid-bubble bot"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.35 }}
                    >
                      I don&apos;t have that in our verified docs yet. Leave your email below and our team will reply directly.
                    </motion.div>
                    <motion.div
                      className="vid-lead-toast"
                      initial={{ opacity: 0, scale: 0.96, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.95 }}
                    >
                      <CheckCircle2 size={15} color="#15803d" />
                      <div>
                        <strong>Lead saved in dashboard</strong>
                        <div className="mono" style={{ fontSize: 11, color: "#64748b" }}>buyer@acme.com · notified</div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            )}

            {current.id === "embed" && (
              <div className="vid-split-scene">
                <div>
                  <div className="vid-scene-kicker">Step 5 · Launch everywhere</div>
                  <h3 className="vid-scene-title">Paste one 13 KB script tag and start converting visitors</h3>
                  <p className="vid-scene-text">
                    Shadow DOM isolation protects your website design. Match your brand color hex, add your logo, and get 90-day chat retention with Day 83/89/90 safe auto-export alerts.
                  </p>
                  <div className="mkt-cta-row" style={{ marginTop: 18 }}>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate("/pricing")}>
                      Start {BRAND_CONFIG.trialDays}-Day Trial
                      <ArrowRight size={14} />
                    </button>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate("/app")}>
                      Open Dashboard
                    </button>
                  </div>
                </div>
                <div className="vid-mock-card">
                  <div className="vid-mock-hdr">
                    <Code2 size={15} color="#4f46e5" />
                    <span>1-Line Embed Snippet · 13.16 KB raw</span>
                  </div>
                  <pre className="code-block" style={{ margin: 0, fontSize: 11.5 }}>{`<script
  src="https://your-domain/widget.js"
  data-api-key="sk_live_..."
  data-brand-name="${BRAND_CONFIG.name}"
  data-brand-color="#0f172a"
  async
></script>`}</pre>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption & clickable chapter timeline */}
      <div className="vid-footer">
        <p className="vid-caption">{current.caption}</p>
        <div className="vid-chapters" role="tablist" aria-label="Demo video chapters">
          {SCENES.map((s, idx) => {
            const isActive = idx === sceneIdx;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`vid-chapter ${isActive ? "active" : ""}`}
                onClick={() => selectScene(idx)}
              >
                <div className="vid-chapter-track">
                  <div
                    className="vid-chapter-fill"
                    style={{
                      width: isActive ? `${progress}%` : idx < sceneIdx ? "100%" : "0%",
                    }}
                  />
                </div>
                <div className="vid-chapter-meta">
                  <span className="mono">{s.num}</span>
                  <span>{s.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
