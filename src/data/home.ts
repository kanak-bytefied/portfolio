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

export const WORK_SHOWCASE_SECTION = {
  heading: "Products that already run on their own.",
  subtext:
    "Four recent builds. Pick one to see how it works and what it changed.",
} as const;

export interface WorkProductResult {
  n: number;
  pre?: string;
  suf?: string;
  dec?: number;
  label: string;
}

export interface WorkProduct {
  name: string;
  cat: string;
  year: string;
  mock: "chat" | "chart" | "shop" | "flow";
  url: string;
  ind: string;
  time: string;
  scope: string;
  result: WorkProductResult;
  short: string;
  problem: string;
  stack: string[];
  quote: string;
  by: string;
}

export const WORK_PRODUCTS: WorkProduct[] = [
  {
    name: "AI Support Agent",
    cat: "AI agent",
    year: "2025",
    mock: "chat",
    url: "support.lumenhome.co",
    ind: "E-commerce",
    time: "5 weeks",
    scope: "AI agent + inbox",
    result: {
      n: 72,
      suf: "%",
      label: "tickets resolved automatically",
    },
    short: "72%",
    problem:
      "A growing home store answered 300 support emails a day by hand. Replies took hours and the team was stuck on the same five questions.",
    stack: ["OpenAI", "Node.js", "Zendesk API", "PostgreSQL"],
    quote: "Our team only handles the tricky tickets now.",
    by: "Head of Support, Lumen Home",
  },
  {
    name: "Finance SaaS Dashboard",
    cat: "SaaS",
    year: "2025",
    mock: "chart",
    url: "app.brightpath.finance",
    ind: "Fintech",
    time: "9 weeks",
    scope: "SaaS + Stripe data",
    result: { n: 3, suf: "×", label: "faster monthly reporting" },
    short: "3×",
    problem:
      "The founders rebuilt the same revenue report in spreadsheets every week, pulling numbers from Stripe, the bank and the CRM.",
    stack: ["Next.js", "Supabase", "Stripe API", "Tailwind"],
    quote: "What took me a day now takes one click.",
    by: "COO, Brightpath Finance",
  },
  {
    name: "Online Shop",
    cat: "E-commerce",
    year: "2024",
    mock: "shop",
    url: "shop.kinetikgear.com",
    ind: "Sports retail",
    time: "3 weeks",
    scope: "Checkout rebuild",
    result: { n: 41, pre: "+", suf: "%", label: "checkout conversion" },
    short: "+41%",
    problem:
      "Buyers dropped off at a slow, five-step checkout on mobile. Most visits came from phones.",
    stack: ["Shopify", "Liquid", "Klaviyo", "GA4"],
    quote: "The site finally feels fast on a phone.",
    by: "E-commerce manager, Kinetik Gear",
  },
  {
    name: "Lead Automation",
    cat: "Automation",
    year: "2026",
    mock: "flow",
    url: "flows.northwindrealty.com",
    ind: "Real estate",
    time: "2 weeks",
    scope: "Lead routing + AI",
    result: {
      n: 4.2,
      dec: 1,
      suf: " s",
      label: "average lead response",
    },
    short: "4.2 s",
    problem:
      "Inbound leads waited half a day for a first reply, and the hottest ones went cold before sales called.",
    stack: ["n8n", "OpenAI", "HubSpot", "Slack"],
    quote: "Every lead hears from us before they close the tab.",
    by: "Founder, Northwind Realty",
  },
];

export const HOME_FAQ_SECTION = {
  index: "09",
  eyebrow: "FAQ",
  heading: "FAQ",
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

export const SERVICES_SHOWCASE_SECTION = {
  heading: "What I can build for you.",
  subtext:
    "Six things I build most. Each one ships with a fixed scope, a clear timeline and a person you can message.",
  linkLabel: "All services",
  linkHref: "/services",
} as const;

export type ServicesShowcaseVisual =
  | "chat"
  | "chart"
  | "browser"
  | "flow"
  | "api"
  | "uptime";

export interface ServicesShowcaseCard {
  visual: ServicesShowcaseVisual;
  title: string;
  time: string;
  blurb: string;
  tags: string;
  metricLabel?: string;
  metricValue?: string;
  metricTag?: string;
  bars?: number[];
}

/** Home services cards (reference section 5.5), one animated visual per card. */
export const SERVICES_SHOWCASE_CARDS: ServicesShowcaseCard[] = [
  {
    visual: "chat",
    title: "AI Agents",
    time: "2–4 weeks",
    blurb:
      "Agents that read, decide and act inside your tools, with a person approving what matters.",
    tags: "Support agents · Sales assistants · Ops copilots",
  },
  {
    visual: "chart",
    title: "SaaS Development",
    time: "6–10 weeks",
    blurb:
      "Web apps from first login to billing, built on Next.js, Postgres and Stripe.",
    tags: "MVPs · Dashboards · Billing and roles",
    metricLabel: "Monthly revenue",
    metricValue: "$48.2k",
    metricTag: "+18%",
    bars: [38, 52, 45, 61, 57, 72, 84, 100],
  },
  {
    visual: "browser",
    title: "Websites & shops",
    time: "1–3 weeks",
    blurb: "Fast sites and online shops that turn visitors into buyers.",
    tags: "Next.js · Shopify · WordPress",
  },
  {
    visual: "flow",
    title: "Automation",
    time: "1–2 weeks",
    blurb: "Connect your apps so orders, leads and reports move on their own.",
    tags: "n8n · Make · Zapier",
  },
  {
    visual: "api",
    title: "API Integrations",
    time: "1–2 weeks",
    blurb: "Make your CRM, payments and tools share the same data.",
    tags: "CRMs · Payments · Webhooks",
  },
  {
    visual: "uptime",
    title: "Maintenance",
    time: "Monthly",
    blurb: "Updates, fixes and new features every month, with a short report.",
    tags: "Uptime · Security · Small features",
    metricLabel: "Uptime, last 30 days",
    metricValue: "99.98%",
    metricTag: "Backups daily",
  },
];

export const WHY_CLIENTS_SWITCH_SECTION = {
  index: "04",
  eyebrow: "Why me",
  heading: "Why clients switch to me",
  subtext:
    "One builder who owns it from first call to launch — no hand-offs, no surprises.",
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
  heading: "Pick how we work together.",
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

export const TRACK_TRUSTED_LABEL =
  "Trusted by teams in the US, Europe and Australia";export const TRACK_LOGOS = [
  "6885ee08f5f493b2bb9e7f1e_Logo_medease_mono.svg",
  "6885ee4528e1e50ce73cec96_Logo_3asafeer_mono.svg",
  "6885ee66114ee66a929deac9_Logo_affine_mono.svg",
  "6885ee8c69e8f4233a577999_Logo_akijship_mono.svg",
  "6885ee9e7ebe3a3c0e3a331c_Logo_akij_mono.svg",
  "6885eeb809370b706fb8e60d_Logo_alpine_mono.svg",
  "6885eece6aa97547b732fdf2_Logo_axiata_mono.svg",
  "6885eee107ee412b3af204cf_Logo_Bizphix_mono.svg",
  "6885eef1a76e2babd6efc174_Logo_Buttercup_mono.svg",
  "6885ef0413f8918ac5356de1_Logo_carbobon_mono.svg",
  "6885ef13617c539ba8a284f4_Logo_carnesia_mono.svg",
  "6885ef283a1bcb89be6747e7_Logo_compaies_mono.svg",
  "6885ef3df74b709059457346_Logo_cpg_mono.svg",
  "6885ef50dfdca9f9140b8bf1_Logo_crantech_mono.svg",
  "6885ef82c4a168e60b47911d_Logo_CRE Guard_mono.svg",
  "6885ef94ab9e4ca1123be230_Logo_Dlicio_mono.svg",
  "6885efa747ec9f1d1564f668_Logo_docuseal_mono.svg",
  "6885efb8de6485b41ef30512_Logo_edvive_mono.svg",
  "6885efcf7840077b72111115_Logo_farasha_mono.svg",
  "6885efde40d2b35d3d22dea0_Logo_fitmate_mono.svg",
  "6885effb87ea8f930b980cad_Logo_Gainsty_mono.svg",
  "6885f01211f8986a34f542d8_Logo_grow_mono.svg",
  "6885f03409370b706fb922c8_Logo_Guardian_mono.svg",
  "6885f045523f0b94ba432e42_Logo_heyluna_mono.svg",
  "6885f0546756b58458d71b9b_Logo_IPDC_mono.svg",
  "6885f06558e5a5df0fbefdde_Logo_khanit_mono.svg",
  "6885f07d9c093fad609a26bb_Logo_klasio_mono.svg",
  "6885f091d389d8df99129c17_Logo_leklub_mono.svg",
  "6885f0a19297eaa439b36a54_Logo_lendiview_mono.svg",
  "6885f0c4d6d77ef939024a24_Logo_liberatelabs_mono.svg",
  "6885f0d458e5a5df0fbf1790_Logo_likely_mono.svg",
  "6885f0e8feb06d3d996d79c3_Logo_Memorybox_mono.svg",
  "6885f10530ade15b8f215893_Logo_onethread_mono.svg",
  "6885f12d87ea8f930b98389b_Logo_rabfy_mono.svg",
  "6885f13ec2ad5470f81a0156_Logo_ontik_mono.svg",
  "6885f14fe135439678c205c4_Logo_ostad_mono.svg",
  "6885f15d6e8226dcdd42841f_Logo_oter_mono.svg",
  "6885f16d40ff0915c93957cd_Logo_pepsi_mono.svg",
  "6885f17caf72390465b4e033_Logo_PF_mono.svg",
  "6885f18ddddd13f9898fa4a1_Logo_Sift_mono.svg",
  "6885f19c8b03c8659ce41c98_Logo_skillophy_mono.svg",
  "6885f1aadb3edb2617313123_Logo_telenor_mono.svg",
  "6885f1b6efcab4b193f09f5c_Logo_tempo_mono.svg",
  "6885f1c594a1ec8ca506cd37_Logo_triply_mono.svg",
  "6885f1d2a43bb3fbe72ee40c_Logo_viber_mono.svg",
  "6885f1e4306e3894a1466064_Logo_ways_mono.svg",
  "6885f1f680fdbf02fa0eae57_Logo_Y Combinator_mono.svg",
  "6885f2004933c2b4d513d932_Logo_yenex_mono.svg",
  "6886538a81d84aaf47e5386d_Logo_Addisoft_mono.svg",
  "6886539e25b283ac0614549d_Logo_Banglashikhi_mono.svg",
  "688653afacecba76738e739f_Logo_Homerun_mono.svg",
  "688653bf4f47ca91cf09762b_Logo_Sitewise_mono.svg",
  "688656b4cb56ce5a1e817819_Logo_Relaxy_mono.svg",
  "68a091859ea0add1f56a3a99_Logo_zantrik_mono.svg",
  "68a091c01ddc2dc9b5c6004d_Logo_Backpack_mono.svg",
  "68a091feeaa832d6e633b930_Logo_Goldman Sachs_mono.svg",
  "68db9056e42ba9fd6c172833_Logo_Clarity_mono.svg",
  "68dcdfc38248b93d8a3fe1ed_Logo_Esdiac_mono.svg",
  "68dcdff13a553e58f8303e64_Logo_Learndojo_mono.svg",
  "68dce04f1cc66d075bc201c7_Logo_Vocai_mono.svg",
  "68dce06d6d2fe778ba755c28_Logo_Plentypay_mono.svg",
  "68deba780a85b7d26245ce16_Logo_Aike_mono.svg",
  "69720678ee0f40386f6b4992_Logo_Fraus_mono.svg",
  "697b6e3416493b65e726d165_Logo_Coinpulse_ mono.svg",
  "699edc572d2132bc29e673b6_Logo_Wefi_ mono.svg",
  "699edc87359d20b3995f03cc_Logo_FMS_ mono.svg",
  "69e8da7044354a424b483801_Logo_Salesgo_ mono.svg",
  "6a2a85c1739fe7aab067997f_Logo_Externalit_ mono.svg",
  "6a2a85e71b1908e75d278368_Logo_Goodgenes_ mono.svg",
  "6a687e7c689a211b67f30e84_Logo_Nurvia_mono.svg",
  "6a8412eab002f467b8ae3609_Logo_Tatlist_ mono.svg",
] as const;

export const TRUSTED_BY_SECTION = {
  heading: "Trusted by 200+ of the world's top brands",
} as const;

/** Row 1 of the reference logo marquee (left-scrolling, 44 partners). */
export const TRUSTED_BY_ROW_1 = [
  "6885efb8de6485b41ef30512_Logo_edvive_mono.svg",
  "6885f091d389d8df99129c17_Logo_leklub_mono.svg",
  "6885f0a19297eaa439b36a54_Logo_lendiview_mono.svg",
  "6885f0d458e5a5df0fbf1790_Logo_likely_mono.svg",
  "6885f0e8feb06d3d996d79c3_Logo_Memorybox_mono.svg",
  "6885f10530ade15b8f215893_Logo_onethread_mono.svg",
  "6885f12d87ea8f930b98389b_Logo_rabfy_mono.svg",
  "6885f13ec2ad5470f81a0156_Logo_ontik_mono.svg",
  "6885f14fe135439678c205c4_Logo_ostad_mono.svg",
  "6885f15d6e8226dcdd42841f_Logo_oter_mono.svg",
  "6885f18ddddd13f9898fa4a1_Logo_Sift_mono.svg",
  "6885f19c8b03c8659ce41c98_Logo_skillophy_mono.svg",
  "6885f1b6efcab4b193f09f5c_Logo_tempo_mono.svg",
  "6885f1c594a1ec8ca506cd37_Logo_triply_mono.svg",
  "6885f1e4306e3894a1466064_Logo_ways_mono.svg",
  "6885f1f680fdbf02fa0eae57_Logo_Y Combinator_mono.svg",
  "6885f2004933c2b4d513d932_Logo_yenex_mono.svg",
  "68a091859ea0add1f56a3a99_Logo_zantrik_mono.svg",
  "6886538a81d84aaf47e5386d_Logo_Addisoft_mono.svg",
  "6886539e25b283ac0614549d_Logo_Banglashikhi_mono.svg",
  "688656b4cb56ce5a1e817819_Logo_Relaxy_mono.svg",
  "68a091c01ddc2dc9b5c6004d_Logo_Backpack_mono.svg",
  "68a091feeaa832d6e633b930_Logo_Goldman Sachs_mono.svg",
  "68db9056e42ba9fd6c172833_Logo_Clarity_mono.svg",
  "68dcdfc38248b93d8a3fe1ed_Logo_Esdiac_mono.svg",
  "68dcdff13a553e58f8303e64_Logo_Learndojo_mono.svg",
  "68dce04f1cc66d075bc201c7_Logo_Vocai_mono.svg",
  "68dce06d6d2fe778ba755c28_Logo_Plentypay_mono.svg",
  "68deba780a85b7d26245ce16_Logo_Aike_mono.svg",
  "69720678ee0f40386f6b4992_Logo_Fraus_mono.svg",
  "697b6e3416493b65e726d165_Logo_Coinpulse_ mono.svg",
  "699edc572d2132bc29e673b6_Logo_Wefi_ mono.svg",
  "699edc87359d20b3995f03cc_Logo_FMS_ mono.svg",
  "69e8da7044354a424b483801_Logo_Salesgo_ mono.svg",
  "6a2a85c1739fe7aab067997f_Logo_Externalit_ mono.svg",
  "6a8412eab002f467b8ae3609_Logo_Tatlist_ mono.svg",
  "688653bf4f47ca91cf09762b_Logo_Sitewise_mono.svg",
  "688653afacecba76738e739f_Logo_Homerun_mono.svg",
  "6885f1d2a43bb3fbe72ee40c_Logo_viber_mono.svg",
  "6885f17caf72390465b4e033_Logo_PF_mono.svg",
  "6885f16d40ff0915c93957cd_Logo_pepsi_mono.svg",
  "6a2a85e71b1908e75d278368_Logo_Goodgenes_ mono.svg",
  "6885f0c4d6d77ef939024a24_Logo_liberatelabs_mono.svg",
  "6a687e7c689a211b67f30e84_Logo_Nurvia_mono.svg",
] as const;

/** Row 2 of the reference logo marquee (right-scrolling, 7 partners). */
export const TRUSTED_BY_ROW_2 = [
  "6885f07d9c093fad609a26bb_Logo_klasio_mono.svg",
  "6885ee66114ee66a929deac9_Logo_affine_mono.svg",
  "6885f1aadb3edb2617313123_Logo_telenor_mono.svg",
  "6885eece6aa97547b732fdf2_Logo_axiata_mono.svg",
  "6885f03409370b706fb922c8_Logo_Guardian_mono.svg",
  "6885ef50dfdca9f9140b8bf1_Logo_crantech_mono.svg",
  "6885ef82c4a168e60b47911d_Logo_CRE Guard_mono.svg",
] as const;

export const WORK_REVIEWS = [
  {
    q: "We used to answer leads the next morning. Now every form gets a reply in seconds, and booked calls went up by a third in the first month.",
    n: "Daniel R.",
    r: "Founder",
    c: "Northwind Realty",
    s: "Upwork",
  },
  {
    q: "Our support agent handles most order questions on its own and hands the tricky ones to us. Replies went from hours to minutes.",
    n: "Priya S.",
    r: "Head of Support",
    c: "Lumen Home",
    s: "Fiverr",
  },
  {
    q: "He rebuilt our checkout in two weeks. Mobile sales are up and the site finally feels fast.",
    n: "Marco B.",
    r: "E-commerce manager",
    c: "Kinetik Gear",
    s: "Upwork",
  },
  {
    q: "Clear weekly updates, no surprises on the invoice, and a dashboard that does in seconds what took me a day.",
    n: "Hannah L.",
    r: "COO",
    c: "Brightpath Finance",
    s: "Upwork",
  },
  {
    q: "He connected our CRM, Stripe and Slack so nothing slips through. It just runs in the background.",
    n: "Omar K.",
    r: "Operations lead",
    c: "Halcyon Studio",
    s: "Fiverr",
  },
  {
    q: "Our third project together. Fast replies, clean code, and he tells you when an idea will not work.",
    n: "Sarah M.",
    r: "Product owner",
    c: "Acme Labs",
    s: "Fiverr",
  },
  {
    q: "The audit alone paid for itself. We fixed the top three issues and our pages now load twice as fast.",
    n: "Lena V.",
    r: "Marketing lead",
    c: "Fernway",
    s: "Upwork",
  },
  {
    q: "Our booking flow used to break every month. Since the rebuild it has run without a single outage.",
    n: "James T.",
    r: "Owner",
    c: "Arcadia Travel",
    s: "Fiverr",
  },
  {
    q: "He turned a messy spreadsheet process into a small internal app our whole team actually likes using.",
    n: "Aisha N.",
    r: "Operations manager",
    c: "Nimbus HR",
    s: "Upwork",
  },
  {
    q: "Quick to understand the business side, not just the code. It felt like having a technical co-founder.",
    n: "Tom W.",
    r: "Founder",
    c: "Orbitly",
    s: "Fiverr",
  },
] as const;

export const INDUSTRY_SECTION = {
  eyebrow: "Industry Wins",
  ctaLabel: "See All Projects",
  ctaHref: "/projects",
} as const;

export interface IndustryStat {
  label: string;
  value: string;
}

export interface IndustryCard {
  variant: "is-yellow" | "is-blue" | "is-green" | "is-red" | "is-last";
  industry: string;
  title: string;
  description: string;
  stats: IndustryStat[];
  authorName: string;
  authorRole: string;
  href: string;
  imageSrc: string;
  imageSrcSet: string;
  imageAlt: string;
  avatarSrc: string;
  avatarAlt: string;
}

export const INDUSTRY_CARDS: IndustryCard[] = [
  {
    variant: "is-yellow",
    industry: "FMCG",
    title: "Brand Identity Design That Tells Stories",
    description:
      "A playful identity system gave every flavor its own lovable personality while keeping the entire candy family instantly recognizable together.",
    stats: [
      { label: "Scope", value: "Branding" },
      { label: "Duration", value: "3 Months" },
    ],
    authorName: "Sophie Lindqvist",
    authorRole: "Gummiz CMO",
    href: "https://www.designmonks.co/projects/gummiz-playful-visual-identity-packaging-design",
    imageSrc: "/industry/gummiz.avif",
    imageSrcSet: "/industry/gummiz-500.avif 500w, /industry/gummiz.avif 582w",
    imageAlt: "Kids holding Gummiz snack packs under blue sky, brand design project",
    avatarSrc: "/industry/sophie.avif",
    avatarAlt: "Smiling client headshot on light blue background",
  },
  {
    variant: "is-blue",
    industry: "FinTech",
    title: "The Friendlier Side of Finance",
    description:
      "Built to simplify personal finance, the finance app combines saving, investing, and global transfers into one clear and intuitive experience.",
    stats: [
      { label: "Scope", value: "Mobile App Design" },
      { label: "Duration", value: "6 Months" },
    ],
    authorName: "Kunle Adetayo",
    authorRole: "Plenty Pay CEO",
    href: "https://www.designmonks.co/projects/plenty-pay-redefining-smart-personal-finance",
    imageSrc: "/industry/plenty-pay.avif",
    imageSrcSet: "/industry/plenty-pay-500.avif 500w, /industry/plenty-pay.avif 582w",
    imageAlt: "Banking mobile app on phone held over grass and flowers",
    avatarSrc: "/industry/kunle.avif",
    avatarAlt: "Client headshot in pink shirt and tie",
  },
  {
    variant: "is-green",
    industry: "EdTech",
    title: "Learning Platform That Never Feels Heavy",
    description:
      "A smarter learning platform brings live classes, recorded lessons, and personalized learning together in one engaging experience.",
    stats: [
      { label: "Scope", value: "Web App Design" },
      { label: "Duration", value: "4 Months" },
    ],
    authorName: "Golam Rabby",
    authorRole: "Founder, Skillophy",
    href: "https://www.designmonks.co/projects/skillophy-smarter-learning-experience",
    imageSrc: "/industry/skillophy.avif",
    imageSrcSet: "/industry/skillophy-500.avif 500w, /industry/skillophy.avif 582w",
    imageAlt:
      "Education platform website on tablet with Explore Endless Education Anytime headline",
    avatarSrc: "/industry/golam.avif",
    avatarAlt: "Smiling client headshot in orange shirt",
  },
  {
    variant: "is-red",
    industry: "Booking Platform",
    title: "A Travel Platform That Books Smiles",
    description:
      "Everything travelers need comes together in one platform that simply makes trip planning, booking, & personalized recommendations feel effortless.",
    stats: [
      { label: "Scope", value: "Web App Design" },
      { label: "Duration", value: "3 Months" },
    ],
    authorName: "Shuvo Al Faruque",
    authorRole: "Triply CEO",
    href: "https://www.designmonks.co/projects/triply-plan-book-travel",
    imageSrc: "/industry/triply.avif",
    imageSrcSet: "/industry/triply-500.avif 500w, /industry/triply.avif 582w",
    imageAlt: "Travel booking website on tablet held at the beach",
    avatarSrc: "/industry/shuvo.avif",
    avatarAlt: "Client headshot wearing glasses and red shirt",
  },
  {
    variant: "is-last",
    industry: "Fitness",
    title: "A Smarter Way to Sweat",
    description:
      "Finding the right gym, booking classes, and tracking fitness goals now feel like one smooth journey instead of separate everyday tasks.",
    stats: [
      { label: "Revenue", value: "Mobile App Design" },
      { label: "Saving", value: "4 Months" },
    ],
    authorName: "Daniel Wight",
    authorRole: "Fitmate CEO",
    href: "https://www.designmonks.co/projects/enhancing-fitness-for-australians",
    imageSrc: "/industry/fitmate.avif",
    imageSrcSet: "/industry/fitmate-500.avif 500w, /industry/fitmate.avif 582w",
    imageAlt: "Fitmate fitness app shown on phone held in hands",
    avatarSrc: "/industry/daniel.avif",
    avatarAlt: "Client headshot in black cap and t-shirt",
  },
];

export type ComparePlatform =
  | "monks"
  | "team"
  | "agency"
  | "freelancer"
  | "tools";

export interface CompareRow {
  platform: string;
  description: string;
  icon: ComparePlatform;
  /** Speed, Flexibility, Quality, Scalability, Affordability. */
  features: readonly [boolean, boolean, boolean, boolean, boolean];
  /** Matches the reference's .text-color-secondary wrapper on all but one row. */
  mutedDescription: boolean;
  featured?: boolean;
}

export const COMPARE_SECTION = {
  tag: "Why Choose Us",
  columns: [
    "Platform",
    "Speed",
    "Flexibility",
    "Quality",
    "Scalability",
    "Affordability",
  ],
} as const;

/** Copy, feature marks and description tones from the DesignMonks comparison table. */
export const COMPARE_ROWS: CompareRow[] = [
  {
    platform: "Design Monks",
    description:
      "Expert-driven & committed to higher quality. Get effective result & full support without hiring in-house employees",
    icon: "monks",
    features: [true, true, true, true, true],
    mutedDescription: true,
    featured: true,
  },
  {
    platform: "In House Team",
    description:
      "A full-time designer may ensure brand consistency, but there’s a risk of limited expertise even though you pay regularly",
    icon: "team",
    features: [false, false, false, true, false],
    mutedDescription: true,
  },
  {
    platform: "Creative Agencies",
    description:
      "Agencies offer structured processes but mostly with high costs, long timelines, and less flexibility for your projects",
    icon: "agency",
    features: [false, false, true, true, false],
    mutedDescription: true,
  },
  {
    platform: "Freelancers",
    description:
      "Freelancers may provide affordable design services but they mostly lack consistency, reliability, and collaboration",
    icon: "freelancer",
    features: [false, true, false, false, true],
    mutedDescription: false,
  },
  {
    platform: "Self-Service Tools",
    description:
      "DIY tools like website builders are budget-friendly, but you can’t expect strategic thinking & originality",
    icon: "tools",
    features: [false, false, true, true, false],
    mutedDescription: true,
  },
];
