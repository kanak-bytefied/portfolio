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
 * Answers come from the LLM route (/api/chat) when OPENAI_API_KEY is
 * configured server-side; otherwise the local brain (lib/chatBrain.ts)
 * answers from the site's own data. History persists in localStorage.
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
              className="cursor-pointer font-medium text-lime underline decoration-lime/40 underline-offset-2 hover:decoration-lime"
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
              className="cursor-pointer font-medium text-lime underline decoration-lime/40 underline-offset-2 hover:decoration-lime"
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
              className="cursor-pointer font-medium text-lime underline decoration-lime/40 underline-offset-2 hover:decoration-lime"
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

/** Robot logo avatar. The artwork's gradient disc sits centered on white
 *  with margin, so it is scaled up (1.85x) to crop-fill the round frame. */
function RobotAvatar({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}
      aria-hidden="true"
    >
      <Image
        src="/images/chatbot.webp"
        alt=""
        fill
        priority
        sizes="56px"
        className="scale-[1.85] object-cover"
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
  const [teaser, setTeaser] = useState(false);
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

  // Teaser bubble: invite once, a few seconds after first visits.
  useEffect(() => {
    if (seen || open) return;
    const t = setTimeout(() => setTeaser(true), 4500);
    return () => clearTimeout(t);
  }, [seen, open]);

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
    setTeaser(false);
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

  const askRemote = async (hist: ChatMessage[]): Promise<string | null> => {
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: hist.slice(-12).map((m) => ({
            role: m.role === "bot" ? "assistant" : "user",
            content: m.text,
          })),
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { reply?: unknown };
      return typeof data.reply === "string" && data.reply.trim()
        ? data.reply.trim()
        : null;
    } catch {
      return null;
    }
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    const userMsg: ChatMessage = { role: "user", text, ts: now() };
    const hist = [...messages, userMsg];
    setMessages(hist);
    setInput("");
    setTyping(true);

    const started = perfNow();
    const local = getBotReply(text);
    const remotePromise = askRemote(hist);
    const remote = await remotePromise;
    const minWait = remote ? 650 : Math.min(1900, 750 + local.text.length * 5);
    const elapsed = perfNow() - started;
    if (elapsed < minWait) await sleep(minWait - elapsed);

    if (remote) {
      setMessages([...hist, { role: "bot", text: remote, ts: now() }]);
      setChips([
        "What services do you offer?",
        "How much does it cost?",
        "Book a call with Suman",
      ]);
    } else {
      setMessages([...hist, { role: "bot", text: local.text, ts: now() }]);
      setChips(local.chips);
    }
    setTyping(false);
  };

  const fabLabel = open ? "Close chat" : "Chat with Suman AI";

  // On phones the dock owns the bottom edge, so the launcher floats just above
  // it (dock is ~70px tall + 12px inset + a little breathing room).
  return (
    <div className="pointer-events-none fixed right-4 bottom-[calc(6.75rem+env(safe-area-inset-bottom))] z-85 flex flex-col items-end gap-3 sm:right-6 md:bottom-6">
      {/* Teaser invite */}
      {teaser && !open && (
        <div className="chat-msg pointer-events-auto flex items-center gap-2 rounded-2xl rounded-br-md border border-white/10 bg-ink px-4 py-2.5 shadow-2xl shadow-black/40">
          <button
            type="button"
            onClick={openChat}
            className="cursor-pointer text-left text-sm text-paper"
          >
            Chat with{" "}
            <span className="font-display font-bold text-lime">Suman AI</span> ✳
            <span className="mt-0.5 block text-xs text-white/50">
              Ask about services or pricing
            </span>
          </button>
          <button
            type="button"
            aria-label="Dismiss chat invitation"
            onClick={() => {
              setTeaser(false);
              setSeen(true);
              try {
                localStorage.setItem(SEEN_KEY, "1");
              } catch {
                /* ignore */
              }
            }}
            className="cursor-pointer rounded-full p-1 text-white/40 transition hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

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
                <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-70" />
                <span className="relative h-2 w-2 rounded-full bg-lime" />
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
                <p className="max-w-[82%] rounded-2xl rounded-br-md bg-lime px-3.5 py-2.5 text-sm leading-relaxed wrap-break-word text-ink">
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
                className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs text-paper/80 transition hover:border-lime hover:bg-lime hover:text-ink"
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
            className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-paper placeholder:text-white/35 focus:border-lime/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send message"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-lime text-ink transition hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-40"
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
        className="pointer-events-auto relative grid h-14 w-14 shrink-0 cursor-pointer place-items-center rounded-full bg-lime text-ink shadow-2xl shadow-lime/25 transition hover:scale-105 active:scale-95"
      >
        {!seen && !open && (
          <span
            className="chat-ping absolute inset-0 rounded-full bg-lime/40"
            aria-hidden="true"
          />
        )}
        {!seen && !open && (
          <span
            className="absolute -top-1 -right-1 z-10 grid h-5 w-5 place-items-center rounded-full border-2 border-ink bg-violet text-[10px] font-bold text-white"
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
