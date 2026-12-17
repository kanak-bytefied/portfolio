# PROJECT_DETAILS.md

## 1. Overview

### Project Name
**SUMAN** — Personal portfolio website for Suman Patwary, an AI automation, full stack and SaaS developer.

### Purpose
A freelancer/developer portfolio showcasing services, projects, case studies, and working process to attract founders and growing teams who need AI automation, SaaS products, web apps, websites, chatbots, or integrations.

### Target Audience
- Founders and startup teams needing AI automation, SaaS development, or full stack web apps
- Growing teams wanting to remove busywork through agents and workflows
- Businesses looking for custom portals, booking systems, internal tools
- Clients who want a developer who owns the whole system (design, build, automation) from first call to launch

### Tech Stack (from package.json)
- **Framework**: Next.js 16.5.1 (App Router)
- **Language**: TypeScript 5.x, React 19.3.1
- **Styling**: Tailwind CSS 4.3.3 (with @tailwindcss/turbopack)
- **Animation**: GSAP 3.15.1 (with ScrollTrigger), Lenis 1.3.30 (smooth scroll)
- **Fonts**: next/font/google — Bricolage Grotesque (display), Instrument Sans (sans), Anton (stats)
- **Package Manager**: pnpm 10.33.0
- **Linting**: ESLint 10 with eslint-config-next 16.5.1
- **Deployment Config**: Next.js config enables `cacheComponents: true`, `partialPrefetching: true`, turbopack for Tailwind

### Deployment Status
- **Deployed**: Not found in codebase (no vercel.json, netlify.toml, or deployment scripts beyond standard Next.js build)
- **Config Files Found**: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `pnpm-workspace.yaml`
- **Build Command**: `pnpm run build` (outputs to `.next/`)
- **Start Command**: `pnpm run start`
- **Dev Command**: `pnpm run dev`

---

## 2. Site Structure

### Pages/Routes
| Route | File | Description |
|-------|------|-------------|
| `/` | `src/app/page.tsx` | Home page — hero, marquee, about, services cards, POV, selected work (4 projects), why clients switch (comparison table), process (pinned horizontal scroll), reviews (paginated carousel), CTA |
| `/about` | `src/app/about/page.tsx` | About page — hero, stats, journey timeline (2022–2026), toolbox (physics-based gravity), principles (accordion), CTA |
| `/services` | `src/app/services/page.tsx` | Services page — hero with orbit visual, marquee, 6 service detail blocks, flow simulation (interactive), estimator (project planner), 3 engagement models, FAQ accordion, CTA |
| `/projects` | `src/app/projects/page.tsx` | Projects page — 3D screenshot wall hero, spotlight project, filterable grid/list with peek preview, modal detail view, CTA |
| `/case-study` | `src/app/case-study/page.tsx` | Case study index — hero, filterable list of all 12 cases |
| `/case-study/[slug]` | `src/app/case-study/[slug]/page.tsx` | Individual case study — hero, cover image, brief, before/after slider, system flow, build features & phases, results metrics with counters, lesson, next/prev navigation |

### Home Page Section Order (Top to Bottom)
1. **Hero** — Headline "I build software that works alone", subheadline, two CTAs ("See selected work", "Start a project")
2. **Marquee** — Double scrolling marquee with service keywords
3. **About** — "A developer who thinks like your operations team", stats (780+ projects, 6+ years, 60+ happy clients, 87% repeat), experience timeline (2021–2026), projects-per-year chart
4. **Services** — "My Services" heading, 6 service cards linking to /services
5. **Point of View** — "Looks aren't enough. Your website should bring you customers — even while you sleep."
6. **Selected Work** — 4 featured projects (FlowDesk, Ledgerly, CafeRoute, LeadPilot) as sticky stacking cards with modal detail
7. **Why Clients Switch** — Comparison table (SUMAN vs Typical Freelancer vs Agency) + 3 pain-point cards
8. **Process** — Pinned horizontal scroll: Discover (Day 1–3), Plan & Design (Week 1), Build (Week 2+), Automate & Test (Pre-launch), Launch & Support (30 days)
9. **Reviews** — Paginated carousel (3 per page, 12 total), each with 5-star rating, quote, author
10. **CTA** — "Got an idea? Let's ship it.", email CTA, copy email button

---

## 3. Full Content Inventory

### Hero (Home Page)
- **Headline** (split across 3 lines):
  - Line 1: "I build"
  - Line 2 (lime): "software that"
  - Line 3: "works alone"
- **Subheadline**: "I'm **Suman AI automation**, a developer for full stack web apps and SaaS. You bring the busywork or the idea, I ship the system."
- **CTA Buttons**:
  - Primary (lime bg): "See selected work" → `#work`
  - Secondary (border): "Start a project" → `#contact`
- **Badge**: "Open for new projects" with pulsing lime indicator

### About Section (Home Page)
- **Heading**: "A developer who thinks like your operations team"
- **Body**: "I design, code and deploy the whole thing: the website people see, the product behind the login and the automations that run at 3 a.m. One person who owns it from first call to launch day."
- **Stats** (4 columns, outlined numerals):
  - 780+ Projects shipped
  - 6+ Years building
  - 60+ Happy clients
  - 87% Repeat clients
- **Experience Timeline** (from `home.ts`):
  1. **2025 to now** — "AI automation and SaaS developer" — "Agents, workflow pipelines and subscription products that remove the busywork for founders."
  2. **2023 to 2025** — "Full stack developer" — "Next.js, Node and databases — business dashboards, stores and the first subscription products."
  3. **2021 to 2023** — "Freelance web developer" — "Started with HTML, CSS and JavaScript, then landing pages, business sites and WordPress builds for local businesses — first paid clients."
- **Projects Chart** — Interactive bar chart (2022–2026) with filter tabs (All, AI, SaaS, Web)

### Services (Home Page Cards → Full Detail on /services)
6 Services defined in `services.ts`:

1. **AI agents and automation** (`automation`)
   - Short: "Automation"
   - Blurb: "Chat agents, lead follow-up, inbox triage and reporting that runs without you."
   - Headline: "Hand the repetitive work to software that does not forget."
   - Deliverables: Workflow map, Agents for leads/inbox/reports, Human approval where mistakes are costly, Run logs and failure alerts
   - Tags: n8n, Make, OpenAI, Claude
   - Timeline: 2 weeks
   - Color: #D6FF45 (violet), fg: #030719 (ink)
   - Visual flow: ["New email", "AI reads it", "Sheet updated", "Team notified"]

2. **SaaS product development** (`saas`)
   - Short: "SaaS"
   - Blurb: "Sign-up, billing, roles and dashboards, taken from idea to paying users."
   - Headline: "From idea to a product people can sign up for and pay."
   - Deliverables: MVP scope, Sign-up/roles/team accounts, Subscription billing & invoices, Admin dashboard & usage data
   - Tags: Next.js, Stripe, Supabase, Vercel
   - Timeline: 6 weeks
   - Color: #030719 (ink), fg: #F5F7F5 (paper)

3. **Full stack web apps** (`fullstack`)
   - Short: "Web apps"
   - Blurb: "Custom portals, booking systems and internal tools with a clean API."
   - Headline: "Custom portals and internal tools shaped around how you work."
   - Deliverables: Database design & clean API, Login & permissions, Booking/order/record management, Deployment & backups
   - Tags: React, Node, PostgreSQL, Docker
   - Timeline: 4 weeks
   - Color: #C8FF00 (lime), fg: #030719 (ink)

4. **Websites of any kind** (`websites`)
   - Short: "Websites"
   - Blurb: "Business sites, landing pages, portfolios and stores that load fast."
   - Headline: "Fast, sharp sites that turn visitors into enquiries."
   - Deliverables: Business/landing/portfolio/store, Animation supporting message, Editable content without code, Search & speed basics
   - Tags: Next.js, Tailwind, GSAP, WordPress
   - Timeline: 2 weeks
   - Color: #F5F7F5 (paper), fg: #030719 (ink)

5. **AI chatbots and RAG search** (`chatbot`)
   - Short: "Chatbots"
   - Blurb: "A bot that answers from your own documents and hands off to a human."
   - Headline: "Answers from your own documents, day and night."
   - Deliverables: Bot trained on your files/pages, Website/WhatsApp/Messenger, Hand-off to person when unsure, Question log to improve answers
   - Tags: RAG, Vector DB, Claude, WhatsApp
   - Timeline: 3 weeks
   - Color: #D6FF45 (violet), fg: #030719 (ink)

6. **API and CRM integration** (`integration`)
   - Short: "Integration"
   - Blurb: "Connect the tools you already pay for so nobody copies data by hand."
   - Headline: "Make the tools you already pay for talk to each other."
   - Deliverables: Two-way data sync, Webhooks & scheduled jobs, Clean-up of duplicate records, Documentation for your team
   - Tags: HubSpot, Zapier, Webhooks, REST
   - Timeline: 1 week
   - Color: #030719 (ink), fg: #F5F7F5 (paper)

**Extras** (add-ons with week costs):
- Payments: 1 week
- User accounts: 1 week
- Admin dashboard: 2 weeks
- AI feature: 2 weeks
- Custom design: 1 week

**Engagement Models**:
1. **Fixed project** — "One clear outcome" — Written scope & quote, Milestone payments, 30 days free fixes
2. **Monthly partner** — "Ongoing build and automation" — Priority hours/month, New features & upkeep, Pause or stop any month
3. **One-week sprint** — "Test an idea quickly" — One focused goal, Working demo day 5, Keep the code either way

**FAQ** (5 questions):
1. "Which service should I start with?" → "Start with the task that costs you the most time or loses you the most leads. We find it on the first call."
2. "Can you work on my existing website or app?" → "Yes. I read the code first and tell you honestly whether to extend it or rebuild it."
3. "Who owns the code and accounts?" → "You do. Repositories, hosting and API keys are set up in your name."
4. "What do AI tools cost to run?" → "You pay the providers directly for usage. I estimate it before we build and set spending limits."
5. "How do payments work?" → "Projects are split into milestones, so you pay as working parts are delivered."

**Flow Simulation** (interactive on /services):
1. "Form sent" → Website → "A visitor asks about a booking system."
2. "AI reads it" → Claude → "The request is read and summarised."
3. "Lead scored" → 92 of 100 → "Budget and timing look like a good fit."
4. "Saved to CRM" → HubSpot → "A contact and deal are created."
5. "Reply sent" → Email → "The visitor gets a time slot to book a call."
6. "Team told" → Slack → "Sales sees the lead with the summary."

### Skills / Tech Stack (About Page → Toolbox)
From `about.ts` TOOLBOX array (18 items):
Next.js, React, Node, PostgreSQL, Tailwind, GSAP, Claude, OpenAI, n8n, Make, Stripe, Supabase, RAG, Docker, WordPress, REST APIs, HubSpot, TypeScript

### Projects and Case Studies (12 Total)

All case studies defined in `cases.ts` + `cases.extended.json`. Each has: slug, name, category (AI/SaaS/Web app/Website), type, year, summary, problem, built, resultNumber, resultLabel, stack, timeline, role, headline, brief, builtLong, flowNodes, features, phases, metrics, lesson, heroArt, buildArt, color, fg, mockKind.

#### 1. FlowDesk (AI, 2026)
- **Type**: AI support automation
- **Summary**: "An agent that reads, sorts and drafts replies."
- **Problem**: "Half of each day went on the same questions."
- **Built**: "Document search, confidence scoring and human approval for risky replies."
- **Result**: "70% replies drafted by AI"
- **Stack**: ["Claude", "n8n", "Next.js"]
- **Timeline**: 3 weeks
- **Role**: Design and full build
- **Headline**: "An agent that reads, sorts and drafts replies."
- **Brief**: "Phone orders were lost at rush hour. After launch: 70% replies drafted by AI."
- **BuiltLong**: "Document search, confidence scoring and human approval for risky replies."
- **FlowNodes**: ["Email arrives", "Topic detected", "Docs searched", "Reply drafted", "Human approves"]
- **Features**: Inbox sorts by urgency/topic, Draft replies from help docs, Confidence score with one-click approval, Weekly report of repeated questions
- **Phases**: Discover (Week 1), Design (Week 1), Build (Week 2–3), Launch (Week 3)
- **Metrics**:
  - First reply time: 1 hour (before: 9 hours) — 11%
  - Tickets typed by hand: 30% (before: 100%) — 30%
  - Daily inbox hours: 1 hour (before: 4 hours) — 25%
- **Lesson**: "Let the AI draft and let a person decide. Trust came from the approval step."
- **Images**: heroArt: "discs", buildArt: "plus"
- **Colors**: #D6FF45 / #030719
- **MockKind**: "chat"

#### 2. Ledgerly (SaaS, 2026)
- **Type**: Subscription billing platform
- **Summary**: "Invoices, plans and revenue on one calm screen."
- **Problem**: "Renewals were tracked in spreadsheets and missed."
- **Built**: "Multi-tenant app with billing, roles and reminders."
- **Result**: "3x faster month close"
- **Stack**: ["Next.js", "Stripe", "PostgreSQL"]
- **Timeline**: 8 weeks
- **Role**: Design and full build
- **Headline**: "Invoices, plans and revenue on one calm screen."
- **Brief**: "Renewals were tracked in spreadsheets and missed. After launch: 3x faster month close."
- **BuiltLong**: "Multi-tenant app with billing, roles and reminders."
- **FlowNodes**: ["Customer signs up", "Plan selected", "Stripe charges", "Invoice sent", "Dashboard updates"]
- **Features**: Plans/trials/coupons, Automatic invoices & payment reminders, Roles for owner/finance/support, Revenue & churn dashboard
- **Phases**: Discover (Week 1), Design (Week 2), Build (Week 2–8), Launch (Week 8)
- **Metrics**:
  - Month close: 3 days (before: 9 days) — 33%
  - Late invoices: 4% (before: 18%) — 22%
  - Manual reminders: 0/month (before: 60) — 2%
- **Lesson**: "Billing rules need writing down first. The code was the easy part."
- **Images**: heroArt: "twist", buildArt: "gem"
- **Colors**: #030719 / #F5F7F5
- **MockKind**: "chart"

#### 3. CafeRoute (Website, 2025)
- **Type**: Cafe ordering website
- **Summary**: "Mobile first ordering for a cafe chain."
- **Problem**: "Phone orders were lost at rush hour."
- **Built**: "Online menu, pickup times, payment and a kitchen screen."
- **Result**: "+38% online orders"
- **Stack**: ["Next.js", "Tailwind", "Stripe"]
- **Timeline**: 3 weeks
- **Role**: Design and full build
- **Headline**: "Mobile first ordering for a cafe chain."
- **Brief**: "Phone orders were lost at rush hour. After launch: +38% online orders."
- **BuiltLong**: "Online menu, pickup times, payment and a kitchen screen."
- **FlowNodes**: ["Customer orders", "Slot reserved", "Payment taken", "Kitchen screen", "Ready message"]
- **Features**: Menu staff can edit, Pickup time slots prevent pile-ups, Card & mobile payment, Live kitchen screen
- **Phases**: Discover (Week 1), Design (Week 1), Build (Week 2–3), Launch (Week 3)
- **Metrics**:
  - Missed orders: 2/day (before: 22) — 9%
  - Time to order: 1 min (before: 4 min) — 25%
  - Online share: 46% (before: 8%) — 100%
- **Lesson**: "Three taps to reorder mattered more than any animation."
- **Images**: heroArt: "molecule", buildArt: "spring"
- **Colors**: #C8FF00 / #030719
- **MockKind**: "shop"

#### 4. LeadPilot (AI, 2026)
- **Type**: CRM automation
- **Summary**: "Every lead scored and followed up within a minute."
- **Problem**: "Leads waited a day for a first reply."
- **Built**: "Webhooks, enrichment and a scoring workflow tied to the CRM."
- **Result**: "<1 min first response"
- **Stack**: ["Make", "HubSpot", "OpenAI"]
- **Timeline**: 2 weeks
- **Role**: Design and full build
- **Headline**: "Every lead scored and followed up within a minute."
- **Brief**: "Leads waited a day for a first reply. After launch: <1 min first response."
- **BuiltLong**: "Webhooks, enrichment and a scoring workflow tied to the CRM."
- **FlowNodes**: ["Form sent", "Lead enriched", "Score given", "CRM updated", "Reply sent"]
- **Features**: Instant capture from every form, Enrichment & lead scoring, Routing to right salesperson, Follow-up stops on reply
- **Phases**: Discover (Week 1), Design (Week 1), Build (Week 2), Launch (Week 2)
- **Metrics**:
  - First response: 1 min (before: 1440 min) — 2%
  - Leads never contacted: 3% (before: 31%) — 10%
  - Data entry: 1 hr/week (before: 10 hrs) — 10%
- **Lesson**: "Speed wins. A simple score that sales understands beats a clever one they ignore."
- **Images**: heroArt: "bumpy", buildArt: "ring"
- **Colors**: #F5F7F5 / #030719
- **MockKind**: "flow"

#### 5. Medibook (Web app, 2025)
- **Type**: Clinic appointment system
- **Summary**: "Patients book a real time slot without calling."
- **Problem**: "Reception spent mornings on the phone."
- **Built**: "Doctor schedules, booking, reminders and an admin panel."
- **Result**: "−45% booking calls"
- **Stack**: ["React", "Node", "PostgreSQL"]
- **Timeline**: 5 weeks
- **Role**: Design and full build
- **Headline**: "Patients book a real time slot without calling."
- **Brief**: "Reception spent mornings on the phone. After launch: −45% booking calls."
- **BuiltLong**: "Doctor schedules, booking, reminders and an admin panel."
- **FlowNodes**: ["Patient picks doctor", "Slot checked", "Booking saved", "Reminder sent", "Clinic notified"]
- **Features**: Doctor schedules & leave days, Online booking with real slots, SMS & email reminders, Reception admin panel
- **Phases**: Discover (Week 1), Design (Week 2), Build (Week 2–5), Launch (Week 5)
- **Metrics**:
  - Booking calls: 66/day (before: 120) — 55%
  - No shows: 9% (before: 19%) — 47%
  - Time to book: 1 min (before: 6 min) — 17%
- **Lesson**: "Reception staff designed the best screen. I sat next to them for a morning."
- **Images**: heroArt: "plus", buildArt: "gyro"
- **Colors**: #D6FF45 / #030719
- **MockKind**: "chat"

#### 6. DocMind (AI, 2026)
- **Type**: Document question answering
- **Summary**: "Staff ask questions and get answers with sources."
- **Problem**: "Policies were buried across hundreds of pages."
- **Built**: "Search over company files with cited answers and access rules."
- **Result**: "8 sec to find a policy"
- **Stack**: ["RAG", "Claude", "Supabase"]
- **Timeline**: 3 weeks
- **Role**: Design and full build
- **Headline**: "Staff ask questions and get answers with sources."
- **Brief**: "Policies were buried across hundreds of pages. After launch: 8 sec to find a policy."
- **BuiltLong**: "Search over company files with cited answers and access rules."
- **FlowNodes**: ["Question asked", "Access checked", "Files searched", "Answer written", "Sources shown"]
- **Features**: Upload & sync company files, Answers with page-level sources, Access rules by department, Log of unanswered questions
- **Phases**: Discover (Week 1), Design (Week 1), Build (Week 2–3), Launch (Week 3)
- **Metrics**:
  - Time to find a policy: 8 sec (before: 900 sec) — 2%
  - Repeat HR questions: 25/week (before: 80) — 31%
  - Onboarding reading: 5 hrs (before: 12 hrs) — 42%
- **Lesson**: "Showing the source made people believe the answer, and check it when it mattered."
- **Images**: heroArt: "gem", buildArt: "capsule"
- **Colors**: #030719 / #F5F7F5
- **MockKind**: "chart"

#### 7. Threadline (Website, 2024)
- **Type**: Fashion online store
- **Summary**: "An editorial store that still checks out fast."
- **Problem**: "The old shop was slow on phones."
- **Built**: "New storefront, filters, lookbook pages and a lighter checkout."
- **Result**: "1.4 s mobile load"
- **Stack**: ["Next.js", "Shopify", "GSAP"]
- **Timeline**: 4 weeks
- **Role**: Design and full build
- **Headline**: "An editorial store that still checks out fast."
- **Brief**: "The old shop was slow on phones. After launch: 1.4 s mobile load."
- **BuiltLong**: "New storefront, filters, lookbook pages and a lighter checkout."
- **FlowNodes**: ["Shopper lands", "Filters applied", "Product viewed", "Added to bag", "Checkout"]
- **Features**: Editorial home & lookbook, Fast filtering by size/colour, Shorter checkout, Image pipeline for every screen
- **Phases**: Discover (Week 1), Design (Week 2), Build (Week 2–4), Launch (Week 4)
- **Metrics**:
  - Mobile load: 1.4s (before: 6.1s) — 23%
  - Checkout steps: 2 (before: 5) — 40%
  - Cart drop off: 61% (before: 78%) — 78%
- **Lesson**: "Performance is a design decision. Smaller images changed sales more than new colours."
- **Images**: heroArt: "spring", buildArt: "knot"
- **Colors**: #C8FF00 / #030719
- **MockKind**: "shop"

#### 8. FleetMap (Web app, 2025)
- **Type**: Delivery tracking dashboard
- **Summary**: "Live vehicle positions and arrival estimates."
- **Problem**: "Dispatchers phoned drivers to ask where they were."
- **Built**: "Live map, status list, delay alerts and trip history."
- **Result**: "−60% check-in calls"
- **Stack**: ["React", "Node", "WebSocket"]
- **Timeline**: 6 weeks
- **Role**: Design and full build
- **Headline**: "Live vehicle positions and arrival estimates."
- **Brief**: "Dispatchers phoned drivers to ask where they were. After launch: −60% check-in calls."
- **BuiltLong**: "Live map, status list, delay alerts and trip history."
- **FlowNodes**: ["GPS ping", "Server stores it", "ETA computed", "Map updates", "Delay alert"]
- **Features**: Live map of every vehicle, Arrival time estimates, Late & idle alerts, Trip history & export
- **Phases**: Discover (Week 1), Design (Week 2), Build (Week 2–6), Launch (Week 6)
- **Metrics**:
  - Check-in calls: 60/day (before: 150) — 40%
  - Late arrivals: 11% (before: 24%) — 46%
  - Time to locate: 1 min (before: 7 min) — 14%
- **Lesson**: "A map is nice. An alert before the customer calls is what people pay for."
- **Images**: heroArt: "ring", buildArt: "cube"
- **Colors**: #F5F7F5 / #030719
- **MockKind**: "flow"

#### 9. SkillNest (SaaS, 2024)
- **Type**: Online learning platform
- **Summary**: "Courses, progress and subscriptions in one place."
- **Problem**: "Lessons were shared as loose video links."
- **Built**: "Course player, progress tracking, quizzes and monthly plans."
- **Result**: "2,400 learners onboarded"
- **Stack**: ["Next.js", "Supabase", "Stripe"]
- **Timeline**: 7 weeks
- **Role**: Design and full build
- **Headline**: "Courses, progress and subscriptions in one place."
- **Brief**: "Lessons were shared as loose video links. After launch: 2,400 learners onboarded."
- **BuiltLong**: "Course player, progress tracking, quizzes and monthly plans."
- **FlowNodes**: ["Learner joins", "Plan paid", "Course unlocked", "Progress saved", "Mentor alerted"]
- **Features**: Course player remembers place, Quizzes & progress tracking, Monthly & yearly plans, Mentor dashboard
- **Phases**: Discover (Week 1), Design (Week 2), Build (Week 2–7), Launch (Week 7)
- **Metrics**:
  - Setup per learner: 1 min (before: 20 min) — 5%
  - Course completion: 49% (before: 22%) — 100%
  - Access requests: 3/week (before: 45) — 7%
- **Lesson**: "Progress you can see keeps learners coming back."
- **Images**: heroArt: "gyro", buildArt: "discs"
- **Colors**: #D6FF45 / #030719
- **MockKind**: "chart"

#### 10. Table Haus (Website, 2023)
- **Type**: Restaurant website and booking
- **Summary**: "A warm, loud site that fills tables."
- **Problem**: "Guests could not see the menu or reserve online."
- **Built**: "Story led pages, live menu and table booking."
- **Result**: "+52% online reservations"
- **Stack**: ["WordPress", "PHP", "GSAP"]
- **Timeline**: 2 weeks
- **Role**: Design and full build
- **Headline**: "A warm, loud site that fills tables."
- **Brief**: "Guests could not see the menu or reserve online. After launch: +52% online reservations."
- **BuiltLong**: "Story led pages, live menu and table booking."
- **FlowNodes**: ["Guest visits", "Menu browsed", "Table chosen", "Booking saved", "Confirmation sent"]
- **Features**: Story-led pages with motion, Menu chef can update, Table booking with limits, Event & private dining enquiries
- **Phases**: Discover (Week 1), Design (Week 1), Build (Week 2), Launch (Week 2)
- **Metrics**:
  - Online bookings: 73/week (before: 21) — 100%
  - Phone bookings: 48/week (before: 90) — 53%
  - Double bookings: 0/week (before: 6) — 2%
- **Lesson**: "Good food photography and one clear button did most of the work."
- **Images**: heroArt: "capsule", buildArt: "twist"
- **Colors**: #C8FF00 / #030719
- **MockKind**: "shop"

#### 11. InvoiceIQ (AI, 2025)
- **Type**: Invoice reading automation
- **Summary**: "Reads supplier invoices and files them."
- **Problem**: "Two people typed invoices into accounting."
- **Built**: "Extraction, matching against orders and a review queue."
- **Result**: "4.2 sec per invoice"
- **Stack**: ["Python", "Claude", "n8n"]
- **Timeline**: 3 weeks
- **Role**: Design and full build
- **Headline**: "Reads supplier invoices and files them."
- **Brief**: "Two people typed invoices into accounting. After launch: 4.2 sec per invoice."
- **BuiltLong**: "Extraction, matching against orders and a review queue."
- **FlowNodes**: ["Invoice received", "Fields read", "Order matched", "Doubts reviewed", "Posted to books"]
- **Features**: Reads PDF & photo invoices, Matches against purchase orders, Review queue for doubtful fields, Pushes to accounting
- **Phases**: Discover (Week 1), Design (Week 1), Build (Week 2–3), Launch (Week 3)
- **Metrics**:
  - Time per invoice: 4 sec (before: 300 sec) — 2%
  - Typing errors: 1% (before: 7%) — 14%
  - Month-end backlog: 12 invoices (before: 220) — 5%
- **Lesson**: "Send only the doubtful fields to a person. That is where the time was saved."
- **Images**: heroArt: "knot", buildArt: "molecule"
- **Colors**: #030719 / #F5F7F5
- **MockKind**: "flow"

#### 12. Nestora (Web app, 2024)
- **Type**: Property listing portal
- **Summary**: "Search homes by area, size and budget."
- **Problem**: "Agents kept listings in chat groups."
- **Built**: "Listings, map search, agent dashboard and enquiries."
- **Result**: "86 live listings"
- **Stack**: ["Next.js", "PostgreSQL", "Maps API"]
- **Timeline**: 6 weeks
- **Role**: Design and full build
- **Headline**: "Search homes by area, size and budget."
- **Brief**: "Agents kept listings in chat groups. After launch: 86 live listings."
- **BuiltLong**: "Listings, map search, agent dashboard and enquiries."
- **FlowNodes**: ["Agent adds home", "Listing checked", "Buyer searches", "Enquiry sent", "Visit booked"]
- **Features**: Search by area/size/budget, Map view with saved searches, Agent dashboard for listings, Enquiries routed to agent
- **Phases**: Discover (Week 1), Design (Week 2), Build (Week 2–6), Launch (Week 6)
- **Metrics**:
  - Live listings: 86 homes (before: 20) — 100%
  - Enquiry reply: 2 hrs (before: 24 hrs) — 8%
  - Outdated posts: 4% (before: 35%) — 11%
- **Lesson**: "Making it easy for agents to remove a sold home kept buyers trusting the site."
- **Images**: heroArt: "cube", buildArt: "bumpy"
- **Colors**: #F5F7F5 / #030719
- **MockKind**: "chat"

**Home Page Featured Work** (4 projects): FlowDesk, Ledgerly, CafeRoute, LeadPilot

**Images Used**: Each case has `/work/{slug}.webp` and `/work/{slug}-before.webp` for before/after slider. Art images in `/art/{name}.webp` (12 files: twist, spring, ring, plus, molecule, knot, gyro, gem, discs, cube, capsule, bumpy, blob).

### Testimonials / Reviews (Home Page)
From `home.ts` REVIEWS array (12 reviews, all marked "Sample client"):

1. "He turned three hours of daily admin into a button. My team thought it was a trick." — Sample client, agency owner
2. "We saw a working version in week one. No surprises at the end, not even on the invoice." — Sample client, SaaS founder
3. "The site is fast, sharp and we can edit it ourselves. That was all we wanted, and we got more." — Sample client, shop owner
4. "Support replies used to take a day. Now the agent drafts them in a minute and my team just approves." — Sample client, support lead
5. "Bookings stopped depending on phone calls. Clients pick a slot, we just show up ready." — Sample client, clinic owner
6. "Invoices that took an afternoon now file themselves. The review queue is the only manual step left." — Sample client, operations manager
7. "Orders come in from the website while we sleep. The kitchen screen ended the lost-ticket chaos." — Sample client, restaurant owner
8. "Live delivery updates killed the 'where is my order?' calls. Customers track it themselves now." — Sample client, delivery manager
9. "One person owned design, build and launch. Our dashboard went from spreadsheet mess to one calm screen." — Sample client, finance lead
10. "Staff find answers in seconds, with sources. Nobody digs through shared folders anymore." — Sample client, HR manager
11. "Enquiries get scored and followed up within a minute. We stopped losing weekend leads." — Sample client, sales director
12. "The store pages load instantly on phones. Checkout went from complaint topic to non-issue." — Sample client, e-commerce owner

**Status**: ALL reviews are placeholder/sample content (explicitly labeled "Sample client" with generic roles)

### Contact Info and Social Links

From `site.ts` SITE object:
- **Name**: "SUMAN"
- **Email**: "Suman@bytefied.com"
- **GitHub**: "https://github.com" (placeholder)
- **LinkedIn**: "https://linkedin.com" (placeholder)
- **Phone**: "01785396746" (in Footer.tsx)
- **Tagline**: "AI automation, full stack and SaaS development for founders and growing teams."

**Navbar Links** (from NAV_LINKS):
- Home → /
- Services → /services
- Projects → /projects
- Case Study → /case-study
- About → /about

**Footer Links**:
- Tagline + 3 columns: Tagline, Nav links (Home, Services, Projects, Case Study, About), Social (GitHub, LinkedIn, Phone, Email)
- Giant "SUMAN" lettering
- Copyright: "© 2026 SUMAN"
- "Back to top" link

**CTA Buttons Across Site**:
- "Start a project" / "Start a conversation" / "Tell me the problem" / "Email me this plan" — all link to `mailto:Suman@bytefied.com`
- "See selected work" → `#work` (home)
- "View all projects" → `/projects`
- "Read full case study" → `/case-study/{slug}`
- "Book a call with Suman" (chat widget chips)

**Chat Widget** (ChatWidget.tsx):
- Floating AI assistant on all pages
- Uses local brain (`chatBrain.ts`) or `/api/chat` if OPENAI_API_KEY configured
- Persists history in localStorage
- Welcome: "Hey! I'm Suman AI Assistant — Ask me about services, pricing, timelines, or tap a topic below."
- Quick chips: "What services do you offer?", "How much does it cost?", "How long does it take?", "Book a call with Suman"

---

## 4. Animations and Interactions

### Animation Libraries
- **GSAP 3.15.1** with ScrollTrigger plugin — primary animation engine
- **Lenis 1.3.30** — smooth scrolling (lerp: 0.085)
- **CSS Transitions** — for hover states, simple interactions
- **requestAnimationFrame** loops — for continuous animations (marquees, floating art, physics simulations)

### Animations by Component/Page

#### Global / Layout
- **Smooth Scroll (Lenis)**: All pages, lerp 0.085, duration 1.6s for anchor links, offset -90px for header
- **Custom Cursor**: Desktop only, difference blend mode, expands on hover (40px → 88px), follows mouse with easing
- **Grain Overlay**: Fixed SVG noise pattern, opacity 0.05, covers viewport
- **Page Transition**: ScrollTrigger.refresh + Lenis.resize on route change, 60ms delay

#### Home Page (`page.tsx`)
1. **Hero Orbs**: 3 floating orbs (radial gradients) with `float3d` keyframes (7s ease-in-out infinite, translateY + rotate)
2. **Hero Cube**: 3D cube with `slowspin` (14s linear infinite, rotate3d)
3. **Heading Word Reveal** (PageMotion): `.reveal` headings — words rise from yPercent: 115, rotate: 6, duration 1s, stagger 0.05, expo.out, triggered at "top 85%"
4. **Counter Animation** (PageMotion): `[data-count]` elements — count up from 0 to target over 1.8s, power3.out, triggered at "top 90%"
5. **POV Paragraph Scrub** (PageMotion): `.pov .w` words — opacity from 0.14 to 1, stagger 0.1, scrub true, trigger "top 80%" to "bottom 45%"
6. **Hero Fade-in** (PageMotion intro): `.hfade` elements — y: 30, opacity 0, duration 0.8, stagger 0.1, delay 0.2
7. **Marquees** (Marquees): Double marquee strips, scroll-velocity reactive (skewX based on scroll velocity), runs on rAF loop
8. **Lanyard Card** (Lanyard): Draggable SVG strap physics — pendulum simulation (omega²=28, damping=1.15), fabric lag on strands, hover rotation ±4°, idle sway
9. **Chart Bars** (ChartBlock): Bar chart with filter tabs, bars animate height on tab click/hover (0.7s cubic-bezier)
10. **Service Cards** (ServiceCards): Hover lift (-translate-y-2), image scale (1.05), entrance from opacity 0 (svc-aside-reveal 0.18s)
11. **FloatArt** (multiple): Decorative images with idle float (sin wave, 12px amplitude) + scroll scrub (y: -140*float, rotate: 70*float, scrub: 1)
12. **Work Section Sticky Cards** (WorkSection): GSAP ScrollTrigger — cards scale down (0.9 to 0.92) and dim (brightness 0.75) as next card arrives, scrub true; `.view .par` images parallax (y: 60→-30, rotate: -30→40, scrub: 1); `.mk` elements stagger in (y: 30, autoAlpha: 0, back.out(1.6))
13. **Case Modal** (CaseModal): Clip-path reveal (inset 100% → 0, 0.7s cubic-bezier(0.76,0,0.24,1)), focus trap, keyboard nav (arrows, Escape, Tab)
14. **Process Pin** (ProcessPin): Desktop — horizontal scroll pinned section, scrub: 1, progress bar scalesX 0.1→1; Mobile — vertical fade-in (y: 70, opacity 0, 0.8s)
15. **Reviews Grid** (ReviewsGrid): Paginated (3/page), GSAP page transitions — exit (x: ±56, y: 10, blur 4px, 0.38s power2.in, stagger 0.06), enter (x: ∓72, y: 18, blur 6px, 0.95s expo.out, stagger 0.1); Initial entrance (y: 56, blur 6px, 1.1s expo.out, stagger 0.12, scrollTrigger "top 85%"); Hover CSS: lift, rotate, scale, shadow, border brighten (500ms cubic-bezier)
16. **CTA Knot** (CtaKnotFx): GSAP tween on knot image (details in LoaderFx)
17. **Magnetic Buttons** (Magnetic): Desktop fine pointer — translate follows cursor (x*0.25, y*0.35), clears on leave
18. **Roll Links** (CSS .roll): Hover — span translates Y -100% (0.45s cubic-bezier(0.7,0,0.2,1))

#### About Page (`about/page.tsx`)
1. **Portrait Card** (Portrait): Clip-path reveal (inset 100%→0, 1.6s expo.inOut, delay 1s); Photo scale 1.18→1 (2.2s expo.out, delay 1s); Hover scale 1.04
2. **Journey Timeline** (Journey): Road line draws (scaleY 0→1, scrub 0.7); Road head travels (y: 0→height, scrub 0.7); Cards enter from sides (x: ±80, y: 24, rotate ±2, 1.1s expo.out); Dots pop (scale 0→1, back.out(3)); Live stop highlight (toggleClass "is-live" on scroll)
3. **Toolbox** (Toolbox): Physics simulation — gravity (0.45/frame), wall collisions (restitution 0.6/0.35), body-body collision resolution, pointer drag/throw; Respects prefers-reduced-motion (falls back to static grid)
4. **Principles** (Principles): Accordion with CSS grid-template-rows animation (0fr↔1fr, 500ms cubic-bezier); Entrance stagger (y: 28, opacity 0, 0.9s expo.out, stagger 0.09)

#### Services Page (`services/page.tsx`)
1. **Hero Orbit System**: Central gyro image with 6 orbiting moon labels (positioned via trigonometry), orbit rings rotate on scroll (scrub)
2. **MarqueeStrip**: Single marquee, scroll-velocity reactive (same as home)
3. **Service Blocks**: Sticky index sidebar with scrollspy (IntersectionObserver, rootMargin -40%/-55%); Active indicator line scalesY; Cards have visual flow steps (staggered mk elements)
4. **FlowSim** (FlowSim): Interactive workflow simulation — user presses Play, steps advance with delays (350ms start, 650ms steps, 1800ms end pause), nodes light up (border/violet bg), wires draw (scaleX 0→1), log updates, progress bar; Manual only, never auto-starts
5. **ModelCard** (ModelCard): Tilt on hover (perspective 900px, rotateX/Y ±10°, translateY -6px, scale 1.02), spotlight radial gradient follows cursor; Entrance via .pop (GSAP from ServicesHeroFx)
6. **Estimator** (Estimator): Checkbox toggles for services + extras, calculates weeks, live meter (width %), mailto link with pre-filled body
7. **FaqList** (FaqList): Accordion with CSS grid-template-rows (0fr↔1fr, 500ms cubic-bezier), + icon rotates 45°

#### Projects Page (`projects/page.tsx`)
1. **Wall** (Wall): 3D screenshot wall (perspective 1100px) — 4 columns of images scroll vertically at different speeds (rAF loop, 25px/s), direction alternates; On scroll: wall rotates to flat (rotateX: 24→0, rotateZ: -12→0, scale: 1.25→1.05, scrub 1); Hero title scales/fades (scale 0.75, opacity 0, y: 120, scrub)
2. **Spotlight** (Spotlight): Featured project image — 3D entrance (scale 0.55→1, rotateX 35→0, borderRadius 80→24, scrub 1, trigger "top 80%" to "top top")
3. **ProjectsExplorer** (ProjectsExplorer): Filter tabs (All/AI/SaaS/Web app/Website), Grid/List view toggle; Grid: masonry layout (6-col, predefined spans), tile tilt on hover (perspective 900px, rotateX/Y ±9°), glare spotlight; List: row hover translateX 24px, peek preview image follows cursor; Entrance: y: 90, opacity 0, clipPath inset 30%→0, 0.9s expo.out, stagger by column
4. **CaseModal** (from WorkSection): Same as home but variant="shot" (shows full screenshot)
5. **NextSteps** (NextSteps): 3 cards, entrance stagger (y: 60, rotate [-3,2,-2], 0.9s back.out(1.4), stagger 0.12); Hover tilt (perspective 900px, rotateX/Y ±7°, translateY -6px, scale 1.02), glare, icon rotates 180°

#### Case Study Index (`case-study/page.tsx`)
1. **Hero Art**: 3 FloatArt images (discs, plus, bumpy) with float values
2. **CaseList** (CaseList): Filter tabs, grid cards with hover scale (1.03), image loading eager for first 3

#### Case Study Detail (`case-study/[slug]/page.tsx`)
1. **Hero Cover** (CaseFx): 3D cover image (scale 0.82→1, y: 80→0, rotateX 28→0, scrub 1, "top bottom" to "top 25%")
2. **Filter Tabs** (CaseFx): `.ft` stagger in (y: 100, rotate ±5, 1s back.out(1.4), stagger 0.1)
3. **Phase Cards** (CaseFx): `.ph` slide in (x: 60, 0.8s power3.out, stagger 0.12)
4. **Metric Bars** (CaseFx): `.mbar` scaleX 0→1 (1.2s expo.out, stagger 0.1)
5. **Flow Nodes/Wires** (CaseFx): `.node` and `.wire` — sequential "on" class addition (260ms stagger, once at "top 75%"), wire draws (scaleX 0→1, 0.5s linear)
6. **BeforeAfter** (BeforeAfter): Slider with GSAP hint animation (50→82→20→50 over 2s, power2.inOut, triggered at "top 60%"), manual drag input
7. **ChapterNav** (ChapterNav): Fixed bottom nav appears when content in view (IntersectionObserver), highlights active chapter

#### Chat Widget (ChatWidget.tsx)
- Panel: Scale 0.95→1, translateY 4→0, opacity 0→1 (500ms cubic-bezier(0.22,1,0.36,1))
- FAB: Rotate 90°/scale 0.5 ↔ 0°/scale 1 (300ms), ping animation (scale 1→1.55, opacity 0.45→0, 2.2s infinite) when unseen
- Messages: chatIn (y: 10, scale 0.98, 0.45s cubic-bezier), typing dots bounce

#### Header (Header.tsx)
- Progress bar: scaleX 0→1 based on scroll progress
- Hide on scroll down (>300px), show on scroll up
- Services mega-menu: Dropdown with sidebar (service list) + aside (active service detail), fade/slide (200ms), hover intent (150ms close delay)
- Nav links: .roll hover effect (span translateY -100%)

#### Footer (Footer.tsx)
- Giant "SUMAN" letters: Entrance on scroll into view (yPercent 100→0, stagger 0.08, 1s expo.out), re-triggers on route change

### Animations That Could Delay/Distract Reading

| Animation | Location | Concern |
|-----------|----------|---------|
| Hero word reveal (stagger 0.05s × ~10 words = 500ms) | All pages | Brief delay before headline readable |
| Hero fade-in sequence (delay 0.2s + stagger 0.1s) | All pages (intro) | Subheadline/CTAs appear ~300-500ms after headline |
| POV paragraph scrub | Home, About, Case studies | Text opacity starts at 0.14, only reaches 1 during scroll — may be hard to read initially |
| Lanyard card physics | Home About section | Continuous animation, draggable — could distract from adjacent content |
| Marquee strips | Home, Services | Constant motion, scroll-velocity reactive skew — peripheral distraction |
| Floating art (FloatArt) | Multiple sections | Continuous idle float (sin wave) + scroll scrub — decorative but persistent |
| 3D wall hero | Projects page | Complex 3D transform on scroll, rotating wall — heavy visual motion |
| Sticky card stacking + dimming | Home Work section | Cards scale down and dim as you scroll — content becomes less readable during transition |
| Reviews pagination transition | Home Reviews | Exit/enter animations (380ms + 950ms) — content unavailable during transition |
| Process horizontal pin | Home Process | Pins section, scrubs horizontally — scroll-jacking behavior (user scrolls down, content moves sideways) |
| Toolbox physics | About Toolbox | Continuous physics simulation, draggable chips — highly interactive, may distract from reading |
| Chat widget teaser | All pages | Appears after 4.5s, slides in — interrupts reading |
| Custom cursor | All pages (desktop) | Follows mouse, expands on hover — persistent visual element |

### Respects `prefers-reduced-motion`
- All GSAP animations wrapped in `isCalm()` check (matches `(prefers-reduced-motion: reduce)`)
- CSS `@media (prefers-reduced-motion: reduce)` disables transitions/animations globally
- Lenis smooth scroll disabled when calm
- Toolbox falls back to static grid
- Chat widget ping/message animations disabled

---

## 5. Design System

### Colors (from `globals.css` @theme and `site.ts`)
| Name | Hex | Usage |
|------|-----|-------|
| `--color-lime` | #C8FF00 | Primary accent, CTAs, highlights, active states |
| `--color-paper` | #F5F7F5 | Light section backgrounds, card backgrounds |
| `--color-violet` | #D6FF45 | Secondary accent (AI/automation services), some cards |
| `--color-ink` | #030719 | Primary dark background, dark text on light sections |
| `--color-panel` | #0C1718 | Dark card backgrounds, modals |
| `--color-secondary` | #0F1C16 | Darker accent backgrounds |
| `--color-body` | #A6B0A8 | Body text on dark backgrounds |
| `--color-border` | #24332A | Subtle borders on dark backgrounds |

**Color Pairings per Service/Case** (from data files):
- Automation/AI: bg #D6FF45 (violet), fg #030719 (ink)
- SaaS: bg #030719 (ink), fg #F5F7F5 (paper)
- Fullstack: bg #C8FF00 (lime), fg #030719 (ink)
- Websites: bg #F5F7F5 (paper), fg #030719 (ink)
- Chatbot: bg #D6FF45 (violet), fg #030719 (ink)
- Integration: bg #030719 (ink), fg #F5F7F5 (paper)

### Fonts (from `layout.tsx` and `globals.css`)
- **Display**: Bricolage Grotesque (weights 500, 700, 800) — headings, large numbers, stats
- **Sans**: Instrument Sans (weights 400, 500, 600) — body text, UI
- **Anton**: Anton (weight 400) — outlined stat numerals (counter numbers)

### Spacing & Layout
- **Container (`.wrap`)**: max-width 1280px, padding 20px mobile / 40px tablet+
- **Section Padding**: Typically `py-24 md:py-36` (6rem / 9rem)
- **Border Radius**: `rounded-4xl` (2rem), `rounded-[1.75rem]` (1.75rem), `rounded-[3rem]` (3rem) for major sections
- **Shadows**: `shadow-xl shadow-black/20` to `shadow-2xl shadow-black/50`
- **Grid Systems**: CSS Grid (md:grid-cols-2, lg:grid-cols-3, custom spans for masonry)

### Theme
- **Dark-first**: Default background #030719 (ink), text #A6B0A8 (body)
- **Light sections**: `.paper` class → bg #F5F7F5 (paper), text #030719 (ink)
- **No explicit light/dark mode toggle** — uses fixed dark/light sections

### Reusable Components
| Component | File | Purpose |
|-----------|------|---------|
| `PageMotion` | `motion/anim.tsx` | Wrapper for scroll animations (reveals, counters, POV scrub, hero fade) |
| `Words` | `motion/anim.tsx` | Splits text into `.w > .c` spans for word-level animation |
| `FloatArt` | `motion/FloatArt.tsx` | Decorative image with idle float + scroll scrub |
| `Magnetic` | `motion/FloatArt.tsx` | Hover magnetic effect for buttons/links |
| `SmoothScroll` | `motion/SmoothScroll.tsx` | Lenis + GSAP ScrollTrigger integration |
| `Lanyard` | `home/widgets.tsx` | Draggable portrait card with strap physics |
| `ChartBlock` | `home/widgets.tsx` | Interactive bar chart with filter tabs |
| `ServiceCards` | `home/widgets.tsx` | Service preview cards linking to /services |
| `WorkSection` | `home/WorkSection.tsx` | Sticky stacking project cards + modal |
| `ProcessPin` | `home/ProcessReviews.tsx` | Pinned horizontal process timeline |
| `ReviewsGrid` | `home/ProcessReviews.tsx` | Paginated review carousel |
| `CaseModal` | `home/WorkSection.tsx` | Modal detail view for projects/cases |
| `Marquees` / `MarqueeStrip` | `home/widgets.tsx`, `services/widgets.tsx` | Scroll-velocity reactive marquee |
| `CaseList` | `case/widgets.tsx` | Filterable case study grid |
| `BeforeAfter` | `case/widgets.tsx` | Before/after image slider |
| `CaseFx` | `case/widgets.tsx` | Case detail scroll animations |
| `ChapterNav` | `case/widgets.tsx` | Fixed bottom chapter navigation |
| `Wall` | `projects/widgets.tsx` | 3D screenshot wall hero |
| `Spotlight` | `projects/widgets.tsx` | Featured project 3D entrance |
| `ProjectsExplorer` | `projects/widgets.tsx` | Filterable grid/list with peek |
| `NextSteps` | `projects/widgets.tsx` | Closing CTA cards |
| `ServiceIndex` | `services/widgets.tsx` | Sticky sidebar with scrollspy |
| `FlowSim` | `services/widgets.tsx` | Interactive workflow simulation |
| `Estimator` | `services/widgets.tsx` | Project timeline estimator |
| `ModelCard` | `services/widgets.tsx` | Tilt/spotlight engagement model card |
| `FaqList` | `services/widgets.tsx` | Accordion FAQ |
| `Portrait` | `about/widgets.tsx` | About hero portrait card |
| `Journey` | `about/widgets.tsx` | Timeline with animated road |
| `Toolbox` | `about/widgets.tsx` | Physics-based skill chips |
| `Principles` | `about/widgets.tsx` | Accordion working principles |
| `ChatWidget` | `chat/ChatWidget.tsx` | Floating AI chat assistant |
| `Header` | `chrome/Header.tsx` | Navigation with mega-menu |
| `Footer` | `chrome/Footer.tsx` | Site footer with giant lettering |
| `MobileDock` | `chrome/MobileDock.tsx` | Mobile bottom navigation |
| `Cursor` | `chrome/Cursor.tsx` | Custom cursor (desktop) |
| `Toast` | `chrome/Toast.tsx` | Toast notifications |
| `CopyEmailButton` | `CopyEmailButton.tsx` | Copy email to clipboard |
| `Mock` | `Mock.tsx` | Mock UI previews (chat, chart, shop, flow) |

---

## 6. SEO and Performance

### Meta Tags (from layout.tsx and page metadata)
- **Home**: title: "SUMAN — AI automation, full stack and SaaS developer", description: "AI automation, full stack web apps and SaaS development for founders and growing teams."
- **About**: title: "SUMAN — About"
- **Services**: title: "SUMAN — Services"
- **Projects**: title: "SUMAN — Projects"
- **Case Study Index**: title: "SUMAN — Case studies"
- **Case Study Detail**: Dynamic title: "SUMAN — {name} case study"

### Open Graph / Social
- **Not found**: No `openGraph`, `twitter`, or `icons` metadata exports in any page
- **No** `next-sitemap` config or `robots.txt` in public/
- **No** `manifest.json` for PWA

### Image Optimization
- **Next.js Image** used throughout with `width`/`height`, `sizes`, `priority` for above-fold
- **Formats**: All images are `.webp` (in public/art/, public/work/, public/images/)
- **Responsive**: `sizes` props set on most images
- **Lazy Loading**: `loading="lazy"` on below-fold images, `priority` on hero images
- **Before/After**: Both images loaded, CSS clip-path for comparison

### Performance Considerations
- **Turbopack** enabled for Tailwind (dev)
- **cacheComponents: true**, **partialPrefetching: true** in next.config.ts
- **Font Optimization**: `next/font/google` with variable fonts, subsets latin only
- **Code Splitting**: App Router automatic per-route
- **Heavy Animations**: GSAP + ScrollTrigger + Lenis on every page — significant JS payload
- **3D Wall**: Projects page hero renders 4 columns × ~24 images (doubled) = ~96 img elements
- **Chat Widget**: Loads on every page, fetches `/api/chat` if configured
- **No Service Worker** or offline support found

### Missing SEO Items
- Open Graph tags (og:title, og:description, og:image, og:url)
- Twitter Card tags
- JSON-LD structured data (Person, WebSite, Service, Project)
- Sitemap.xml generation
- robots.txt
- Canonical URLs
- Meta viewport (only in reference HTML, not in Next.js layout)
- Language alternates

---

## 7. Gaps and Observations

### Missing Content a Client Would Expect

| Missing Item | Location | Notes |
|--------------|----------|-------|
| **Real client testimonials** | Home Reviews, Case Studies | All 12 reviews are "Sample client" placeholders |
| **Real project metrics** | Case Studies | All metrics appear to be sample/concept data (disclaimer: "Concept project with sample figures. Swap in your real client work." appears in WorkSection, ProjectsExplorer, CaseList) |
| **Live project links** | Case Studies, Projects | No `liveUrl` or `repoUrl` fields in case data — only screenshots |
| **GitHub/LinkedIn real URLs** | Footer, Header, Chat | Both point to `https://github.com` and `https://linkedin.com` (root domains) |
| **Pricing page** | — | Only estimator tool on /services, no published pricing |
| **Contact form** | — | Only mailto: links, no form endpoint |
| **Blog/Insights section** | — | Not present |
| **Availability/Booking calendar** | — | Chat widget has "Book a call" chip but no calendar integration |
| **Privacy Policy / Terms** | Footer | Not linked |
| **Cookie notice** | — | Not present (though no tracking cookies apparent) |

### Placeholder Content Still in Code

1. **Reviews** (home.ts:75–123): All 12 reviews explicitly labeled "Sample client" with generic roles
2. **Case Study Disclaimer**: Appears in 3 places:
   - WorkSection.tsx:316: "Demo projects and numbers. Swap in your real work."
   - ProjectsExplorer.tsx:399: "Concept projects with sample results. Swap in your real client work."
   - CaseList.tsx:87: "Concept project with sample figures. Swap in your real client work."
   - CaseStudyDetail.tsx:252: "Concept project with sample figures. Swap in your real client work."
3. **GitHub/LinkedIn**: `site.ts` lines 4–5 point to root domains
4. **Chat Welcome**: References "Suman AI Assistant" but no real backend unless OPENAI_API_KEY set
5. **Phone Number**: Hardcoded in Footer.tsx:85 as "01785396746"
6. **Email**: "Suman@bytefied.com" in site.ts
7. **Portrait Image**: `/images/suman.webp` referenced in Lanyard and Portrait components
8. **Chatbot Avatar**: `/images/chatbot.webp` referenced in ChatWidget
9. **Logo**: `/images/logo.png` referenced in Header

### Broken Links / Unfinished Pages

| Issue | Location |
|-------|----------|
| GitHub link → github.com (root) | Footer.tsx:75, site.ts:4 |
| LinkedIn link → linkedin.com (root) | Footer.tsx:80, site.ts:5 |
| No `/api/chat` route found | ChatWidget.tsx:259 calls `/api/chat` but no route file in `src/app/api/chat/` |
| No `robots.txt`, `sitemap.xml`, `manifest.json` | public/ |
| No `vercel.json` or deployment config | Project root |
| Reference HTML files in `/reference/` not used | Build output only uses Next.js App Router |

### Technical Debt / Observations

1. **Heavy Animation Payload**: Every page loads GSAP, ScrollTrigger, Lenis — ~100KB+ gzipped before app code
2. **ScrollTrigger Refresh Storm**: Multiple components call `ScrollTrigger.refresh()` on load/fonts ready/route change — could cause layout thrashing
3. **Lenis Resize Timing**: `SmoothScroll.tsx` has multiple resize/refresh calls (lines 48–60, 72–90) — complex coordination
4. **Client Components Everywhere**: Most interactive components are `"use client"` — increases client bundle
5. **Duplicate Animation Logic**: Marquee logic duplicated in `Marquees` (home) and `MarqueeStrip` (services)
6. **Case Data Split**: Base data in `cases.ts`, extended in `cases.extended.json` — requires both to stay in sync
7. **No Error Boundary**: No error.tsx files in app routes
8. **No Loading States**: Only case-study/[slug] has Suspense fallback
9. **TypeScript Strict**: Enabled, but some `any` types in animation callbacks
10. **Accessibility**: Good ARIA labels on interactive elements, but custom cursor and scroll animations may fail WCAG 2.3.3 (Animation from Interactions) without prefers-reduced-motion (which is respected)

---

*Generated from codebase analysis — all content copied verbatim from source files.*