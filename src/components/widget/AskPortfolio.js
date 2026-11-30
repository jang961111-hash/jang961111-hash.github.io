import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ASK_PORTFOLIO_ENDPOINT } from "../../config/askPortfolio";
import "./AskPortfolio.css";

const MAX_INPUT = 300;
const MAX_TURNS = 8;
// The worker rejects any message longer than this, replies included.
const MAX_SENT_CHARS = 600;

// What goes back to the worker: no error notices, replies trimmed to the
// worker's limit, at most MAX_TURNS messages, starting with a user turn.
export const buildPayload = (history) => {
  const sent = history
    .filter((message) => !message.error)
    .map(({ role, content }) => ({
      role,
      content: content.slice(0, MAX_SENT_CHARS),
    }))
    .slice(-MAX_TURNS);

  while (sent.length > 0 && sent[0].role !== "user") {
    sent.shift();
  }

  return sent;
};

const AskPortfolio = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  // 휴대폰에서 버튼이 본문 줄 끝과 칩을 계속 가려서, 스크롤하는 동안만 잠깐 숨긴다(꼬투리 1회차 V09).
  const [scrolling, setScrolling] = useState(false);
  // 첫 화면의 기간, 수상 칸 글자를 덮지 않게 한 화면 내린 뒤부터 보인다(꼬투리 2회차 V2-04).
  const [pastFold, setPastFold] = useState(false);

  useEffect(() => {
    let timer;
    const onScroll = () => {
      setPastFold(window.scrollY > window.innerHeight * 0.6);
      setScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setScrolling(false), 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  if (!ASK_PORTFOLIO_ENDPOINT) {
    return null;
  }

  const send = async (text) => {
    const question = text.trim();
    if (!question || loading) return;

    const nextMessages = [...messages, { role: "user", content: question }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(ASK_PORTFOLIO_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: buildPayload(nextMessages) }),
      });
      const data = await res.json();
      const answered = res.ok && data.reply;
      const reply = answered
        ? data.reply
        : res.status === 429
          ? t("ask.rateLimited")
          : t("ask.error");
      setMessages([
        ...nextMessages,
        { role: "assistant", content: reply, error: !answered },
      ]);
    } catch {
      setMessages([
        ...nextMessages,
        { role: "assistant", content: t("ask.error"), error: true },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [t("ask.suggestion1"), t("ask.suggestion2")];

  return (
    <div className={`ask-widget${scrolling && !open ? " is-scrolling" : ""}${!pastFold && !open ? " is-above-fold" : ""}`}>
      {open && (
        <div className="ask-panel structural-card" role="dialog" aria-label={t("ask.title")}>
          <div className="ask-panel-head">
            <span className="ask-panel-title mono">{t("ask.title")}</span>
            <button
              type="button"
              className="ask-close"
              onClick={() => setOpen(false)}
              aria-label={t("ask.close")}
            >
              ×
            </button>
          </div>

          <div className="ask-panel-body" ref={bodyRef}>
            <div className="ask-bubble assistant">{t("ask.greeting")}</div>
            {messages.map((m, i) => (
              <div key={i} className={`ask-bubble ${m.role}`}>
                {m.content.replace(/\*\*/g, "")}
              </div>
            ))}
            {loading && (
              <div className="ask-bubble assistant ask-typing">
                <span />
                <span />
                <span />
              </div>
            )}
            {messages.length === 0 && !loading && (
              <div className="ask-suggestions">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="ask-suggestion"
                    onClick={() => send(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="ask-panel-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={MAX_INPUT}
              placeholder={t("ask.placeholder")}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" disabled={loading || !input.trim()}>
              {t("ask.send")}
            </button>
          </form>

          <p className="ask-disclaimer">{t("ask.disclaimer")}</p>
        </div>
      )}

      <button
        type="button"
        className={`ask-fab ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? t("ask.close") : t("ask.fab")}
        title={open ? undefined : t("ask.fab")}
      >
        {open ? (
          "×"
        ) : (
          // Icon only: a labelled pill covered the content behind it.
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M4 5.5h16v10.5H9.5L5.5 19.5V16H4z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M8.2 10.75h.01M12 10.75h.01M15.8 10.75h.01"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
};

export default AskPortfolio;
