import extended from "./cases.extended.json";

export type Category = "AI" | "SaaS" | "Web app" | "Website";

export interface Phase {
  name: string;
  when: string;
  text: string;
}
export interface Metric {
  label: string;
  value: string;
  suffix: string;
  before: string;
  after: string;
  beforePct: string;
  afterPct: string;
}
export interface CaseStudy {
  slug: string;
  name: string;
  category: Category;
  type: string;
  year: number;
  summary: string;
  problem: string;
  built: string;
  resultNumber: string;
  resultLabel: string;
  stack: string[];
  // Optional live URL. Leave undefined until a real project URL exists;
  // the "Live project" button is only rendered when this is set.
  liveUrl?: string;
  timeline: string;
  role: string;
  headline: string;
  brief: string;
  builtLong: string;
  flowNodes: string[];
  features: string[];
  phases: Phase[];
  metrics: Metric[];
  lesson: string;
  heroArt: string;
  buildArt: string;
  // home work-card presentation
  color: string;
  fg: string;
  mockKind: "chat" | "chart" | "shop" | "flow";
}

interface Ext {
  slug: string;
  name: string;
  meta: Record<string, string>;
  headline: string;
  brief: string;
  builtLong: string;
  flowNodes: string[];
  stack: string[];
  features: string[];
  phases: Phase[];
  metrics: Metric[];
  lesson: string;
  arts: string[];
}

const extBySlug = new Map<string, Ext>(
  (extended as Ext[]).map((c) => [c.slug, c]),
);

// Base records from reference/suman-projects.html `P` array (canonical order = prev/next order)
const BASE: Array<
  Omit<
    CaseStudy,
    | "timeline"
    | "role"
    | "headline"
    | "brief"
    | "builtLong"
    | "flowNodes"
    | "features"
    | "phases"
    | "metrics"
    | "lesson"
    | "heroArt"
    | "buildArt"
  >
> = [
  {
    slug: "flowdesk",
    name: "FlowDesk",
    category: "AI",
    type: "AI support automation",
    year: 2026,
    summary: "An agent that reads, sorts and drafts replies.",
    problem: "Half of each day went on the same questions.",
    built:
      "Document search, confidence scoring and human approval for risky replies.",
    resultNumber: "70%",
    resultLabel: "replies drafted by AI",
    stack: ["Claude", "n8n", "Next.js"],
    color: "var(--color-accent-soft)",
    fg: "#030719",
    mockKind: "chat",
  },
  {
    slug: "ledgerly",
    name: "Ledgerly",
    category: "SaaS",
    type: "Subscription billing platform",
    year: 2026,
    summary: "Invoices, plans and revenue on one calm screen.",
    problem: "Renewals were tracked in spreadsheets and missed.",
    built: "Multi-tenant app with billing, roles and reminders.",
    resultNumber: "3x",
    resultLabel: "faster month close",
    stack: ["Next.js", "Stripe", "PostgreSQL"],
    color: "#030719",
    fg: "var(--color-paper)",
    mockKind: "chart",
  },
  {
    slug: "caferoute",
    name: "CafeRoute",
    category: "Website",
    type: "Cafe ordering website",
    year: 2025,
    summary: "Mobile first ordering for a cafe chain.",
    problem: "Phone orders were lost at rush hour.",
    built: "Online menu, pickup times, payment and a kitchen screen.",
    resultNumber: "+38%",
    resultLabel: "online orders",
    stack: ["Next.js", "Tailwind", "Stripe"],
    color: "var(--color-accent)",
    fg: "#030719",
    mockKind: "shop",
  },
  {
    slug: "leadpilot",
    name: "LeadPilot",
    category: "AI",
    type: "CRM automation",
    year: 2026,
    summary: "Every lead scored and followed up within a minute.",
    problem: "Leads waited a day for a first reply.",
    built: "Webhooks, enrichment and a scoring workflow tied to the CRM.",
    resultNumber: "<1 min",
    resultLabel: "first response",
    stack: ["Make", "HubSpot", "OpenAI"],
    color: "var(--color-paper)",
    fg: "#030719",
    mockKind: "flow",
  },
  {
    slug: "medibook",
    name: "Medibook",
    category: "Web app",
    type: "Clinic appointment system",
    year: 2025,
    summary: "Patients book a real time slot without calling.",
    problem: "Reception spent mornings on the phone.",
    built: "Doctor schedules, booking, reminders and an admin panel.",
    resultNumber: "âˆ’45%",
    resultLabel: "booking calls",
    stack: ["React", "Node", "PostgreSQL"],
    color: "var(--color-accent-soft)",
    fg: "#030719",
    mockKind: "chat",
  },
  {
    slug: "docmind",
    name: "DocMind",
    category: "AI",
    type: "Document question answering",
    year: 2026,
    summary: "Staff ask questions and get answers with sources.",
    problem: "Policies were buried across hundreds of pages.",
    built: "Search over company files with cited answers and access rules.",
    resultNumber: "8 sec",
    resultLabel: "to find a policy",
    stack: ["RAG", "Claude", "Supabase"],
    color: "#030719",
    fg: "var(--color-paper)",
    mockKind: "chart",
  },
  {
    slug: "threadline",
    name: "Threadline",
    category: "Website",
    type: "Fashion online store",
    year: 2024,
    summary: "An editorial store that still checks out fast.",
    problem: "The old shop was slow on phones.",
    built: "New storefront, filters, lookbook pages and a lighter checkout.",
    resultNumber: "1.4 s",
    resultLabel: "mobile load",
    stack: ["Next.js", "Shopify", "GSAP"],
    color: "var(--color-accent)",
    fg: "#030719",
    mockKind: "shop",
  },
  {
    slug: "fleetmap",
    name: "FleetMap",
    category: "Web app",
    type: "Delivery tracking dashboard",
    year: 2025,
    summary: "Live vehicle positions and arrival estimates.",
    problem: "Dispatchers phoned drivers to ask where they were.",
    built: "Live map, status list, delay alerts and trip history.",
    resultNumber: "âˆ’60%",
    resultLabel: "check-in calls",
    stack: ["React", "Node", "WebSocket"],
    color: "var(--color-paper)",
    fg: "#030719",
    mockKind: "flow",
  },
  {
    slug: "skillnest",
    name: "SkillNest",
    category: "SaaS",
    type: "Online learning platform",
    year: 2024,
    summary: "Courses, progress and subscriptions in one place.",
    problem: "Lessons were shared as loose video links.",
    built: "Course player, progress tracking, quizzes and monthly plans.",
    resultNumber: "2,400",
    resultLabel: "learners onboarded",
    stack: ["Next.js", "Supabase", "Stripe"],
    color: "var(--color-accent-soft)",
    fg: "#030719",
    mockKind: "chart",
  },
  {
    slug: "tablehaus",
    name: "Table Haus",
    category: "Website",
    type: "Restaurant website and booking",
    year: 2023,
    summary: "A warm, loud site that fills tables.",
    problem: "Guests could not see the menu or reserve online.",
    built: "Story led pages, live menu and table booking.",
    resultNumber: "+52%",
    resultLabel: "online reservations",
    stack: ["WordPress", "PHP", "GSAP"],
    color: "var(--color-accent)",
    fg: "#030719",
    mockKind: "shop",
  },
  {
    slug: "invoiceiq",
    name: "InvoiceIQ",
    category: "AI",
    type: "Invoice reading automation",
    year: 2025,
    summary: "Reads supplier invoices and files them.",
    problem: "Two people typed invoices into accounting.",
    built: "Extraction, matching against orders and a review queue.",
    resultNumber: "4.2 sec",
    resultLabel: "per invoice",
    stack: ["Python", "Claude", "n8n"],
    color: "#030719",
    fg: "var(--color-paper)",
    mockKind: "flow",
  },
  {
    slug: "nestora",
    name: "Nestora",
    category: "Web app",
    type: "Property listing portal",
    year: 2024,
    summary: "Search homes by area, size and budget.",
    problem: "Agents kept listings in chat groups.",
    built: "Listings, map search, agent dashboard and enquiries.",
    resultNumber: "86",
    resultLabel: "live listings",
    stack: ["Next.js", "PostgreSQL", "Maps API"],
    color: "var(--color-paper)",
    fg: "#030719",
    mockKind: "chat",
  },
];

export const CASES: CaseStudy[] = BASE.map((b) => {
  const e = extBySlug.get(b.slug);
  if (!e) throw new Error(`Missing extended data for ${b.slug}`);
  return {
    ...b,
    timeline: e.meta["Timeline"] ?? "",
    role: e.meta["My role"] ?? "Design and full build",
    headline: e.headline,
    brief: e.brief,
    builtLong: e.builtLong,
    flowNodes: e.flowNodes,
    features: e.features,
    phases: e.phases,
    metrics: e.metrics.map((m) => ({
      ...m,
      suffix: m.suffix.replace(/,$/, ""),
    })),
    lesson: e.lesson,
    heroArt: e.arts[0] ?? "discs",
    buildArt: e.arts[1] ?? "plus",
  };
});

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
export const CASE_CATEGORIES: Array<"All" | Category> = [
  "All",
  "AI",
  "SaaS",
  "Web app",
  "Website",
];
export const HOME_WORK = CASES.filter((c) =>
  ["flowdesk", "ledgerly", "caferoute", "leadpilot"].includes(c.slug),
);

