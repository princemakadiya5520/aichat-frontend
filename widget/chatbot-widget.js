/* Lightweight Multi-Tenant AI Support Chat Widget (Shadow DOM isolated, < 25KB) */
(function () {
  "use strict";

  try {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (window.__SUPPORTBOT_LOADED__) return;
    window.__SUPPORTBOT_LOADED__ = true;

    var script =
      document.currentScript ||
      document.querySelector("script[data-supportbot-key],script[data-api-key]");
    if (!script) return;

    var ds = script.dataset || {};
    var cfg = {
      apiKey: (ds.apiKey || ds.supportbotKey || "").trim(),
      apiUrl: (ds.apiUrl || ds.apiBase || "").replace(/\/+$/, ""),
      brandName: ds.brandName || "aichat",
      brandColor: /^#[0-9a-fA-F]{3,8}$/.test(ds.brandColor || "") ? ds.brandColor : "#0f172a",
      logoUrl: ds.logoUrl || "",
      greeting: ds.greeting || "Hi! How can we help you today?",
      position: ds.position === "bottom-left" ? "left" : "right",
      timeoutMs: Number(ds.timeoutMs) || 15000,
    };

    if (!cfg.apiKey) {
      if (window.console && console.warn) {
        console.warn("[SupportBot] Missing data-api-key attribute.");
      }
      return;
    }

    var SESSION_KEY = "sb_sid_" + cfg.apiKey.slice(0, 14);
    var sessionId = "";
    try {
      sessionId = window.sessionStorage.getItem(SESSION_KEY) || "";
      if (!sessionId) {
        sessionId =
          "sess_" +
          Math.random().toString(36).slice(2, 10) +
          Date.now().toString(36);
        window.sessionStorage.setItem(SESSION_KEY, sessionId);
      }
    } catch (_) {
      sessionId = "sess_" + Math.random().toString(36).slice(2, 10);
    }

    function esc(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function safeUrl(url) {
      if (!url || !String(url).trim()) return "";
      try {
        var u = new URL(String(url).trim(), window.location.href);
        return u.protocol === "https:" || u.protocol === "http:" ? u.href : "";
      } catch (_) {
        return "";
      }
    }

    function mount() {
      var host = document.createElement("div");
      host.id = "supportbot-widget-root";
      host.setAttribute("data-sb-isolated", "true");
      document.body.appendChild(host);

      var shadow = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
      var side = cfg.position === "left" ? "left:20px;" : "right:20px;";
      var accent = cfg.brandColor;

      var style = document.createElement("style");
      style.textContent = [
        ":host{all:initial;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,sans-serif;font-size:14px;color:#0f172a;position:fixed;bottom:20px;" + side + "z-index:2147483000;}",
        "*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}",
        ".sb-btn{width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;background:" + accent + ";color:#fff;box-shadow:0 10px 28px rgba(15,23,42,.24);display:flex;align-items:center;justify-content:center;transition:transform .16s ease,box-shadow .16s ease;}",
        ".sb-btn:hover{transform:scale(1.06);box-shadow:0 14px 32px rgba(15,23,42,.3);}",
        ".sb-btn img{width:28px;height:28px;border-radius:50%;object-fit:cover;}",
        ".sb-panel{position:absolute;bottom:70px;" + (cfg.position === "left" ? "left:0;" : "right:0;") + "width:368px;max-width:calc(100vw - 28px);height:540px;max-height:calc(100vh - 104px);background:#fff;border:1px solid #e2e8f0;border-radius:16px;box-shadow:0 20px 50px rgba(15,23,42,.22);display:none;flex-direction:column;overflow:hidden;}",
        ".sb-panel.open{display:flex;animation:sbIn .18s ease-out;}",
        "@keyframes sbIn{from{opacity:0;transform:translateY(10px) scale(.98);}to{opacity:1;transform:translateY(0) scale(1);}}",
        ".sb-hdr{background:" + accent + ";color:#f8fafc;padding:13px 15px;display:flex;align-items:center;justify-content:space-between;gap:10px;}",
        ".sb-brand{display:flex;align-items:center;gap:10px;min-width:0;}",
        ".sb-logo{width:30px;height:30px;border-radius:8px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;font-weight:700;font-size:13px;}",
        ".sb-logo img{width:100%;height:100%;object-fit:cover;}",
        ".sb-title{font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
        ".sb-sub{font-size:11px;opacity:.85;}",
        ".sb-close{background:rgba(255,255,255,.16);border:none;color:#fff;width:28px;height:28px;border-radius:8px;cursor:pointer;font-size:16px;line-height:1;}",
        ".sb-close:hover{background:rgba(255,255,255,.28);}",
        ".sb-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f8fafc;}",
        ".sb-msg{max-width:86%;padding:9px 12px;border-radius:12px;line-height:1.45;word-wrap:break-word;font-size:13.5px;white-space:pre-wrap;}",
        ".sb-bot{align-self:flex-start;background:#fff;border:1px solid #e2e8f0;color:#0f172a;border-bottom-left-radius:4px;}",
        ".sb-usr{align-self:flex-end;background:" + accent + ";color:#fff;border-bottom-right-radius:4px;}",
        ".sb-err{align-self:flex-start;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-size:12.5px;}",
        ".sb-cites{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;}",
        ".sb-cite{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 9px;border-radius:999px;background:rgba(79,70,229,.07);color:#4338ca;border:1px solid rgba(79,70,229,.2);text-decoration:none;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
        ".sb-cite:hover{background:rgba(79,70,229,.12);}",
        ".sb-lead{background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;box-shadow:0 2px 8px rgba(15,23,42,.04);}",
        ".sb-lead-ttl{font-weight:600;font-size:13px;color:#0f172a;}",
        ".sb-lead-sub{font-size:11.5px;color:#475569;line-height:1.35;}",
        ".sb-in{width:100%;padding:7px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13px;font-family:inherit;outline:none;color:#0f172a;background:#fff;}",
        ".sb-in:focus{border-color:" + accent + ";box-shadow:0 0 0 3px rgba(15,118,110,.16);}",
        ".sb-submit{padding:8px 12px;border:none;border-radius:8px;background:" + accent + ";color:#fff;font-weight:600;font-size:13px;cursor:pointer;}",
        ".sb-submit:disabled{opacity:.6;cursor:not-allowed;}",
        ".sb-foot{padding:10px;background:#fff;border-top:1px solid #e2e8f0;display:flex;gap:8px;align-items:center;}",
        ".sb-txt{flex:1;padding:9px 11px;border:1px solid #cbd5e1;border-radius:10px;font-size:13.5px;font-family:inherit;outline:none;color:#0f172a;background:#fff;}",
        ".sb-txt:focus{border-color:" + accent + ";}",
        ".sb-send{width:36px;height:36px;border-radius:10px;border:none;background:" + accent + ";color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;}",
        ".sb-send:disabled{opacity:.55;cursor:not-allowed;}",
        ".sb-dots{display:inline-flex;gap:3px;padding:2px 0;}",
        ".sb-dots span{width:6px;height:6px;border-radius:50%;background:" + accent + ";opacity:.45;animation:sbB 1.1s infinite ease-in-out;}",
        ".sb-dots span:nth-child(2){animation-delay:.16s;}.sb-dots span:nth-child(3){animation-delay:.32s;}",
        "@keyframes sbB{0%,80%,100%{transform:scale(.7);opacity:.45;}40%{transform:scale(1);opacity:1;}}",
        ".sb-note{font-size:10px;text-align:center;color:#94a3b8;padding:4px 8px;background:#fff;}",
      ].join("");

      var logoHtml = safeUrl(cfg.logoUrl)
        ? '<img src="' + esc(safeUrl(cfg.logoUrl)) + '" alt="' + esc(cfg.brandName) + '">'
        : esc((cfg.brandName || "S").slice(0, 1).toUpperCase());

      var wrap = document.createElement("div");
      wrap.innerHTML = [
        '<div class="sb-panel" role="dialog" aria-label="' + esc(cfg.brandName) + ' chat">',
        '  <div class="sb-hdr">',
        '    <div class="sb-brand">',
        '      <div class="sb-logo">' + logoHtml + "</div>",
        '      <div><div class="sb-title">' + esc(cfg.brandName) + '</div><div class="sb-sub">AI Support Assistant</div></div>',
        "    </div>",
        '    <button class="sb-close" type="button" aria-label="Close">&times;</button>',
        "  </div>",
        '  <div class="sb-msgs"></div>',
        '  <form class="sb-foot">',
        '    <input class="sb-txt" type="text" placeholder="Ask a question..." maxlength="2000" autocomplete="off" />',
        '    <button class="sb-send" type="submit" aria-label="Send">',
        '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
        "    </button>",
        "  </form>",
        '  <div class="sb-note">Answers are grounded in verified documentation</div>',
        "</div>",
        '<button class="sb-btn" type="button" aria-label="Open support chat">',
        safeUrl(cfg.logoUrl)
          ? '<img src="' + esc(safeUrl(cfg.logoUrl)) + '" alt="">'
          : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        "</button>",
      ].join("");

      shadow.appendChild(style);
      shadow.appendChild(wrap);

      var panel = shadow.querySelector(".sb-panel");
      var btn = shadow.querySelector(".sb-btn");
      var closeBtn = shadow.querySelector(".sb-close");
      var msgs = shadow.querySelector(".sb-msgs");
      var form = shadow.querySelector(".sb-foot");
      var input = shadow.querySelector(".sb-txt");
      var sendBtn = shadow.querySelector(".sb-send");
      var busy = false;
      var leadShown = false;

      function scrollDown() {
        msgs.scrollTop = msgs.scrollHeight;
      }

      function addBubble(text, cls) {
        var el = document.createElement("div");
        el.className = "sb-msg " + cls;
        el.textContent = text;
        msgs.appendChild(el);
        scrollDown();
        return el;
      }

      function addCitations(bubble, sources) {
        if (!Array.isArray(sources) || !sources.length) return;
        var box = document.createElement("div");
        box.className = "sb-cites";
        var shown = 0;
        for (var i = 0; i < sources.length && shown < 4; i++) {
          var s = sources[i];
          if (!s) continue;
          var label = (s.title || s.source_url || "Source " + (i + 1)).slice(0, 42);
          var href = safeUrl(s.source_url);
          var tag = document.createElement(href ? "a" : "span");
          tag.className = "sb-cite";
          tag.textContent = (s.source_type === "qa_override" ? "★ " : "") + label;
          if (href) {
            tag.href = href;
            tag.target = "_blank";
            tag.rel = "noopener noreferrer";
          }
          box.appendChild(tag);
          shown++;
        }
        if (shown > 0) {
          bubble.appendChild(box);
          scrollDown();
        }
      }

      function streamInto(bubble, fullText, sources) {
        return new Promise(function (resolve) {
          var idx = 0;
          var step = Math.max(2, Math.ceil(fullText.length / 45));
          bubble.textContent = "";
          var timer = window.setInterval(function () {
            idx = Math.min(fullText.length, idx + step);
            bubble.textContent = fullText.slice(0, idx);
            scrollDown();
            if (idx >= fullText.length) {
              window.clearInterval(timer);
              addCitations(bubble, sources);
              resolve();
            }
          }, 18);
        });
      }

      function renderLeadForm(reason, lastQuestion) {
        if (leadShown) return;
        leadShown = true;
        var card = document.createElement("div");
        card.className = "sb-lead";
        var heading =
          reason === "quota_exhausted"
            ? "Leave your email — our team will reply"
            : reason === "safe_mode"
            ? "AI is temporarily unavailable"
            : "Let our team follow up";
        var sub =
          reason === "quota_exhausted"
            ? "Monthly AI limit reached. Share your contact info for direct support."
            : "Submit your details below and we'll respond as soon as possible.";
        card.innerHTML = [
          '<div class="sb-lead-ttl">' + esc(heading) + "</div>",
          '<div class="sb-lead-sub">' + esc(sub) + "</div>",
          '<input class="sb-in" name="name" placeholder="Your name (optional)" maxlength="120" />',
          '<input class="sb-in" name="email" type="email" placeholder="you@company.com" required maxlength="200" />',
          '<textarea class="sb-in" name="message" rows="2" placeholder="How can we help?">' + esc(lastQuestion || "") + "</textarea>",
          '<button class="sb-submit" type="button">Send to Support</button>',
        ].join("");
        msgs.appendChild(card);
        scrollDown();

        var subBtn = card.querySelector(".sb-submit");
        subBtn.addEventListener("click", function () {
          var email = card.querySelector('[name="email"]').value.trim();
          var name = card.querySelector('[name="name"]').value.trim();
          var message = card.querySelector('[name="message"]').value.trim();
          if (!email || email.indexOf("@") === -1) {
            card.querySelector('[name="email"]').focus();
            return;
          }
          subBtn.disabled = true;
          subBtn.textContent = "Sending...";
          safeFetch("/v1/leads", {
            email: email,
            name: name || undefined,
            message: message || undefined,
            session_id: sessionId,
            source_reason: reason || "safe_mode",
          })
            .then(function () {
              card.textContent = "";
              var ttl = document.createElement("div");
              ttl.className = "sb-lead-ttl";
              ttl.style.color = "#166534";
              ttl.textContent = "Thanks! Request received.";
              var subEl = document.createElement("div");
              subEl.className = "sb-lead-sub";
              subEl.textContent = "Our support team will reach out to " + email + ".";
              card.appendChild(ttl);
              card.appendChild(subEl);
            })
            .catch(function () {
              subBtn.disabled = false;
              subBtn.textContent = "Retry Send";
              addBubble("Could not submit right now. Please try again shortly.", "sb-err");
            });
        });
      }

      function safeFetch(path, body, onDelta) {
        var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        var tid = ctrl
          ? window.setTimeout(function () {
              ctrl.abort();
            }, cfg.timeoutMs)
          : null;

        return fetch(cfg.apiUrl + path, {
          method: "POST",
          mode: "cors",
          headers: {
            "Content-Type": "application/json",
            "X-API-Key": cfg.apiKey,
            Accept: onDelta ? "text/event-stream, application/json" : "application/json",
          },
          body: JSON.stringify(body),
          signal: ctrl ? ctrl.signal : undefined,
        })
          .then(function (resp) {
            if (tid) window.clearTimeout(tid);
            if (!resp.ok) {
              var e = new Error("HTTP " + resp.status);
              e.status = resp.status;
              throw e;
            }
            var ct = (resp.headers.get("content-type") || "").toLowerCase();
            if (onDelta && ct.indexOf("text/event-stream") !== -1 && resp.body && resp.body.getReader) {
              return readSSE(resp, onDelta);
            }
            return resp.json();
          })
          .catch(function (err) {
            if (tid) window.clearTimeout(tid);
            throw err;
          });
      }

      function readSSE(resp, onDelta) {
        var reader = resp.body.getReader();
        var dec = new TextDecoder();
        var buf = "";
        var finalMeta = { reply: "", sources: [] };
        function pump() {
          return reader.read().then(function (res) {
            if (res.done) return finalMeta;
            buf += dec.decode(res.value, { stream: true });
            var lines = buf.split("\n");
            buf = lines.pop() || "";
            for (var i = 0; i < lines.length; i++) {
              var line = lines[i].trim();
              if (line.indexOf("data:") !== 0) continue;
              var raw = line.slice(5).trim();
              if (!raw || raw === "[DONE]") continue;
              try {
                var evt = JSON.parse(raw);
                if (evt.delta) {
                  finalMeta.reply += evt.delta;
                  onDelta(finalMeta.reply);
                }
                if (evt.sources) finalMeta.sources = evt.sources;
                if (evt.require_lead_capture) finalMeta.require_lead_capture = true;
                if (evt.fallback_reason) finalMeta.fallback_reason = evt.fallback_reason;
              } catch (_) {}
            }
            return pump();
          });
        }
        return pump();
      }

      function toggle() {
        var open = panel.classList.toggle("open");
        if (open) {
          if (!msgs.children.length) addBubble(cfg.greeting, "sb-bot");
          window.setTimeout(function () {
            input.focus();
          }, 50);
        }
      }

      btn.addEventListener("click", toggle);
      closeBtn.addEventListener("click", function () {
        panel.classList.remove("open");
      });

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (busy) return;
        var text = input.value.trim();
        if (!text) return;
        input.value = "";
        busy = true;
        sendBtn.disabled = true;

        addBubble(text, "sb-usr");
        var botBubble = document.createElement("div");
        botBubble.className = "sb-msg sb-bot";
        botBubble.innerHTML = '<div class="sb-dots"><span></span><span></span><span></span></div>';
        msgs.appendChild(botBubble);
        scrollDown();

        var streamed = false;
        safeFetch(
          "/v1/chat",
          { session_id: sessionId, message: text },
          function (partial) {
            streamed = true;
            botBubble.textContent = partial;
            scrollDown();
          }
        )
          .then(function (data) {
            var reply = (data && data.reply) || "Sorry, I couldn't generate a response.";
            var sources = (data && data.sources) || [];
            var done = streamed
              ? (addCitations(botBubble, sources), Promise.resolve())
              : streamInto(botBubble, reply, sources);
            return done.then(function () {
              if (data && data.require_lead_capture) {
                renderLeadForm(data.fallback_reason || "safe_mode", text);
              }
            });
          })
          .catch(function (err) {
            var status = err && err.status;
            botBubble.className = "sb-msg sb-err";
            if (status === 429) {
              botBubble.textContent = "Too many messages right now. Please wait a moment and try again.";
            } else if (status === 401 || status === 403) {
              botBubble.textContent = "Chat widget is not authorized for this domain.";
            } else {
              botBubble.textContent = "Connection issue — please leave your email below so we can follow up.";
              renderLeadForm("safe_mode", text);
            }
          })
          .finally(function () {
            busy = false;
            sendBtn.disabled = false;
            input.focus();
          });
      });
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        try {
          mount();
        } catch (_) {}
      });
    } else {
      mount();
    }
  } catch (_) {
    /* Fail silently so host website is never impacted */
  }
})();
