"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  getBotReply,
  WELCOME_MESSAGE,
  OLD_WELCOME_MESSAGE,
} from "@/lib/chatBrain";
import { SITE } from "@/data/site";

/**
 * Floating AI chat (bottom-right, all pages).
 * Answers always come from the local brain (lib/chatBrain.ts), which
 * answers from the site's own data. The widget never calls the chat
 * API route, so it works fully whether or not that route exists or an
 * OPENAI_API_KEY is configured server-side. History persists in
 * localStorage.
 */

interface ChatMessage {
  role: "user" | "bot";
  text: string;
  ts: number;
}

const STORAGE_KEY = "suman-ai-chat-v1";
const SEEN_KEY = "suman-ai-chat-seen";
const WELCOME: ChatMessage = { role: "bot", text: WELCOME_MESSAGE, ts: 0 };
const DEFAULT_CHIPS = [
  "What services do you offer?",
  "How much does it cost?",
  "How long does it take?",
  "Book a call with Suman",
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Module-scope clock helpers (event handlers stay pure per react-hooks lint).
const now = () => Date.now();
const perfNow = () => performance.now();

/** Linkify URLs, internal paths, and emails inside a bot message. */
function RichText({ text }: { text: string }) {
  const parts = text.split(
    /(https?:\/\/[^\s]+|\/[a-z0-9][^\s]*|[\w.+-]+@[\w-]+\.[\w.]+)/gi,
  );
  return (
    <>
      {parts.map((p, i) => {
        if (/^https?:\/\//i.test(p)) {
          return (
            <a
              key={i}
              href={p}
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
            >
              {p}
            </a>
          );
        }
        if (p.startsWith("/")) {
          return (
            <Link
              key={i}
              href={p}
              className="cursor-pointer font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
            >
              {p}
            </Link>
          );
        }
        if (/^[\w.+-]+@/.test(p)) {
          return (
            <a
              key={i}
              href={`mailto:${p}`}
              className="cursor-pointer font-medium text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
            >
              {p}
            </a>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

const IconX = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className="h-6 w-6"
    aria-hidden="true"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const IconSend = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);
const IconReset = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4.5 w-4.5"
    aria-hidden="true"
  >
    <path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
  </svg>
);

/** Robot logo avatar: 3D icon shown as-is, no container scaling or cropping. */
function RobotAvatar({ className = "" }: { className?: string }) {
  return (
    <span className={`shrink-0 ${className}`} aria-hidden="true">
      <Image
        src="/images/chatbot.webp"
        alt=""
        width={56}
        height={56}
        priority
        className="block"
      />
    </span>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [chips, setChips] = useState<string[]>(DEFAULT_CHIPS);
  const [seen, setSeen] = useState(true); // until storage says otherwise
  const loadedRef = useRef(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load persisted history once (client-only), then start allowing saves.
  // Deferred to a frame so we never setState synchronously in an effect.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? (JSON.parse(raw) as ChatMessage[]) : [];
        const valid = Array.isArray(parsed)
          ? parsed.filter(
              (m) =>
                m &&
                (m.role === "user" || m.role === "bot") &&
                typeof m.text === "string",
            )
          : [];
        const migrated = valid.map((m) =>
          m.text === OLD_WELCOME_MESSAGE ? { ...m, text: WELCOME_MESSAGE } : m,
        );
        setMessages(migrated.length ? migrated.slice(-40) : [WELCOME]);
        setSeen(localStorage.getItem(SEEN_KEY) === "1");
      } catch {
        setMessages([WELCOME]);
        setSeen(false);
      }
      loadedRef.current = true;
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Persist history.
  useEffect(() => {
    if (!loadedRef.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      /* storage unavailable — chat still works in-memory */
    }
  }, [messages]);

  // Auto-scroll to the newest message.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !open) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: calm ? "auto" : "smooth" });
  }, [messages, typing, open]);

  // Focus the input shortly after opening.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(
      () => inputRef.current?.focus({ preventScroll: true }),
      360,
    );
    return () => clearTimeout(t);
  }, [open]);

  // Escape closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const openChat = () => {
    setOpen(true);
    if (!seen) {
      setSeen(true);
      try {
        localStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    }
  };

  const clearChat = () => {
    setMessages([WELCOME]);
    setChips(DEFAULT_CHIPS);
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    const userMsg: ChatMessage = { role: "user", text, ts: now() };
    const hist = [...messages, userMsg];
    setMessages(hist);
    setInput("");
    setTyping(true);

    // Local brain only — never call the chat API route, so the widget
    // works fully whether or not that route exists or a key is set.
    const started = perfNow();
    const local = getBotReply(text);
    const minWait = Math.min(1900, 750 + local.text.length * 5);
    const elapsed = perfNow() - started;
    if (elapsed < minWait) await sleep(minWait - elapsed);

    setMessages([...hist, { role: "bot", text: local.text, ts: now() }]);
    setChips(local.chips);
    setTyping(false);
  };

  const fabLabel = open ? "Close chat" : "Chat with Suman AI";

  const [calm, setCalm] = useState(false);
  const [fadeVisible, setFadeVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const fadeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCalm(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (calm) return;
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastScrollY) {
        setFadeVisible(false);
      } else if (y < lastScrollY) {
        setFadeVisible(true);
      }
      if (fadeTimerRef.current !== null) {
        clearTimeout(fadeTimerRef.current);
      }
      fadeTimerRef.current = window.setTimeout(() => {
        setFadeVisible(true);
        fadeTimerRef.current = null;
      }, 800);
      setLastScrollY(y);
      ticking = false;
    };
    const onScrollThrottled = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScrollThrottled, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollThrottled);
      if (fadeTimerRef.current !== null) {
        clearTimeout(fadeTimerRef.current);
      }
    };
  }, [lastScrollY, calm]);

  // On phones the dock owns the bottom edge, so the launcher floats just above
  // it (dock is --dock-height + 12px + safe-area inset).
  return (
    <div className="pointer-events-none fixed right-4 bottom-[calc(var(--dock-height)+env(safe-area-inset-bottom)+12px)] z-85 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      {/* Chat panel */}
      <section
        role="dialog"
        aria-label={`Chat with Suman AI — ${SITE.name}`}
        aria-hidden={!open}
        inert={!open}
        className={`flex h-[min(560px,calc(100svh-14rem))] w-[min(384px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink shadow-2xl shadow-black/50 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:h-[min(560px,calc(100svh-7.5rem))] ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        {/* Header */}
        <header className="flex items-center gap-3 border-b border-white/10 bg-white/4 px-4 py-3.5">
          <RobotAvatar className="h-10 w-10" />
          <div className="min-w-0 flex-1">
            <p className="font-display leading-tight font-bold text-paper">
              Suman AI Assistant
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/50">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              Online · replies instantly
            </p>
          </div>
          <button
            type="button"
            onClick={clearChat}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="cursor-pointer rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-paper"
          >
            {IconReset}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            title="Close chat"
            aria-label="Close chat"
            className="cursor-pointer rounded-full p-2 text-white/50 transition hover:bg-white/10 hover:text-paper"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-4.5 w-4.5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </header>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
          aria-live="polite"
        >
          {messages.map((m, i) =>
            m.role === "bot" ? (
              <div
                key={`${i}-${m.ts}`}
                className="chat-msg flex items-end gap-2"
              >
                <RobotAvatar className="mb-0.5 h-7 w-7" />
                <p className="max-w-[82%] rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2.5 text-sm leading-relaxed text-paper">
                  <RichText text={m.text} />
                </p>
              </div>
            ) : (
              <div key={`${i}-${m.ts}`} className="chat-msg flex justify-end">
                <p className="max-w-[82%] rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-sm leading-relaxed wrap-break-word text-ink">
                  {m.text}
                </p>
              </div>
            ),
          )}
          {typing && (
            <div
              className="chat-msg flex items-end gap-2"
              aria-label="Suman AI is typing"
            >
              <RobotAvatar className="mb-0.5 h-7 w-7" />
              <p className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-white/10 px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60"
                    style={{ animationDelay: `${d * 0.15}s` }}
                  />
                ))}
              </p>
            </div>
          )}
        </div>

        {/* Quick replies */}
        {!typing && chips.length > 0 && (
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => send(c)}
                className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs text-paper/80 transition hover:border-accent hover:bg-accent hover:text-ink"
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form
          className="flex items-center gap-2 border-t border-white/10 p-3"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="Ask about services, pricing…"
            aria-label="Type your message"
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-paper placeholder:text-white/35 focus:border-accent/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send message"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-accent text-ink transition hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-40"
          >
            {IconSend}
          </button>
        </form>
      </section>

      {/* FAB */}
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-expanded={open}
        aria-label={fabLabel}
        className={`pointer-events-auto relative grid shrink-0 cursor-pointer place-items-center rounded-full bg-accent text-ink ring-2 ring-ink shadow-xl shadow-black/25 transition-colors duration-200 ${fadeVisible ? "opacity-100 pointer-events-auto hover:scale-105 active:scale-95" : "opacity-0 pointer-events-none"} h-12 w-12 md:h-14 md:w-14`}
      >
        {!calm && !seen && !open && (
          <span
            className="chat-ping absolute inset-0 rounded-full bg-accent/40 hidden md:flex"
            aria-hidden="true"
          />
        )}
        {!calm && !seen && !open && (
          <span
            className="absolute -top-1 -right-1 z-10 grid h-5 w-5 place-items-center rounded-full border-2 border-ink bg-accent-soft text-[10px] font-bold text-ink hidden md:flex"
            aria-hidden="true"
          >
            1
          </span>
        )}
        <span
          className={`absolute inset-0 transition-all duration-300 ${open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
        >
          <RobotAvatar className="h-full w-full" />
        </span>
        <span
          className={`absolute transition-all duration-300 ${open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
        >
          {IconX}
        </span>
      </button>
    </div>
  );
}

