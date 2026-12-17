export interface Service {
  id: string;
  name: string;
  short: string;
  headline: string;
  blurb: string;
  deliverables: string[];
  tags: string[];
  weeks: number;
  color: string;
  fg: string;
  visual: string[];
}

export const SERVICES: Service[] = [
  {
    id: "automation",
    name: "AI agents and automation",
    short: "Automation",
    blurb:
      "Chat agents, lead follow-up, inbox triage and reporting that runs without you.",
    headline: "Hand the repetitive work to software that does not forget.",
    deliverables: [
      "Workflow map of what to automate first",
      "Agents for leads, inbox and reports",
      "Human approval where mistakes are costly",
      "Run logs and failure alerts",
    ],
    tags: ["n8n", "Make", "OpenAI", "Claude"],
    weeks: 2,
    color: "var(--color-accent-soft)",
    fg: "#030719",
    visual: ["New email", "AI reads it", "Sheet updated", "Team notified"],
  },
  {
    id: "saas",
    name: "SaaS product development",
    short: "SaaS",
    blurb:
      "Sign-up, billing, roles and dashboards, taken from idea to paying users.",
    headline: "From idea to a product people can sign up for and pay.",
    deliverables: [
      "MVP scope you can actually launch",
      "Sign-up, roles and team accounts",
      "Subscription billing and invoices",
      "Admin dashboard and usage data",
    ],
    tags: ["Next.js", "Stripe", "Supabase", "Vercel"],
    weeks: 6,
    color: "#030719",
    fg: "var(--color-paper)",
    visual: ["Sign up", "Choose plan", "Pay", "Dashboard"],
  },
  {
    id: "fullstack",
    name: "Full stack web apps",
    short: "Web apps",
    blurb:
      "Custom portals, booking systems and internal tools with a clean API.",
    headline: "Custom portals and internal tools shaped around how you work.",
    deliverables: [
      "Database design and clean API",
      "Login and permissions",
      "Booking, order or record management",
      "Deployment and backups",
    ],
    tags: ["React", "Node", "PostgreSQL", "Docker"],
    weeks: 4,
    color: "var(--color-accent)",
    fg: "#030719",
    visual: ["Interface", "API", "Database", "Backups"],
  },
  {
    id: "websites",
    name: "Websites of any kind",
    short: "Websites",
    blurb:
      "Business sites, landing pages, portfolios and stores that load fast.",
    headline: "Fast, sharp sites that turn visitors into enquiries.",
    deliverables: [
      "Business, landing, portfolio or store",
      "Animation that supports the message",
      "Editable content without code",
      "Search and speed basics done right",
    ],
    tags: ["Next.js", "Tailwind", "GSAP", "WordPress"],
    weeks: 2,
    color: "var(--color-paper)",
    fg: "#030719",
    visual: ["Design", "Build", "Content", "Live"],
  },
  {
    id: "chatbot",
    name: "AI chatbots and RAG search",
    short: "Chatbots",
    blurb:
      "A bot that answers from your own documents and hands off to a human.",
    headline: "Answers from your own documents, day and night.",
    deliverables: [
      "Bot trained on your files and pages",
      "Website, WhatsApp or Messenger",
      "Hand-off to a person when unsure",
      "Question log to improve answers",
    ],
    tags: ["RAG", "Vector DB", "Claude", "WhatsApp"],
    weeks: 3,
    color: "var(--color-accent-soft)",
    fg: "#030719",
    visual: ["Question", "Search docs", "Answer", "Hand-off"],
  },
  {
    id: "integration",
    name: "API and CRM integration",
    short: "Integration",
    blurb:
      "Connect the tools you already pay for so nobody copies data by hand.",
    headline: "Make the tools you already pay for talk to each other.",
    deliverables: [
      "Two-way data sync",
      "Webhooks and scheduled jobs",
      "Clean-up of duplicate records",
      "Documentation for your team",
    ],
    tags: ["HubSpot", "Zapier", "Webhooks", "REST"],
    weeks: 1,
    color: "#030719",
    fg: "var(--color-paper)",
    visual: ["Website", "Webhook", "CRM", "Slack"],
  },
];

// Service id -> representative project screenshot slug in /work (home cards + nav mega-menu)
export const SERVICE_SHOT: Record<string, string> = {
  automation: "flowdesk",
  saas: "ledgerly",
  fullstack: "fleetmap",
  websites: "caferoute",
  chatbot: "docmind",
  integration: "leadpilot",
};

export const EXTRAS: Array<[string, number]> = [
  ["Payments", 1],
  ["User accounts", 1],
  ["Admin dashboard", 2],
  ["AI feature", 2],
  ["Custom design", 1],
];

export const MODELS: Array<{
  id: string;
  name: string;
  sub: string;
  points: string[];
  cls: string;
  badge?: string;
}> = [
  {
    id: "fixed-project",
    name: "Fixed project",
    sub: "One clear outcome",
    points: [
      "Written scope and quote",
      "Milestone payments",
      "30 days of free fixes",
    ],
    cls: "bg-panel",
  },
  {
    id: "monthly-partner",
    name: "Monthly partner",
    sub: "Ongoing build and automation",
    points: [
      "Priority hours each month",
      "New features and upkeep",
      "Pause or stop any month",
    ],
    cls: "bg-accent-soft",
    badge: "Ongoing work",
  },
  {
    id: "one-week-sprint",
    name: "One-week sprint",
    sub: "Test an idea quickly",
    points: [
      "One focused goal",
      "Working demo on day five",
      "Keep the code either way",
    ],
    cls: "bg-accent text-ink",
  },
];

export const FAQ: Array<[string, string]> = [
  [
    "Which service should I start with?",
    "Start with the task that costs you the most time or loses you the most leads. We find it on the first call.",
  ],
  [
    "Can you work on my existing website or app?",
    "Yes. I read the code first and tell you honestly whether to extend it or rebuild it.",
  ],
  [
    "Who owns the code and accounts?",
    "You do. Repositories, hosting and API keys are set up in your name.",
  ],
  [
    "What do AI tools cost to run?",
    "You pay the providers directly for usage. I estimate it before we build and set spending limits.",
  ],
  [
    "How do payments work?",
    "Projects are split into milestones, so you pay as working parts are delivered.",
  ],
];

export const FLOW_SIM: Array<[string, string, string]> = [
  ["Form sent", "Website", "A visitor asks about a booking system."],
  ["AI reads it", "Claude", "The request is read and summarised."],
  ["Lead scored", "92 of 100", "Budget and timing look like a good fit."],
  ["Saved to CRM", "HubSpot", "A contact and deal are created."],
  ["Reply sent", "Email", "The visitor gets a time slot to book a call."],
  ["Team told", "Slack", "Sales sees the lead with the summary."],
];


