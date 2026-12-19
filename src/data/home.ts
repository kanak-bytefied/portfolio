export const HERO_STATUS = "Open for new projects";

export const HERO_PIPELINE = {
  title: "lead-pipeline",
  status: "Live",
  steps: [
    {
      id: "form",
      label: "Form submitted",
      detail: "A visitor asks about a booking system.",
    },
    {
      id: "read",
      label: "AI read it",
      detail: "Request summarised, intent: new project.",
    },
    {
      id: "score",
      label: "Lead scored",
      detail: "92 of 100. Budget and timing fit.",
    },
    {
      id: "crm",
      label: "Saved to CRM",
      detail: "Contact and deal created in HubSpot.",
    },
    {
      id: "reply",
      label: "Reply sent",
      detail: "Time slot emailed, team told on Slack.",
    },
  ],
  footer: {
    prefix: "Handled in",
    value: 4.2,
    unit: "s",
    suffix: "No human touched it.",
  },
} as const;

export const HERO_TERMINAL = {
  host: "suman@automation",
  scenarios: [
    {
      id: "lead",
      tab: "lead-pipeline",
      command: "run lead-pipeline --trigger form.submit",
      lines: [
        { step: "form.submit", text: "New lead: booking system for a clinic", ms: 500, status: "ok" },
        { step: "ai.read", text: "intent=new_project  budget=8-12k  timeline=6w", ms: 900, status: "ok" },
        { step: "ai.score", text: "92/100  qualified", ms: 700, status: "ok" },
        { step: "crm.upsert", text: "HubSpot deal 4821 created", ms: 800, status: "ok" },
        { step: "email.send", text: "Reply sent, slot offered: Tue 10:00", ms: 700, status: "ok" },
        { step: "slack.notify", text: "#sales notified with a summary", ms: 600, status: "ok" },
      ],
      result: { seconds: 4.2, summary: "6 steps done. 0 humans involved.", metric: "First response under 1 min" },
    },
    {
      id: "support",
      tab: "support-triage",
      command: "run support-triage --trigger email.in",
      lines: [
        { step: "email.in", text: "I want a refund for order 1042", ms: 400, status: "ok" },
        { step: "ai.classify", text: "topic=refund  urgency=medium", ms: 600, status: "ok" },
        { step: "docs.search", text: "refund policy, 2 articles matched", ms: 700, status: "ok" },
        { step: "ai.draft", text: "reply drafted  confidence=0.81", ms: 900, status: "ok" },
        { step: "review.gate", text: "risky topic, waiting for a person to approve", ms: 500, status: "wait" },
      ],
      result: { seconds: 3.1, summary: "Draft ready. A person approves before it is sent.", metric: "70% of replies drafted by AI" },
    },
    {
      id: "invoice",
      tab: "invoice-reader",
      command: "run invoice-reader --trigger mail.in",
      lines: [
        { step: "mail.in", text: "invoice_2217.pdf  supplier: Nordic Parts", ms: 500, status: "ok" },
        { step: "ai.extract", text: "total=EUR 1,284.00  due=2027-01-15", ms: 1200, status: "ok" },
        { step: "po.match", text: "matched purchase order PO-5530", ms: 900, status: "ok" },
        { step: "check.fields", text: "all fields valid", ms: 800, status: "ok" },
        { step: "books.post", text: "posted to accounting", ms: 600, status: "ok" },
      ],
      result: { seconds: 4.0, summary: "5 steps done. 0 humans involved.", metric: "4.2 s per invoice" },
    },
  ],
} as const;

export const HERO_TERMINAL_UI = {
  hostSuffix: ":~",
  prompt: "$",
  replay: "Replay",
  stepsSuffix: "steps",
  donePrefix: "done in",
  secondsSuffix: "s",
  offsetPrefix: "+",
  elapsedSuffix: "s",
  ok: "OK",
  wait: "WAIT",
  tabsLabel: "Automation examples",
  ariaPrefix: "Example automation run",
} as const;

export const SMARTER_AI_SECTION = {
  heading: "Smarter Design, Supercharged by AI",
  subtext:
    "From wireframes to launch, we blend AI tools with strategy to deliver faster, sharper, and data-led design results.",
  steps: [
    {
      title: "Discover & Strategy",
      produces: ["Discovery Report", "User Personas", "Content Hierarchy"],
    },
    {
      title: "Design",
      produces: ["Visual Direction", "UI Screens", "Design System"],
    },
    {
      title: "Build",
      produces: ["Codebase", "CMS Integration", "Component Docs"],
    },
    {
      title: "Optimise",
      produces: ["CRO Recommendations", "A/B Test Plan", "Launch Report"],
    },
  ],
  cta: {
    label: "Explore AI Capabilities",
    href: "/services",
  },
} as const;

export const WORK_SECTION = {
  index: "01",
  eyebrow: "Selected work",
  heading: "Selected work, with the story behind it",
  intro:
    "Four builds. Each card shows the problem, result and stack — open a case study for the full story.",
  linkLabel: "View all projects",
  linkHref: "/projects",
  liveProjectLabel: "Live project",
  readCaseStudyLabel: "Read case study",
  problemLabel: "Problem",
  disclaimer: "Demo projects and numbers. Swap in your real work.",
} as const;

export const HOME_FAQ_SECTION = {
  index: "09",
  eyebrow: "FAQ",
  heading: "FAQ",
} as const;

export const HOME_ABOUT_SECTION = {
  index: "08",
  eyebrow: "About",
  heading: "A developer who thinks like your operations team",
  body: "I design, code and deploy the whole thing: the website people see, the product behind the login and the automations that run at 3 a.m. One person who owns it from first call to launch day.",
  portraitSrc: "/images/suman.webp",
  portraitAlt: "Suman, full stack developer and AI automation engineer",
  moreLinkLabel: "More about me",
  moreLinkHref: "/about",
} as const;

/** Indices into FAQ (data/services.ts) shown on the home page. */
export const HOME_FAQ_INDICES = [1, 2, 4, 3] as const;

export const MARQUEE_WORDS = [
  "AI automation",
  "Full stack",
  "SaaS",
  "Websites",
  "Chatbots",
  "Integrations",
];

export const EXPERIENCE = [
  {
    when: "2025 to now",
    title: "AI automation and SaaS developer",
    text: "Agents, workflow pipelines and subscription products that remove the busywork for founders.",
  },
  {
    when: "2023 to 2025",
    title: "Full stack developer",
    text: "Next.js, Node and databases — business dashboards, stores and the first subscription products.",
  },
  {
    when: "2021 to 2023",
    title: "Freelance web developer",
    text: "Started with HTML, CSS and JavaScript, then landing pages, business sites and WordPress builds for local businesses — first paid clients.",
  },
];

export const CHART_YEARS = [2022, 2023, 2024, 2025, 2026];

/** [AI, SaaS, Web] per year */
export const CHART_DATA: number[][] = [
  [0, 0, 6],
  [0, 1, 9],
  [2, 2, 10],
  [6, 4, 7],
  [9, 6, 5],
];

export const COMPARISON: Array<[string, string, string, string]> = [
  ["Daily progress updates", "Every day", "When asked", "Weekly call"],
  ["AI and web from one person", "Yes", "Rarely", "Separate teams"],
  ["Who you talk to", "The builder", "The builder", "Account manager"],
  ["Fixed quote before start", "Yes", "Sometimes", "Yes, with markup"],
  ["Docs and handover", "Included", "Often skipped", "Extra cost"],
  ["Free fixes after launch", "30 days", "Varies", "Paid retainer"],
];

export const SERVICES_SECTION = {
  index: "03",
  eyebrow: "Services",
  heading: "My Services",
  subtext:
    "Six ways I can help — pick a card to see the full details.",
  linkLabel: "All services",
  linkHref: "/services",
} as const;

export const WHY_CLIENTS_SWITCH_SECTION = {
  index: "04",
  eyebrow: "Why me",
  heading: "Why clients switch to me",
  subtext:
    "One builder who owns it from first call to launch — no hand-offs, no surprises.",
  linkLabel: "How I work",
  linkHref: "/services#compare",
} as const;

export const WHY_CLIENTS_SWITCH: Array<{ label: string; answer: string }> = [
  {
    label: "My developer disappeared.",
    answer:
      "You get a written update every working day, even when the news is small.",
  },
  {
    label: "It broke after launch.",
    answer:
      "30 days of free fixes, plus docs so anyone can maintain it.",
  },
  {
    label: "The price kept growing.",
    answer:
      "Fixed scope and fixed quote before I write a line of code.",
  },
];

export const COMPARISON_SECTION = {
  heading: "How I compare",
  subtext: "Suman compared with a typical freelancer and an agency.",
} as const;

export const ENGAGEMENT_MODELS_SECTION = {
  index: "06",
  eyebrow: "Working together",
  heading: "How we can work together",
  subtext:
    "A fixed project with a set scope, a monthly partner for ongoing work, or a one-week sprint to test an idea.",
  linkLabel: "Compare in detail",
  linkHref: "/services#models",
} as const;

export const PROCESS_SECTION = {
  index: "05",
  eyebrow: "Process",
  heading: "How I build",
  subtext: "Fixed scope up front, live previews at every step.",
} as const;

export const TECH_TOOLS_SECTION = {
  index: "07",
  eyebrow: "Stack",
  heading: "Tools I build with",
  subtext: "The stack behind every project — chosen for speed, reliability and long-term maintainability.",
  linkLabel: "Full toolbox →",
  linkHref: "/about#toolbox",
} as const;

export const PROCESS_STEPS: Array<[string, string, string]> = [
  [
    "Discover",
    "Day 1 to 3",
    "A call, your current workflow and the one number that should improve.",
  ],
  [
    "Plan and design",
    "Week 1",
    "Scope, fixed quote, user flows and a clickable design you approve.",
  ],
  [
    "Build",
    "Week 2 onward",
    "Short cycles with a live preview link, so you test while I build.",
  ],
  [
    "Automate and test",
    "Before launch",
    "Connect the tools, break things on purpose, check speed and security.",
  ],
  [
    "Launch and support",
    "30 days",
    "Deploy, hand over docs and fix whatever real users find.",
  ],
];

export const REVIEWS_SECTION = {
  index: "02",
  eyebrow: "Client reviews",
  heading: "What clients say after launch",
  subtext:
    "Real client reviews after launch — featured reviews below.",
  linkLabel: "Read more reviews",
} as const;

export interface Review {
  quote: string;
  author: string;
  role: string;
  rating: number;
  featured?: boolean;
  company?: string;
  source?: string;
  avatarUrl?: string;
  // Optional proof fields — only rendered when present. Leave undefined
  // until real client company / screenshot values exist.
  screenshotUrl?: string;
}

export const REVIEWS: Review[] = [
  {
    quote:
      '"He turned three hours of daily admin into a button. My team thought it was a trick."',
    author: "Sample client",
    role: "agency owner",
    rating: 5,
    featured: true,
  },
  {
    quote:
      '"We saw a working version in week one. No surprises at the end, not even on the invoice."',
    author: "Sample client",
    role: "SaaS founder",
    rating: 5,
    featured: true,
  },
  {
    quote:
      '"The site is fast, sharp and we can edit it ourselves. That was all we wanted, and we got more."',
    author: "Sample client",
    role: "shop owner",
    rating: 5,
    featured: true,
  },
  {
    quote:
      '"Support replies used to take a day. Now the agent drafts them in a minute and my team just approves."',
    author: "Sample client",
    role: "support lead",
    rating: 5,
    featured: true,
  },
  {
    quote:
      '"Bookings stopped depending on phone calls. Clients pick a slot, we just show up ready."',
    author: "Sample client",
    role: "clinic owner",
    rating: 5,
    featured: true,
  },
  {
    quote:
      '"Invoices that took an afternoon now file themselves. The review queue is the only manual step left."',
    author: "Sample client",
    role: "operations manager",
    rating: 5,
    featured: true,
  },
  {
    quote:
      '"Orders come in from the website while we sleep. The kitchen screen ended the lost-ticket chaos."',
    author: "Sample client",
    role: "restaurant owner",
    rating: 5,
  },
  {
    quote:
      '"Live delivery updates killed the ‘where is my order?’ calls. Customers track it themselves now."',
    author: "Sample client",
    role: "delivery manager",
    rating: 5,
  },
  {
    quote:
      '"One person owned design, build and launch. Our dashboard went from spreadsheet mess to one calm screen."',
    author: "Sample client",
    role: "finance lead",
    rating: 5,
  },
  {
    quote:
      '"Staff find answers in seconds, with sources. Nobody digs through shared folders anymore."',
    author: "Sample client",
    role: "HR manager",
    rating: 5,
  },
  {
    quote:
      '"Enquiries get scored and followed up within a minute. We stopped losing weekend leads."',
    author: "Sample client",
    role: "sales director",
    rating: 5,
  },
  {
    quote:
      '"The store pages load instantly on phones. Checkout went from complaint topic to non-issue."',
    author: "Sample client",
    role: "e-commerce owner",
    rating: 5,
  },
];

export const TRACK_STATS = [
  { label: "Projects delivered", value: 780, suffix: "+", tail: "" },
  { label: "Years experience", value: 6, suffix: "+", tail: "" },
  { label: "Average rating", value: 5, suffix: "", tail: ".0" },
  { label: "Repeat clients", value: 98, suffix: "%", tail: "" },
] as const;
