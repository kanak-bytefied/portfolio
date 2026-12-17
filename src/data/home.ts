export const WORK_SECTION = {
  intro:
    "Four builds. Each card shows the problem, result and stack — open a case study for the full story.",
  liveProjectLabel: "Live project",
  readCaseStudyLabel: "Read case study",
  problemLabel: "Problem",
  disclaimer: "Demo projects and numbers. Swap in your real work.",
} as const;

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

export const STATS = [
  { label: "Projects shipped", value: 780, suffix: "+" },
  { label: "Years building", value: 6, suffix: "+" },
  { label: "Happy clients", value: 60, suffix: "+" },
  { label: "Repeat clients", value: 87, suffix: "%" },
] as const;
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

export const REVIEWS: Array<[string, string]> = [
  [
    '"He turned three hours of daily admin into a button. My team thought it was a trick."',
    "Sample client, agency owner",
  ],
  [
    '"We saw a working version in week one. No surprises at the end, not even on the invoice."',
    "Sample client, SaaS founder",
  ],
  [
    '"The site is fast, sharp and we can edit it ourselves. That was all we wanted, and we got more."',
    "Sample client, shop owner",
  ],
  [
    '"Support replies used to take a day. Now the agent drafts them in a minute and my team just approves."',
    "Sample client, support lead",
  ],
  [
    '"Bookings stopped depending on phone calls. Clients pick a slot, we just show up ready."',
    "Sample client, clinic owner",
  ],
  [
    '"Invoices that took an afternoon now file themselves. The review queue is the only manual step left."',
    "Sample client, operations manager",
  ],
  [
    '"Orders come in from the website while we sleep. The kitchen screen ended the lost-ticket chaos."',
    "Sample client, restaurant owner",
  ],
  [
    '"Live delivery updates killed the ‘where is my order?’ calls. Customers track it themselves now."',
    "Sample client, delivery manager",
  ],
  [
    '"One person owned design, build and launch. Our dashboard went from spreadsheet mess to one calm screen."',
    "Sample client, finance lead",
  ],
  [
    '"Staff find answers in seconds, with sources. Nobody digs through shared folders anymore."',
    "Sample client, HR manager",
  ],
  [
    '"Enquiries get scored and followed up within a minute. We stopped losing weekend leads."',
    "Sample client, sales director",
  ],
  [
    '"The store pages load instantly on phones. Checkout went from complaint topic to non-issue."',
    "Sample client, e-commerce owner",
  ],
];
