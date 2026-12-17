import { SERVICES } from "@/data/services";
import { PROCESS_STEPS } from "@/data/home";
import { SITE } from "@/data/site";

/**
 * Local (offline) brain for the site chatbot. Answers come from the same
 * data files that render the site, so they never drift out of date. The
 * widget always uses this engine and never calls /api/chat, so chat
 * works whether or not that route exists or an OPENAI_API_KEY is set.
 */

export interface BotReply {
  text: string;
  chips: string[];
  intent: string;
}

const DEFAULT_CHIPS = [
  "What services do you offer?",
  "How much does a project cost?",
  "How long does it take?",
  "Book a call with Suman",
];

const norm = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9@./# ]+/g, " ").replace(/\s+/g, " ").trim();

const has = (t: string, ...words: string[]) => words.some((w) => t.includes(w));

const serviceReply = (id: string): BotReply | null => {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return null;
  const points = s.deliverables.slice(0, 3).join(" · ");
  return {
    text: `${s.name} — ${s.blurb} Includes: ${points}. Full details: /services#${id}`,
    chips: ["How much does it cost?", "How long does it take?", "Book a call with Suman"],
    intent: `service:${id}`,
  };
};

// keyword → service id (checked before the generic services intent)
const SERVICE_ALIASES: Record<string, string> = {
  chatbot: "chatbot",
  "chat bot": "chatbot",
  "rag search": "chatbot",
  "support agent": "chatbot",
  automation: "automation",
  "ai agent": "automation",
  agent: "automation",
  workflow: "automation",
  n8n: "automation",
  saas: "saas",
  subscription: "saas",
  dashboard: "saas",
  "web app": "fullstack",
  "full stack": "fullstack",
  fullstack: "fullstack",
  portal: "fullstack",
  booking: "fullstack",
  store: "websites",
  shop: "websites",
  ecommerce: "websites",
  "e-commerce": "websites",
  website: "websites",
  "web site": "websites",
  landing: "websites",
  wordpress: "websites",
  integration: "integration",
  crm: "integration",
  api: "integration",
};

export function getBotReply(raw: string): BotReply {
  const t = norm(raw);
  if (!t) return { text: "Ask me about services, pricing, timelines, or booking a call.", chips: DEFAULT_CHIPS, intent: "empty" };

  // specific service?
  for (const [kw, id] of Object.entries(SERVICE_ALIASES)) {
    if (t.includes(kw)) {
      const r = serviceReply(id);
      if (r) return r;
    }
  }
  const named = SERVICES.find((s) => t.includes(norm(s.name)) || t.includes(norm(s.short)));
  if (named) {
    const r = serviceReply(named.id);
    if (r) return r;
  }

  if (has(t, "price", "pricing", "cost", "how much", "quote", "budget", "charge", "rate")) {
    return {
      text: `Every project gets a fixed quote before work starts — no hourly surprises. For a rough timeline and ballpark, try the estimator on the services page (/services#estimate), or email ${SITE.email} with your idea for a proper quote.`,
      chips: ["How long does it take?", "What is the process?", "Book a call with Suman"],
      intent: "pricing",
    };
  }

  if (has(t, "how long", "timeline", "duration", "deadline", "weeks", "fast", "soon")) {
    return {
      text: "A one-week sprint tests an idea fast (working demo on day five). Websites and products usually ship in 2–6 weeks depending on scope. The estimator at /services#estimate gives a ballpark for your mix.",
      chips: ["What services do you offer?", "How much does it cost?", "Book a call with Suman"],
      intent: "timeline",
    };
  }

  if (has(t, "process", "how do you work", "steps", "workflow of working", "get started", "start a project", "how to start")) {
    const steps = PROCESS_STEPS.map(([name]) => name).join(" → ");
    return {
      text: `Simple and transparent: ${steps}. You always know what is happening and what it costs before we start.`,
      chips: ["How much does it cost?", "Book a call with Suman"],
      intent: "process",
    };
  }

  if (has(t, "book", "call", "meeting", "schedule", "talk", "discuss", "contact", "email", "reach")) {
    return {
      text: `The fastest way is email: ${SITE.email}. Send a few lines about your project and you'll get a reply with next steps. Suman is currently open for new projects.`,
      chips: ["What services do you offer?", "How much does it cost?"],
      intent: "contact",
    };
  }

  if (has(t, "service", "offer", "do you do", "what can you build", "build for me", "help with")) {
    const list = SERVICES.map((s) => s.name).join(", ");
    return {
      text: `Suman builds six things: ${list}. Ask me about any one of them by name — or see the full breakdown at /services.`,
      chips: ["AI agents", "Chatbots for support", "How much does it cost?", "Book a call with Suman"],
      intent: "services",
    };
  }

  if (has(t, "project", "portfolio", "work", "examples", "case stud", "show me")) {
    return {
      text: "Selected work lives at /projects — AI automation, SaaS products, web apps and stores, each with what was built and the result it produced.",
      chips: ["What services do you offer?", "Book a call with Suman"],
      intent: "projects",
    };
  }

  if (has(t, "about", "who is", "who are you", "suman", "yourself")) {
    return {
      text: "Suman is a developer for AI automation, full stack web apps and SaaS — one person who owns the whole system from first call to launch day. More at /about.",
      chips: ["What services do you offer?", "See projects"],
      intent: "about",
    };
  }

  if (has(t, "stack", "tech", "technolog", "tools", "next.js", "react", "node", "database", "language")) {
    return {
      text: "The core stack is Next.js, Node and PostgreSQL with Tailwind — plus AI tooling (Claude, OpenAI) and automation platforms (n8n, Make) where they genuinely save time.",
      chips: ["What services do you offer?", "How much does it cost?"],
      intent: "stack",
    };
  }

  if (has(t, "available", "hire", "hiring", "open for", "accepting", "free")) {
    return {
      text: "Yes — Suman is open for new projects right now. Email a few lines about what you want built to " + SITE.email + " and you'll get next steps back.",
      chips: ["Book a call with Suman", "How much does it cost?"],
      intent: "hire",
    };
  }

  if (has(t, "location", "where", "remote", "timezone", "country")) {
    return {
      text: "Suman works remotely with founders and teams anywhere — everything runs over call and async updates, so timezone rarely matters.",
      chips: ["Book a call with Suman"],
      intent: "location",
    };
  }

  if (has(t, "thank", "thanks", "great", "awesome", "perfect")) {
    return {
      text: "Anytime ✳ Anything else — services, pricing, or booking a call?",
      chips: DEFAULT_CHIPS,
      intent: "thanks",
    };
  }

  if (has(t, "bye", "goodbye", "see you")) {
    return {
      text: "Bye for now! If you have a project in mind, this chat or " + SITE.email + " is always open.",
      chips: ["Book a call with Suman"],
      intent: "bye",
    };
  }

  if (has(t, "hi", "hello", "hey", "salam", "hola")) {
    return {
      text: "Hey there! I'm Suman AI. I can help with services, pricing, timelines, process — or booking a call with Suman. What are you thinking of building?",
      chips: DEFAULT_CHIPS,
      intent: "greeting",
    };
  }

  return {
    text: "I want to make sure I point you right. I know most about services, pricing, timelines, the work process, and booking a call — try one of these:",
    chips: DEFAULT_CHIPS,
    intent: "fallback",
  };
}

export const WELCOME_MESSAGE =
  "Hey! I'm Suman AI Assistant — Ask me about services, pricing, timelines, or tap a topic below.";

/** Pre-rename welcome text; stored histories are migrated on load. */
export const OLD_WELCOME_MESSAGE =
  "Hey! I'm Suman AI ✳ Ask me about services, pricing, timelines — or tap a topic below.";
