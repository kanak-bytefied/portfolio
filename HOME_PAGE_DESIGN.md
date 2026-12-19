# Home Page — Section by Section Design Details

This document describes only the **home page** (`src/app/page.tsx`) design, section by section: layout, colors, typography, spacing, content, interactions, motion, and responsive behavior.

No source files were changed while creating this document.

---

## 1. Home Page Order (Quick View)

The home page renders inside `<main id="top">`, wrapped by `<PageMotion>`.

| # | Section | `id` | Component / Source | Background | Text | Vertical Padding | Corner Radius |
|---|---------|------|--------------------|------------|------|------------------|---------------|
| 1 | Hero | `hero` | `src/app/page.tsx` | `bg-ink` | `text-white` | `pt-[5.5rem] md:pt-[7rem] pb-8 md:pb-16` | None (full width) |
| 2 | Trust Strip | `trust` | `src/components/home/TrustStrip.tsx` | `bg-ink` | white | `pt-8 pb-14 md:py-14` | None (border-y) |
| 3 | Selected Work | `work` | `src/app/page.tsx` + `src/components/home/WorkSection.tsx` | `bg-paper` | `text-ink` | `py-14 md:py-28` | `rounded-4xl md:rounded-[3rem]` |
| 4 | Reviews / Testimonials | `reviews` | `src/components/home/ProcessReviews.tsx` (`ReviewsGrid`) | `bg-ink` | white cards | `py-14 md:py-28` | None |
| 5 | Services | `services` | `src/app/page.tsx` + `widgets.tsx` (`ServiceCards`) | `bg-paper` | `text-ink` | `py-14 md:py-28` | None |
| 6 | Why Clients Switch | `why` | `src/app/page.tsx` | `bg-ink` | `text-white` | `py-14 md:py-28` | None |
| 7 | Process | `process` | `src/components/home/ProcessReviews.tsx` (`ProcessPin`) | `bg-paper` | `text-ink` | inner `py-14 md:py-28` | `rounded-4xl md:rounded-[3rem]` |
| 8 | Engagement Models | `engagement` | `widgets.tsx` (`EngagementModels`) | `bg-ink` | `text-white` | `py-14 md:py-28` | None |
| 9 | Tech / Tools | `tech` | `widgets.tsx` (`TechTools`) | `bg-paper` | `text-ink` | `py-10 md:py-16` | None |
| 10 | About | `about` | `src/app/page.tsx` | `bg-ink` | `text-white` | `py-14 md:py-28` | `rounded-4xl md:rounded-[3rem]` |
| 11 | FAQ | `faq` | `src/app/page.tsx` + `FaqList` | `bg-paper` | `text-ink` | `py-14 md:py-28` | None |
| 12 | Final CTA | `contact` | `src/app/page.tsx` | `bg-accent` | `text-ink` | `py-14 md:py-28` | `rounded-4xl md:rounded-[3rem]` |

**Visual rhythm:** the page alternates dark (`ink`) and light (`paper`) sections, then closes with an orange (`accent`) CTA. Corner rounding is inconsistent by design in the current code: Work, Process, About, and Final CTA are rounded; Trust, Reviews, Services, Why, Engagement, Tech, and FAQ are flat/full-width.

Section theme tokens are centralized in `src/components/home/sectionTheme.ts`:

```ts
hero:         { bg: "bg-ink",    fg: "text-white" }
trust:        { bg: "bg-ink",    fg: "text-white" }
work:         { bg: "bg-paper",  fg: "text-ink" }
testimonials: { bg: "bg-ink",    fg: "text-white" }
services:     { bg: "bg-paper",  fg: "text-ink" }
whyMe:        { bg: "bg-ink",    fg: "text-white" }
process:      { bg: "bg-paper",  fg: "text-ink" }
engagement:   { bg: "bg-ink",    fg: "text-white" }
tech:         { bg: "bg-paper",  fg: "text-ink" }
about:        { bg: "bg-ink",    fg: "text-white" }
faq:          { bg: "bg-paper",  fg: "text-ink" }
cta:          { bg: "bg-accent", fg: "text-ink" }
```

---

## 2. Global Design System (Used on Home)

### 2.1 Colors
Defined in `src/app/globals.css` under `@theme`:

| Token | Value | Usage on Home |
|-------|-------|----------------|
| `--color-accent` | `#FF7A1A` | Primary orange: CTAs, highlighted hero line, stat numbers, result numbers, active states, CTA section background |
| `--color-accent-soft` | `#FFB36B` | Hero second orb, soft highlights |
| `--color-accent-ink` | `#C2410C` | Defined token (not visibly used on home) |
| `--color-paper` | `#F7F5F2` | Light section backgrounds, trust platform cards |
| `--color-ink` | `#030719` | Dark section backgrounds, dark text on paper, primary button text/bg |
| `--color-panel` | `#0F1218` | Dark cards (work cards, review cards, why cards, engagement cards) |
| `--color-secondary` | `#141821` | Header mega-menu hover/active state |
| `--color-body` | `#A9B0BC` | Muted body text on dark backgrounds |
| `--color-body-paper` | `#3D4640` | Muted small text on light/paper cards |
| `--color-border` | `#262B36` | Border token (components mostly use white/ink alpha borders directly) |

Other global styles:
- `html` / `body` background: `#030719`
- Base body text color: `var(--color-body)` (`#A9B0BC`)
- Body font: `Instrument Sans`
- `::selection`: accent background, ink text
- `:focus-visible`: `2px solid var(--color-accent)`, offset `4px`
- `.paper :focus-visible`: outline uses `var(--color-accent-soft)`
- `body { overflow-x: clip }`

### 2.2 Fonts
Loaded in `src/app/layout.tsx` via `next/font/google`:

| CSS Variable | Font | Weights | Used For |
|--------------|------|---------|----------|
| `--font-display` | Bricolage Grotesque | 500, 700, 800 | Headings (`h2.h2`), hero `h1`, card titles, stat numbers, big CTA |
| `--font-sans` | Instrument Sans | 400, 500, 600 | Body copy, labels, buttons, nav |
| `--font-anton` | Anton | 400 | Globally loaded (used by `.stat-number` / about journey styles, not on home sections currently) |

### 2.3 Layout Container
`.wrap` in `globals.css`:
- `max-width: 1280px`
- centered (`margin: 0 auto`)
- horizontal padding: `20px` on mobile, `40px` at `md` (768px+)

Standard section vertical padding:
- Mobile: `py-14` = `56px`
- Desktop (`md+`): `py-28` = `112px`
- Exceptions: Hero, Trust Strip, Tech Tools (see each section)

Default Tailwind radius values used:
- `rounded-xl` = `12px`
- `rounded-2xl` = `16px`
- `rounded-3xl` = `24px`
- `rounded-4xl` = `32px`
- `rounded-[3rem]` = `48px`

### 2.4 Shared Heading Style (`.h2`)
Applied to most section headings (`SectionHeader`, Process, About, FAQ, Reviews):
- `font-family: var(--font-display)`
- `font-weight: 800`
- `font-size: clamp(2.5rem, 6.4vw, 5.75rem)` (40px → 92px)
- `line-height: 0.95`
- `letter-spacing: -0.035em`
- `text-wrap: balance`
- Color: `var(--color-paper)` by default (bright on dark sections)
- On `.paper`, `.bg-paper`, `.bg-accent`, `.bg-accent-soft`: color becomes `var(--color-ink)`

### 2.5 Shared Motion System
- **PageMotion** (`src/components/motion/anim.tsx`):
  - Wraps the page in a `<div>`.
  - `.reveal` headings: each word's inner `.c` span animates from `yPercent: 115`, `rotate: 6` → natural position, `duration: 1`, `stagger: 0.05`, `ease: "expo.out"`, triggered when heading top reaches `85%` of viewport.
  - `[data-count]` counters: counts from `0` to the data value over `1.8s` with `power3.out` when the element top reaches `90%` viewport. The suffix is rendered in a separate span and is not animated.
  - `intro` prop is `false` on home, so `.hfade` intro animation is not active on home.
  - `.pov` word scrub exists globally but is not used on home.
  - All motion is skipped when `prefers-reduced-motion: reduce` (`isCalm()`).
- **Words** (`anim.tsx`): splits text into `<span class="w"><span class="c">word</span></span>` with spaces preserved, enabling the word-rise reveal. CSS `.split .w` uses `display: inline-block; overflow: hidden; vertical-align: top; padding: 0 0.04em 0.14em; margin-bottom: -0.14em`.
- **Magnetic** (`src/components/motion/FloatArt.tsx`): on fine-pointer, non-reduced-motion devices, follows the pointer slightly (`translate` by 25% of X offset and 35% of Y offset from center) and resets on pointer leave.
- **Lenis smooth scroll** (`src/components/motion/SmoothScroll.tsx`): `lerp: 0.085`; same-page `#hash` links scroll smoothly over `1.6s` with `-90px` offset (anchor `#top` scrolls to 0).
- **Reduced motion:** global CSS disables all transitions/animations under `prefers-reduced-motion: reduce`; JS effects check `isCalm()`.
- **Grain overlay** (`.grain`): fixed full-screen SVG noise, `opacity: 0.05`, `z-index: 70`, `pointer-events: none`.
- **Custom cursor** (`Cursor.tsx`): only on `(hover: hover) and (pointer: fine)`. `#cur` is a 40px ring with accent border and `mix-blend-mode: difference`; `#dot` is a 6px accent dot. The ring smoothly follows with lerp `0.16`. Elements with `[data-cur]` expand the ring to 88px and show optional text (not used on home itself).
- **HomeFx** (`LoaderFx.tsx`): runs over `#top`; currently only targets `.pop` and `.tick` elements, which do not exist on the home page sections currently, so it has no visible effect on home.
- **HeroTitleDriftFx** exists in `LoaderFx.tsx` (scroll-scrubbed `#htitle` line drift) but is **not mounted** on the home page currently (it is used on About/Projects/Case Study pages via `HeroTitleDriftFx`).

---

## 3. Global Home Shell (Rendered Around the Home Page)

Defined in `src/app/layout.tsx`; these surround every page including home.

### 3.1 Header / Top Navigation (`src/components/chrome/Header.tsx`)
- Fixed floating pill navigation: `fixed top-3 inset-x-0 z-60`, hides by translating `-120%` when scrolling down past `300px`, returns on scroll up.
- Top scroll progress bar: fixed at very top, `3px` tall, accent color, scales horizontally with page scroll progress.
- Nav container: `rounded-full`, `bg-ink/70`, `backdrop-blur-xl`, `border border-white/10`, padding `pl-6 pr-2 py-3`.
- Left: logo image `/images/logo.png`, height `36px` mobile / `40px` desktop.
- Desktop nav (`md+`): links `Home`, `Services`, `Projects`, `Case Study`, `About`; `gap-8`, `15px` text. Active link is `text-accent`. Hover uses a rolling label animation (`.roll`, two stacked labels slide up).
- `Services` has a chevron and a mega-menu dropdown:
  - Opens on hover/focus, closes with a 150ms delay.
  - White panel, `rounded-2xl`, border `ink/10`, deep shadow; max height `calc(100dvh - 116px)` with vertical scroll.
  - Left column: "My Services" label, 2-column grid of all 6 services with custom line icons, name, 2-line blurb, hover arrow; active/hover row uses `bg-secondary`.
  - Right aside (desktop `lg+` only): dark `bg-secondary` panel with radial accent gradient, active service icon, "How we can help", service name, headline, weeks badge, "See Details" link, and "Discuss your project" link at the bottom.
- Right side: optional social links (hidden while URLs are empty) and a magnetic pill CTA `Let's talk` → `/#contact` (`bg-accent text-ink`, `rounded-full`, `px-5 py-2.5`, `text-sm`).
- On mobile, desktop links are hidden; only logo + `Let's talk` remain in the top bar.

### 3.2 Mobile Dock (`src/components/chrome/MobileDock.tsx`)
- Fixed bottom navigation visible only below `md` (`md:hidden`), inset `12px` from sides, respects `safe-area-inset-bottom`, `z-60`.
- Floating rounded bar: `rounded-[1.35rem]`, `bg-ink/85`, `backdrop-blur-xl`, `border-white/10`, padding `6px`, shadow.
- 5 links (Home, Services, Projects, Case Study, About), each `min-height: 44px`:
  - Icon in a `32px` rounded box (`rounded-xl`); active: accent box with ink icon, inactive: `bg-white/5` with white/70 icon.
  - Label `11px`, semibold; active accent, inactive white/55.

### 3.3 Footer (`src/components/chrome/Footer.tsx`)
- `pt-20 pb-8 overflow-hidden`, dark page background.
- Top grid: `grid-cols-2 md:grid-cols-3 gap-10`:
  1. Tagline in `text-white/60 max-w-xs`.
  2. Navigation links list (`space-y-2`, each row min-height `44px`, `15px`).
  3. Contact list: social/platform links (rendered only when set), phone, email; each row min-height `44px`, `15px`.
- Giant brand wordmark: `S U M A N` spread edge to edge, `font-display font-extrabold`, `leading-[.8]`, `text-[22vw] xl:text-[17.5rem]`, accent color. Letters start at `yPercent: 100` and rise in with `stagger: 0.08`, `duration: 1`, `expo.out` when the wordmark top passes `98%` of viewport.
- Bottom bar: separated by `border-t border-white/15`, `text-sm text-white/50`; left `© 2026 SUMAN`, middle legal links `Privacy Policy` and `Terms`, right `Back to top` (`#top`).
- The layout adds a mobile-only spacer (`dock height + safe area + 1rem`) so content can scroll above the dock.

### 3.4 Floating Chat Widget (`src/components/chat/ChatWidget.tsx`)
- Fixed bottom-right, above the mobile dock: `right-4 bottom-[calc(var(--dock-height)+safe-area+12px)] md:right-6 md:bottom-6`, `z-85`.
- Toggle button: `48px` (mobile) / `56px` (md+) circle, accent background, ink icon, `ring-2 ring-ink`, shadow; has a pinging accent halo on md+ and a small `20px` badge at top-right. Shows robot avatar when closed, close icon when open.
- Panel: `width: min(384px, calc(100vw - 2rem))`, `height: min(560px, calc(100svh - 14rem))` mobile / `calc(100svh - 7.5rem)` desktop; `rounded-[1.75rem]`, `border-white/10`, `bg-ink`, large shadow; opens from bottom-right.
- Header: `bg-white/4`, robot avatar `40px`, display-font name, online status with ping dot, reset and close icon buttons.
- Messages: bot bubbles `bg-white/10 text-paper rounded-2xl rounded-bl-md`; user bubbles `bg-accent text-ink rounded-2xl rounded-br-md`; entry animation `.chat-msg` (`0.45s cubic-bezier(.22,1,.36,1)`).
- Suggestion chips above input; input row has rounded dark input and `40px` accent send button.

### 3.5 Toast (`src/components/chrome/Toast.tsx`)
- Fixed bottom-center pill, `bg-paper text-ink`, shadow, `z-85`; used by Copy email button in Final CTA. Slides up and fades out after `2.4s`.

---

## 4. Section 1 — Hero (`#hero`)

**Source:** `src/app/page.tsx` (lines 81–169)  
**Data:** inline copy + `HERO_PROOF` from `src/data/site.ts`

### Layout & Background
- `<section id="hero">` with `bg-ink`, relative, `flex flex-col justify-start overflow-hidden`.
- Height: `md:min-h-svh` (at least full small viewport height on desktop/tablet); mobile grows with content.
- Padding: `pt-[5.5rem] md:pt-[7rem]` (88px / 112px), `pb-8 md:pb-16` (32px / 64px). This top padding clears the fixed header.
- Two decorative blurred orange orbs behind content (`class="orb"`, `aria-hidden`):
  1. Top-left: `top: -12%`, `left: -8%`, `width/height: 42vw`, max `520px`. Background: radial gradient of `var(--color-accent)` fading to transparent at 55%.
  2. Right side: `top: 24%`, `right: -12%`, `width/height: 34vw`, max `420px`. Background: radial gradient of `var(--color-accent-soft)` to transparent, `animationDelay: -2s`.
  - `.orb` is `position: absolute; border-radius: 50%` with `float` (8s vertical float) and `pulse-glow` (6s opacity/blur pulse) animations.

### Content (Centered Column)
Inside `.wrap relative w-full text-center flex flex-col items-center`:

1. **Headline** (`h1#htitle`):
   - `font-display font-extrabold uppercase leading-[.86] tracking-[-.045em]`
   - Size: `text-[10vw] md:text-[10.4vw] xl:text-[8rem]` (128px cap at xl)
   - `flex flex-col items-center`; each line is a block span with `whitespace-nowrap`:
     - Line 1: `I build` — white.
     - Line 2: `software that` — `text-accent` (orange).
     - Line 3: `works alone` — white.
   - Each line wraps its text in `<Words>` from `PageMotion` (`anim.tsx`). No `.reveal` class is applied to the hero `h1`, so the word-rise animation is not triggered here; the heading is static.
   - Comment in code notes line widths are sized so the longest line ("software that") stays inside `.wrap` at every breakpoint.

2. **Subtitle block** (`.hfade mt-8 text-center`):
   - Paragraph: `text-lg md:text-xl text-body max-w-xl mx-auto`.
   - Copy: "I'm **Suman**, a developer for **AI automation**, full stack web apps and SaaS, working with founders and growing teams. Tell me the problem and I'll build the system."
   - Inline highlights: `Suman` and `AI automation` are each wrapped in `bg-accent text-ink px-2 py-0.5 rounded decoration-clone`; `AI automation` also has `whitespace-nowrap`.

3. **Button row** (`mt-8 grid grid-cols-2 gap-3 min-w-0`):
   - Two equal-width buttons side-by-side, each wrapped in `<Magnetic>`:
     - **Primary:** `See selected work` → `#work`. `rounded-full bg-accent text-ink font-semibold px-7 py-4 text-center`, `min-h-[44px]`.
     - **Secondary:** `Start a project` → `#contact`. `rounded-full border border-white/25 px-7 py-4 text-center`, `min-h-[44px]`, transparent background with white text.

4. **Hero proof strip** (`.hfade mt-4 flex min-w-0 items-center gap-3 text-left`):
   - Avatar image: `/images/suman.webp`, `44×44px`, `rounded-full object-cover object-center ring-2 ring-accent`.
   - Text block:
     - Name: `Suman Patwary` — `text-[15px] font-medium text-white`.
     - Role line: `Work directly with the developer, first call to launch` — `text-sm text-body`.

### Motion
- Orbs animate continuously (float + glow pulse).
- Hero text uses `.hfade` class, but since `PageMotion` is used with default `intro={false}` on home, no entrance animation runs.
- Magnetic effect applies to both buttons on fine-pointer devices.

---

## 5. Section 2 — Trust Strip (`#trust`)

**Source:** `src/components/home/TrustStrip.tsx`  
**Data:** `STATS`, `PLATFORM_PROOF` from `src/data/site.ts`

### Layout & Background
- `<section id="trust">` with `bg-ink`, `border-y border-white/10`, padding `pt-8 pb-14 md:py-14`.
- Accessible heading: visually hidden `<h2 id="trust-heading" class="sr-only">Trust indicators</h2>`.
- Inner wrappers: `.wrap` → `mx-auto max-w-4xl`.

### Stats Row
- `<dl class="mx-auto max-w-3xl grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">`
- 4 stats, each centered:
  - Value + suffix: `font-display font-extrabold uppercase text-3xl md:text-5xl text-accent`.
  - Value `<span data-count={stat.value}>` so the global counter animation counts up when the element reaches 90% viewport.
  - Label: `mt-1 text-body text-sm font-medium`.
- Content:
  1. `780+` — Projects shipped
  2. `6+` — Years building
  3. `60+` — Happy clients
  4. `87%` — Repeat clients

### Platform Proof Cards
- Container: `mt-12 md:mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6`.
- Only rendered when `profileUrl` has a real value (`hasRealValue`). Currently 2 cards: Fiverr and Upwork.
- Each card is an `<a>` linking to the profile in a new tab:
  - `flex flex-col rounded-[1.75rem] bg-paper p-4 md:p-7 text-ink gap-3 md:gap-4`
  - `shadow-xl shadow-black/30`, `border border-white/10`
  - Transition on `translate, box-shadow, border-color` `300ms`
  - Hover: `-translate-y-1`; shadow darkens on desktop (`md:hover:shadow-black/40`); background toggles `hover:bg-white` on mobile and back to `md:hover:bg-paper` on desktop.
- Card header (`flex items-center gap-4`):
  - Icon tile: `40×40px` mobile / `56×56px` desktop, `rounded-2xl md:rounded-xl`, `bg-white`, `shadow-sm`.
  - Brand icon size `26`: Fiverr `#1DBF73`, Upwork `#14A800`.
  - Platform name: `font-display text-lg md:text-[22px] font-extrabold`.
- Metrics row (`md:mt-6 flex items-center gap-3 md:gap-6`):
  - Rating group (`flex-1 flex items-center gap-2`): accent star `20px` (`md:22px`), rating number `font-display text-3xl md:text-[44px] font-extrabold tabular-nums`, label `rating` in `text-sm text-body-paper`.
  - Vertical divider: `w-px bg-ink/15 h-5 md:h-6`.
  - Jobs group (`flex-1 flex items-center gap-2`): number `font-display text-3xl md:text-[44px] font-extrabold tabular-nums` and label `jobs completed` in `text-sm text-body-paper`.
  - Values: Fiverr `5.0` rating / `120+` jobs completed; Upwork `5.0` / `90+`.
- Card footer (`md:mt-6 border-t pt-4 flex items-center justify-between`):
  - Label `View profile` — `font-semibold text-[15px] text-ink`.
  - Circular arrow button: `h-9 w-9` (36px), `rounded-full bg-ink text-white`, hover `bg-accent text-ink`, transition `300ms`, `ArrowIcon` `16px`.

### Motion
- `gsap.from` on direct children of the section: `y: 24`, `opacity: 0`, `duration: 0.8`, `stagger: 0.1`, `expo.out`, triggered once when section top hits `90%` viewport.
- Stat numbers count up via global `[data-count]` animation.

---

## 6. Section 3 — Selected Work (`#work`)

**Source:** `src/app/page.tsx` + `src/components/home/WorkSection.tsx` + `src/components/Mock.tsx`  
**Data:** `WORK_SECTION` from `src/data/home.ts`; `HOME_WORK` (4 cases: FlowDesk, Ledgerly, CafeRoute, LeadPilot) from `src/data/cases.ts`

### Section Frame
- `<section id="work" class="bg-paper text-ink rounded-4xl md:rounded-[3rem] py-14 md:py-28">` inside `.wrap`.
- Rounded light "paper" panel, contrasting with dark page background.

### Section Header
Uses shared `SectionHeader` (`src/components/home/SectionHeader.tsx`):
- Layout: `flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6`.
- Heading (`h2.h2.split.reveal` with `<Words>`): "Selected work, with the story behind it" (display font, up to 92px; dark ink on paper).
- Subtext: `mt-4 text-lg text-body max-w-xl` — "Four builds. Each card shows the problem, result and stack — open a case study for the full story."
- Right link: `View all projects` → `/projects`, `inline-flex items-center gap-1.5 min-h-[44px] font-semibold text-[15px] text-body whitespace-nowrap hover:underline`, with `ArrowIcon` `16px`.

### Work Grid
- Grid: `grid gap-6 lg:grid-cols-2 lg:gap-8`.
- 4 cards, each `<article class="scard ...">`:
  - Layout: `flex flex-col gap-5`, `rounded-4xl` (32px), `border border-white/10`, `bg-panel` (#0F1218), `p-5 md:p-6`, `text-white`, `shadow-xl shadow-black/20`.
  - Hover: `-translate-y-1`, `border-white/30`, transition `300ms` on translate and border color.
- **Card preview area** (`div.view`):
  - `flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 max-h-[150px]`.
  - Inside, a wrapper span scales the mock art by breakpoint: `scale-90 sm:scale-95 lg:scale-75 xl:scale-100`, centered `origin-center`.
  - Mock art (`Mock.tsx`) variants:
    - `chat`: white rounded card with two chat bubbles (one paper, one accent) and caption "Drafted by AI, approved by a person".
    - `chart`: white card with "Monthly revenue", `$48,200`, and 8 bars.
    - `shop`: white phone-style card with "Your order", 3 items, and "Pay $12" button.
    - `flow`: stacked white steps with offset left margins and accent dots.
  - Shared mock box: `rounded-xl bg-white text-[#030719] shadow-2xl`.
- **Card body** (`flex flex-1 flex-col gap-4`):
  - Meta line: `{category} · {year}` — `text-sm text-body`.
  - Project name: `h3` `mt-1 font-display text-3xl font-extrabold tracking-tight`.
  - Big result metric: `font-display text-7xl sm:text-8xl leading-none font-extrabold text-accent` (result number), followed by `mt-2 text-sm text-body` (result label).
  - Problem line: `line-clamp-2 text-body`; starts with semibold `Problem: ` label. Clamped to 2 lines.
  - Stack chips row: `flex flex-nowrap gap-2 overflow-x-auto -mb-1 pb-1 scrollbar-hide`; each chip `rounded-full border border-white/20 px-3 py-1 text-sm text-body whitespace-nowrap`.
  - Actions row at bottom (`mt-auto flex gap-3 pt-2`):
    - `Live project` (only when `liveUrl` is set; none of the 4 current home cases define one, so hidden) — accent pill, `rounded-full bg-accent px-6 py-3 font-semibold text-ink min-h-[44px]`, external link.
    - `Read case study` → `/case-study/{slug}` — `rounded-full border border-white/25 px-6 py-3 font-semibold text-white min-h-[44px]`, hover `border-white/60`.
- **Disclaimer** below grid: `mt-4 text-sm text-ink/50` — "Demo projects and numbers. Swap in your real work."

### Motion
- Cards `.scard` reveal on enter once: `gsap.from` `y: 24`, `autoAlpha: 0`, `duration: 0.6`, `ease: "power2.out"`, `stagger: 0.1`, trigger at first card top `85%` viewport; `clearProps` after animation so hover transforms work normally.
- Heading words rise via `.reveal` + `<Words>`.

### Note
- `CaseModal` is exported from `WorkSection.tsx` and used by the Projects page, but it is not rendered on the home page itself.

---

## 7. Section 4 — Reviews / Testimonials (`#reviews`)

**Source:** `src/components/home/ProcessReviews.tsx` (`ReviewsGrid`)  
**Data:** `REVIEWS_SECTION`, `REVIEWS` from `src/data/home.ts`; `PLATFORM_PROOF` from `src/data/site.ts`

### Section Frame
- `<section id="reviews" class="bg-ink py-14 md:py-28 overflow-hidden">` (only background class from theme is used; no explicit `text-white` on section).
- Inside `.wrap`.

### Section Header
Shared `SectionHeader`:
- Heading: "What clients say after launch" (`.h2` defaults to paper/white on dark background).
- Subtext: "Real client reviews after launch — featured reviews below." (`text-lg text-body max-w-xl`).
- Link: "Read more reviews" → Fiverr profile URL (or `#` fallback), opens in new tab (`target="_blank"`, `rel="noopener noreferrer"`), `ArrowIcon`.

### Review Cards
- Selection: filter `REVIEWS` where `featured` is true, then take first 6; if none marked, take first 6 of all reviews. Currently all 12 sample reviews are marked `featured`, so 6 are shown.
- Scroller: `flex flex-nowrap gap-3 overflow-x-auto snap-snap-x snap-mandatory -mb-1 pb-8 scrollbar-hide`. Horizontal snap scrolling at every breakpoint.
- Each card `<figure>`:
  - `relative overflow-hidden shrink-0 snap-start min-w-[85vw] rounded-4xl border p-6 md:p-10 flex flex-col gap-4 shadow-xl shadow-black/20`.
  - Background `bg-panel`, text `text-white`.
  - Border: first card `border-accent`; all other cards `border-white/10`.
  - Because `min-w-[85vw]` applies at all sizes, desktop also shows a horizontally scrollable card strip with the next card peeking.
- Card content, top to bottom:
  1. Star row: `flex gap-1 text-xl text-accent`, `role="img"`, `aria-label="{rating} out of 5"`, renders `rating` stars (`StarIcon` `h-5 w-5`).
  2. Quote: `blockquote` with `font-display font-bold text-[17px] leading-snug text-white flex-1`. Quotes are wrapped in literal double quotes in the data.
  3. Author row (`mt-auto flex items-center gap-3`):
     - Avatar: if `avatarUrl` exists, `32×32px` rounded image; otherwise a `32×32px` circle `bg-ink text-white` with initials (first letter of up to two name words, uppercase). Currently all authors are "Sample client" with no avatar URL, so initials `SC` appear.
     - Text stack: author name `font-semibold text-[15px] text-white`; role (and optional company) `text-sm text-white`; optional source in `ml-auto block text-sm font-medium text-accent`.
     - Optional screenshot link (only if `screenshotUrl` is set): "View review" + `ArrowIcon`, white text hover accent.
- **Dot indicators** below the scroller:
  - `mt-2 flex justify-center gap-1.5`.
  - One `6px` dot per shown review; active dot `bg-accent`, inactive `bg-white/30`, transition colors `300ms`.
  - Active state is updated by an `IntersectionObserver` on the scroller root with `threshold: 0.5` (whichever card is at least half visible sets `activeIndex`). Dots are indicator buttons with `aria-label="Review N"` and `aria-current` on active; they have no click handler.

### Motion
- Cards reveal on enter once: `y: 24`, `autoAlpha: 0`, `duration: 0.6`, `power2.out`, `stagger: 0.08`, trigger at grid top `85%`, `clearProps`.
- Heading words rise via `<Words>`.

### Content State
- Current review data is placeholder/sample content: author is `Sample client`, rating `5`, no company/source/avatar/screenshot values. Those optional UI elements are hidden until data is filled.

---

## 8. Section 5 — Services (`#services`)

**Source:** `src/app/page.tsx` + `src/components/home/widgets.tsx` (`ServiceCards`)  
**Data:** `SERVICES_SECTION` from `src/data/home.ts`; `SERVICES` (6 items) from `src/data/services.ts`

### Section Frame
- `<section id="services" class="bg-paper text-ink py-14 md:py-28">` inside `.wrap`.

### Section Header
Shared `SectionHeader`:
- Heading: "My Services".
- Subtext: "Six ways I can help — pick a card to see the full details."
- Link: "All services" → `/services`.

### Service Cards
- Grid: `grid gap-4 grid-cols-2 md:grid-cols-3` (2 columns on mobile, 3 from md up), 6 cards in source order.
- Each card is a `<Link href="/services#{id}">` wrapping an `<article>`:
  - `svc-card flex flex-col gap-3 min-h-[140px] rounded-xl border border-ink/20 bg-white p-4 shadow-sm`
  - Hover: `-translate-y-1`, `border-accent`, transition `300ms` on translate/border color.
- Card content:
  - Icon tile: `h-10 w-10 rounded-xl bg-ink text-white`, icon size `20`.
    - Mapping: automation → `SiN8N`, saas → `SiNextdotjs`, fullstack → `SiReact`, websites → `SiTailwindcss`, chatbot → `SiClaude`, integration → `SiZapier`.
  - Title: `h3` `font-display font-bold text-[16px] tracking-tight text-ink line-clamp-2`.
  - Blurb: `hidden md:block text-base text-ink leading-relaxed line-clamp-2` (hidden on mobile; visible from md up).
  - Duration pill at bottom (`mt-auto`): `rounded-full border border-ink/30 px-3 py-1 text-sm font-semibold text-ink` showing `{weeks} week` or `weeks` (e.g., "2 weeks", "6 weeks", "1 week").
- Six services, delivery time, and short blurbs:
  1. AI agents and automation — 2 weeks — "Chat agents, lead follow-up, inbox triage and reporting that runs without you."
  2. SaaS product development — 6 weeks — "Sign-up, billing, roles and dashboards, taken from idea to paying users."
  3. Full stack web apps — 4 weeks — "Custom portals, booking systems and internal tools with a clean API."
  4. Websites of any kind — 2 weeks — "Business sites, landing pages, portfolios and stores that load fast."
  5. AI chatbots and RAG search — 3 weeks — "A bot that answers from your own documents and hands off to a human."
  6. API and CRM integration — 1 week — "Connect the tools you already pay for so nobody copies data by hand."

### Motion
- Cards reveal on enter once: `y: 24`, `autoAlpha: 0`, `duration: 0.6`, `power2.out`, `stagger: 0.08`, trigger at first card top `85%`, `clearProps`.
- Heading words rise via `<Words>`.

---

## 9. Section 6 — Why Clients Switch (`#why`)

**Source:** `src/app/page.tsx` (lines 209–244)  
**Data:** `WHY_CLIENTS_SWITCH_SECTION`, `WHY_CLIENTS_SWITCH` from `src/data/home.ts`

### Section Frame
- `<section id="why" class="bg-ink text-white py-14 md:py-28">` inside `.wrap`.

### Section Header
Shared `SectionHeader`:
- Heading: "Why clients switch to me".
- Subtext: "One builder who owns it from first call to launch — no hand-offs, no surprises."
- Link: "How I work" → `/services#compare`.

### Cards
- Grid: `grid md:grid-cols-3 gap-6` (single column mobile, 3 columns from md).
- 3 cards (`article`):
  - `flex h-full flex-col rounded-3xl bg-panel border border-white/10 p-5`.
  - No hover transform on these cards.
- Card content:
  - Top row: `flex items-center gap-2 mb-6`:
    - Number badge: `h-9 w-9` (36px) circle, `rounded-full bg-accent text-ink font-display font-bold text-sm`, showing `1`, `2`, `3`.
    - Objection label: italic, `text-[14px] leading-relaxed text-body`.
  - Answer heading: `h3` `font-display font-bold text-[18px] md:text-3xl text-white leading-snug`.
- Content:
  1. Label: "My developer disappeared." → Answer: "You get a written update every working day, even when the news is small."
  2. Label: "It broke after launch." → Answer: "30 days of free fixes, plus docs so anyone can maintain it."
  3. Label: "The price kept growing." → Answer: "Fixed scope and fixed quote before I write a line of code."

### Motion
- Cards are static (no GSAP reveal class on these articles).
- Heading and subtext reveal: heading words rise via `.reveal`; link is static.

---

## 10. Section 7 — Process (`#process`)

**Source:** `src/components/home/ProcessReviews.tsx` (`ProcessPin`)  
**Data:** `PROCESS_SECTION`, `PROCESS_STEPS` from `src/data/home.ts`

### Section Frame
- `<section id="process" class="relative bg-paper text-ink rounded-4xl md:rounded-[3rem] overflow-hidden">`.
- Inner `.wrap` has `py-14 md:py-28`.

### Header
- Heading: `<h2 class="h2 split reveal">` containing plain text "How I build" (not wrapped in `<Words>`, so no word-rise animation triggers; it renders as a standard `.h2`).
- Subtext: `mt-4 text-ink text-lg max-w-xl` — "Fixed scope up front, live previews at every step."

### Steps Grid
- Container: `mt-8 relative grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6` (vertical stack on mobile, 5 equal columns from md).
- Connector lines behind cards (`-z-10`):
  - Desktop (`hidden md:block`): horizontal `1px` line `absolute inset-x-0 top-1/2 bg-ink/20`.
  - Mobile (`block md:hidden`): vertical `1px` line `absolute left-[16px] inset-y-0 bg-ink/20`.
- 5 steps (`PROCESS_STEPS` entries `[title, timing, description]`), each `<article class="step ...">`:
  - `relative flex flex-col gap-2 rounded-xl border border-ink/20 text-ink p-4 pl-10`.
  - Steps after the first add `mt-5` (20px top margin).
  - Number badge: `absolute left-[16px] top-1/2 -translate-y-1/2 z-10 h-8 w-8` (32px) circle, `rounded-full bg-ink text-accent font-display font-bold text-[15px]`.
  - Timing pill row: `mt-1 flex items-start gap-3`; pill `shrink-0 rounded-full border border-ink/30 px-3 py-1 text-xs font-medium text-ink`.
  - Title: `h3` `font-display font-bold text-lg text-ink tracking-tight`.
  - Description: `p` `text-[15px] leading-relaxed line-clamp-2 text-ink`.
- Steps content:
  1. Discover — Day 1 to 3 — "A call, your current workflow and the one number that should improve."
  2. Plan and design — Week 1 — "Scope, fixed quote, user flows and a clickable design you approve."
  3. Build — Week 2 onward — "Short cycles with a live preview link, so you test while I build."
  4. Automate and test — Before launch — "Connect the tools, break things on purpose, check speed and security."
  5. Launch and support — 30 days — "Deploy, hand over docs and fix whatever real users find."

### Motion
- `.step` reveal on enter once: `y: 24`, `autoAlpha: 0`, `duration: 0.6`, `power2.out`, `stagger: 0.08`, trigger at grid top `85%`, `clearProps`.
- Layout is static after reveal (despite component name `ProcessPin`, current implementation is a simple static grid, not a pinned scroll scene).

---

## 11. Section 8 — Engagement Models (`#engagement`)

**Source:** `widgets.tsx` (`EngagementModels`)  
**Data:** `ENGAGEMENT_MODELS_SECTION` from `src/data/home.ts`; `MODELS` from `src/data/services.ts`; contact email from `CONTACT_CHANNELS`/`SITE`

### Section Frame
- `<section id="engagement" class="bg-ink text-white py-14 md:py-28">` inside `.wrap`.

### Section Header
Shared `SectionHeader`:
- Heading: "How we can work together".
- Subtext: "A fixed project with a set scope, a monthly partner for ongoing work, or a one-week sprint to test an idea."
- Link: "Compare in detail" → `/services#models`.

### Model Cards
- Grid: `grid md:grid-cols-3 gap-6`.
- 3 cards (`article.engagement-card`):
  - `flex h-full flex-col rounded-3xl bg-panel p-5 pt-4`
  - Border: featured/badge card uses `border-accent`; others `border-white/10`.
  - Hover: `-translate-y-1`; border becomes `border-accent` (badge card) or `border-white/30` (others); transition `300ms` on translate/border-color.
- Optional badge (only Monthly partner has one):
  - `mb-6 inline-flex items-center rounded-full border border-accent bg-ink text-accent px-3 py-1 text-[13px] font-semibold uppercase tracking-tight` — "Ongoing work".
- Card content:
  - Name: `h3` `font-display font-bold text-[24px] text-white`.
  - Subtitle: `mt-4 text-lg text-body leading-relaxed`.
  - Feature list: `ul mt-6 flex-1 space-y-2`; each `li` `flex gap-2` with accent `CheckIcon` `h-4 w-4` and `text-[15px] leading-relaxed text-body` text.
  - CTA: mailto link to site email with subject `Project enquiry: {model name}`; class `mt-auto mt-[20px] inline-block rounded-full border border-white/25 px-7 py-3 font-semibold text-sm text-white transition-colors hover:bg-white hover:text-ink` — label "Start this".
- Three models:
  1. **Fixed project** — "One clear outcome" — Written scope and quote / Milestone payments / 30 days of free fixes.
  2. **Monthly partner** (badge: "Ongoing work") — "Ongoing build and automation" — Priority hours each month / New features and upkeep / Pause or stop any month.
  3. **One-week sprint** — "Test an idea quickly" — One focused goal / Working demo on day five / Keep the code either way.
- Note: `MODELS` includes a `cls` field (e.g., `bg-panel`, `bg-accent-soft`, `bg-accent text-ink`), but the home `EngagementModels` component does not use it — all home cards are styled `bg-panel`.

### Motion
- Cards reveal on enter once: `y: 24`, `autoAlpha: 0`, `duration: 0.6`, `power2.out`, `stagger: 0.1`, trigger at first card top `85%`, `clearProps`.
- Heading words rise via `<Words>`.

---

## 12. Section 9 — Tech / Tools (`#tech`)

**Source:** `widgets.tsx` (`TechTools`)  
**Data:** `TECH_TOOLS_SECTION` from `src/data/home.ts`; `TOOLBOX` (18 items) from `src/data/about.ts`

### Section Frame
- `<section id="tech" class="bg-paper text-ink py-10 md:py-16">` inside `.wrap` (shorter vertical padding than standard sections: 40px mobile / 64px desktop).

### Section Header
Shared `SectionHeader`:
- Heading: "Tools I build with".
- Subtext: "The stack behind every project — chosen for speed, reliability and long-term maintainability."
- Link: "Full toolbox →" → `/about#toolbox` (the arrow is part of the label text; `SectionHeader` also renders an `ArrowIcon` after it).

### Tool Chips
- Container: `flex flex-wrap justify-center gap-2`, `role="list"`, `aria-label="Tools and technologies"`.
- 18 chips from `TOOLBOX` in order:
  `Next.js`, `React`, `Node`, `PostgreSQL`, `Tailwind`, `GSAP`, `Claude`, `OpenAI`, `n8n`, `Make`, `Stripe`, `Supabase`, `RAG`, `Docker`, `WordPress`, `REST APIs`, `HubSpot`, `TypeScript`.
- Chip style (`span.tech-chip`, `role="listitem"`):
  - `flex items-center gap-2 h-9 rounded-full border border-ink/20 bg-white text-ink px-4 text-sm font-medium shrink-0` (36px tall pill).
- Icons: 16px brand icon on the left when available:
  - Next.js `#000000`, React `#61DAFB`, Node `#339933`, PostgreSQL `#336791`, Tailwind `#06B6D4`, GSAP `#88CE02`, Claude `#D9753D`, n8n `#EE6734`, Make `#FF0063`, Stripe `#635BFF`, Supabase `#3ECF8E`, Docker `#2496ED`, WordPress `#21759B`, HubSpot `#FF7A59`, TypeScript `#3178C6`.
  - No icon (text only): `OpenAI`, `RAG`, `REST APIs`.

### Motion
- Chips reveal on enter once: `y: 16`, `autoAlpha: 0`, `duration: 0.5`, `power2.out`, `stagger: 0.03`, trigger at section top `85%`, `clearProps`.
- Heading words rise via `<Words>`.

---

## 13. Section 10 — About (`#about`)

**Source:** `src/app/page.tsx` (lines 255–292)  
**Data:** `HOME_ABOUT_SECTION` from `src/data/home.ts`

### Section Frame
- `<section id="about" class="bg-ink text-white overflow-hidden rounded-4xl md:rounded-[3rem] py-14 md:py-28">` inside `.wrap`.
- Rounded dark panel on dark page background.

### Layout
- Two-column grid at large screens: `grid lg:grid-cols-[.8fr_1.2fr] gap-14 items-start` (40% / 60% split with `56px` gap).
- Single stacked column below `lg`.

### Left Column — Portrait
- `<figure class="relative m-0 overflow-hidden rounded-[2.5rem] bg-panel ring-1 ring-ink/10">` (40px radius).
- Portrait image: `/images/suman.webp`, `width/height` 1024 source, `sizes="(min-width: 1024px) 28rem, 90vw"`.
- Image classes: `aspect-[4/3] max-h-[280px] h-full w-full object-cover object-top` — 4:3 crop, max height 280px, top-aligned crop.

### Right Column — Copy
- Heading: `h2.h2.split.reveal` with `<Words>` — "A developer who thinks like your operations team". `.h2` on dark background renders paper/white; word-rise reveal.
- Body paragraph: `mt-8 text-lg md:text-xl font-medium text-body max-w-2xl`:
  "I design, code and deploy the whole thing: the website people see, the product behind the login and the automations that run at 3 a.m. One person who owns it from first call to launch day."
- CTA: `mt-10` → `<Magnetic>` wrapping a `<Link href="/about">`:
  - `mag inline-block rounded-full bg-white text-ink font-semibold px-8 py-4` — "More about me".
  - White pill button on dark section; magnetic hover movement.

---

## 14. Section 11 — FAQ (`#faq`)

**Source:** `src/app/page.tsx` (lines 294–307) + `FaqList` in `src/components/services/widgets.tsx`  
**Data:** `HOME_FAQ_SECTION` from `src/data/home.ts`; `HOME_FAQ_INDICES = [1, 2, 4, 3]`; `FAQ` from `src/data/services.ts`

### Section Frame
- `<section id="faq" class="bg-paper text-ink py-14 md:py-28">` inside `.wrap`.

### Layout
- `grid lg:grid-cols-[.8fr_1.2fr] gap-12` — heading takes 40%, accordion takes 60% on large screens; stacked below `lg`.
- Left: `h2.h2.split.reveal` with `<Words>` containing "FAQ".
- Right: `<FaqList items={homeFaq} />`.

### Accordion (`FaqList`)
- Wrapper: `#faqs`, `border-t border-ink/15`.
- 4 items (order by indices `[1, 2, 4, 3]`):
  1. "Can you work on my existing website or app?" — "Yes. I read the code first and tell you honestly whether to extend it or rebuild it."
  2. "Who owns the code and accounts?" — "You do. Repositories, hosting and API keys are set up in your name."
  3. "How do payments work?" — "Projects are split into milestones, so you pay as working parts are delivered."
  4. "What do AI tools cost to run?" — "You pay the providers directly for usage. I estimate it before we build and set spending limits."
- Each item: `border-b border-ink/15`.
- Trigger button:
  - `w-full flex cursor-pointer items-center justify-between gap-4 text-left min-h-[56px] py-3`
  - Attributes: `id="faq-btn-{i}"`, `aria-controls="faq-panel-{i}"`, `aria-expanded={open === i}`.
  - Question text: `font-display font-bold text-xl md:text-2xl`.
  - Right icon: plain `+` character, `text-3xl`, rotates `45deg` when open, transition `300ms`.
- Answer panel:
  - `grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)]`.
  - `grid-template-rows: 1fr` when open, `0fr` when closed; inner wrapper `min-h-0 overflow-hidden`.
  - `role="region"`, `aria-labelledby`, `aria-hidden`.
  - Answer paragraph: `pb-6 text-body text-[15px]` (muted grey `#A9B0BC` on paper background).
- Behavior: first item is open by default (`useState(0)`); clicking an open item closes it (`-1`), so multiple can be closed and only one open at a time.

### Motion
- FAQ heading words rise via `.reveal`; accordion expands/collapses via CSS grid-row transition (`500ms`).

---

## 15. Section 12 — Final CTA (`#contact`)

**Source:** `src/app/page.tsx` (lines 309–363) + `CopyEmailButton.tsx`  
**Data:** `SITE`, `CONTACT_CHANNELS`, `PREFER_CHAT_LABEL` from `src/data/site.ts`

### Section Frame
- `<section id="contact" class="relative bg-accent text-ink rounded-4xl md:rounded-[3rem] py-14 md:py-28 overflow-hidden">`.
- Rounded orange panel; content is left-aligned inside `.wrap relative max-w-[720px] mx-auto`.

### Headline
- `h2.split.reveal.font-display.font-extrabold.uppercase`
- Size: `text-[14vw] md:text-[9vw] xl:text-[8.5rem]` (up to 136px).
- `leading-[.88] tracking-[-.04em] text-left`.
- Single block span with `<Words text="Got an idea? Let's ship it." />` — word-rise reveal; CSS `uppercase` makes it all caps visually.

### Supporting Copy
- `p` `mt-8 text-xl max-w-lg text-left` (inherits ink color):
  "Tell me what eats your time or what you want to sell. You get a plan and a quote within two working days."

### Actions Row
`mt-10 flex flex-wrap gap-4 items-center` with two magnetic items:
1. **Primary CTA:** `<a href="mailto:Suman@bytefied.com">` — "Start a project".
   - `rounded-full bg-ink text-white font-semibold px-10 py-6 text-lg` (large dark pill on orange).
2. **Copy email button:** `<CopyEmailButton />` inside `<Magnetic>`.
   - Button classes: `mag rounded-full border-2 border-ink font-semibold px-8 py-5` (transparent fill, ink outline, ink text).
   - Label: "Copy email". On click, copies `SITE.email` to clipboard and triggers a toast "Email copied" (if clipboard write fails, shows the email address in the toast).

### Contact Channels Row
Rendered only if filtered channels exist:
- Filter: `CONTACT_CHANNELS` excluding `email` and requiring a non-empty href → currently WhatsApp, Fiverr, Upwork.
- Container: `mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-base`.
- Label: `Prefer chat?` — `text-ink font-semibold text-[16px] whitespace-nowrap`.
- Each channel is an external link (`target="_blank"`, `rel="noopener noreferrer"`):
  - `inline-flex items-center gap-2 min-h-[44px] font-bold text-ink text-[16px] whitespace-nowrap hover:underline transition-colors`.
  - Icons (`react-icons/si`, size `20`, ink color): shown for WhatsApp and Upwork; hidden for Fiverr (`showIcon = channel.id !== "fiverr"`).
  - Labels: "WhatsApp", "Fiverr", "Upwork".
- Current placeholder values: WhatsApp link `https://wa.me/8801000000000`; Fiverr/Upwork links point to the generic platform home pages via `PLATFORM_PROOF.profileUrl`.

### Motion
- Heading words rise via `.reveal` + `<Words>`.
- Both action buttons get magnetic pointer movement.

---

## 16. Shared / Reusable Pieces Used on Home

| Piece | File | Purpose on Home |
|-------|------|-----------------|
| `SectionHeader` | `src/components/home/SectionHeader.tsx` | Heading + subtext + right link row used by Work, Reviews, Services, Why, Engagement, Tech |
| `Words` | `src/components/motion/anim.tsx` | Splits heading text into word spans for reveal animation (used in Hero, SectionHeaders, About, FAQ, CTA) |
| `PageMotion` | `src/components/motion/anim.tsx` | Global scroll reveals (`.reveal`, `[data-count]`) inside home |
| `HomeFx` | `src/components/home/LoaderFx.tsx` | Mounted on home; currently targets `.pop`/`.tick` classes that do not appear in home sections |
| `Magnetic` | `src/components/motion/FloatArt.tsx` | Pointer-follow effect for Hero buttons, About button, CTA buttons, Header "Let's talk" |
| `Mock` | `src/components/Mock.tsx` | Mini product mock art inside work cards (`chat`, `chart`, `shop`, `flow`) |
| `CopyEmailButton` | `src/components/CopyEmailButton.tsx` | Clipboard copy button in Final CTA |
| `FaqList` | `src/components/services/widgets.tsx` | Accordion in FAQ section |
| `ArrowIcon`, `StarIcon`, `CheckIcon`, `CrossIcon` | `src/components/icons.tsx` | Small icons across home (`ArrowIcon` from Lucide, `StarIcon` from Font Awesome, `CheckIcon`/`CrossIcon` from Lucide) |
| `SECTION_THEME` | `src/components/home/sectionTheme.ts` | Central section background/foreground classes |

**Note:** `widgets.tsx` also exports `Marquees`, `Lanyard`, and `ChartBlock`, but these three are **not rendered on the current home page** (`src/app/page.tsx` only imports `ServiceCards`, `EngagementModels`, `TechTools`).

---

## 17. Responsive Behavior Summary

| Area | Mobile (< 768px) | Tablet / Desktop (md 768px+) | Large (lg 1024px+) | XL (1280px+) |
|------|------------------|------------------------------|--------------------|--------------|
| Container `.wrap` | 20px side padding | 40px side padding | same | max-width 1280px |
| Top nav | Logo + "Let's talk" only; bottom MobileDock | Full inline links + mega menu | Mega menu right aside appears | same |
| Hero headline | `10vw` | `10.4vw` | same | `8rem` cap at xl |
| Hero min-height | content height | `min-h-svh` | same | same |
| Trust stats | 2 columns | 4 columns | 4 columns | 4 columns |
| Trust platform cards | 1 column | 2 columns | 2 columns | 2 columns |
| Work grid | 1 column | 1 column | 2 columns | 2 columns |
| Reviews scroller | horizontal snap, card 85vw | same | same | same |
| Services grid | 2 columns, blurbs hidden | 3 columns, blurbs visible | 3 columns | 3 columns |
| Why grid | 1 column | 3 columns | 3 columns | 3 columns |
| Process grid | 1 column, vertical connector | 5 columns, horizontal connector | 5 columns | 5 columns |
| Engagement grid | 1 column | 3 columns | 3 columns | 3 columns |
| Tech chips | wrapped centered row | same | same | same |
| About layout | stacked | stacked | 0.8fr / 1.2fr split | same |
| FAQ layout | stacked | stacked | 0.8fr / 1.2fr split | same |
| CTA headline | `14vw` | `9vw` | same | `8.5rem` cap at xl |
| Footer | 2-column top grid, mobile dock spacer below | 3-column top grid | same | same |

---

## 18. Accessibility & Motion Notes

- Every page section has a meaningful `id` (`hero`, `trust`, `work`, `reviews`, `services`, `why`, `process`, `engagement`, `tech`, `about`, `faq`, `contact`), used by anchor navigation (`#work`, `#contact`, `#top`) and Lenis offset scrolling.
- Trust strip has a screen-reader-only heading and `aria-labelledby`.
- Reviews star rows use `role="img"` with `aria-label="X out of 5"`.
- FAQ uses `aria-expanded`, `aria-controls`, `role="region"`, and `aria-labelledby`.
- Interactive targets use at least `44px` minimum height in nav, buttons, links, and mobile dock.
- Focus-visible outlines are `2px` accent with `4px` offset.
- `prefers-reduced-motion: reduce` disables CSS animations/transitions and all GSAP/Lenis/Magnetic/Cursor motion via `isCalm()` checks.
- Home JSON-LD structured data (`Person` + `WebSite`) is embedded in `page.tsx` as a `<script type="application/ld+json">` (SEO metadata, not visible design).

---

## 19. Current Design Quirks / Things to Know

These are factual details in the current implementation, useful when reviewing or changing the home design:

1. **Rounded vs flat sections:** Work, Process, About, and Final CTA are rounded (`rounded-4xl md:rounded-[3rem]`); Services, Tech, FAQ, Why, Engagement, Reviews, and Trust are flat/full-width. This is tracked as a known consistency note in `note.txt`.
2. **Hero entrance / drift:** Although `.hfade` classes exist on hero subtitle/buttons/proof and `HeroTitleDriftFx` exists in `LoaderFx.tsx`, neither runs on the current home page (`PageMotion` is used without `intro`; `HeroTitleDriftFx` is not imported in `src/app/page.tsx`).
3. **Process is static:** `ProcessPin` is currently a five-column static card grid with a reveal animation, not a pinned/scroll-driven sequence.
4. **Reviews are sample data:** All current reviews are `Sample client` placeholders; company/source/avatar/screenshot fields are undefined, so those UI elements do not appear.
5. **Review dots are indicator-only:** They reflect visible card via IntersectionObserver but have no onClick scroll-to behavior.
6. **Work cards:** None of the 4 home work cases define `liveUrl`, so only the "Read case study" button renders. The "Demo projects and numbers" disclaimer displays below the grid.
7. **FAQ answer color:** Answers use `text-body` (`#A9B0BC`), a muted grey on the paper background; `note.txt` mentions making this less faint.
8. **Engagement model colors:** `MODELS.cls` values are not applied on the home cards; all three use `bg-panel`, with the Monthly partner card distinguished by an accent border and "Ongoing work" badge.
9. **Services subtext spacing:** `SectionHeader` applies `mt-4` to subtext and `mb-6` to the header block for every section uniformly.
10. **Workspace stats/proof placeholders:** Stats values (780+, 6+, 60+, 87%) and platform proof numbers (5.0, 120+, 90+) come from `src/data/site.ts`; Fiverr/Upwork links currently point to platform home pages, and WhatsApp uses a placeholder number.

---

## 20. Source File Map

| File | Role on Home Page |
|------|-------------------|
| `src/app/page.tsx` | Home page composition, section markup for Hero, Work wrapper, Why, About, FAQ, CTA, JSON-LD |
| `src/app/layout.tsx` | Root fonts, metadata, grain, Cursor, Header, MobileDock, Footer, ChatWidget, ToastProvider |
| `src/app/globals.css` | Design tokens, fonts, `.wrap`, `.h2`, `.split`, `.orb`, `.grain`, cursor, modal, reduced-motion rules |
| `src/components/home/sectionTheme.ts` | Section theme classes |
| `src/components/home/TrustStrip.tsx` | Trust section: stats + Fiverr/Upwork cards |
| `src/components/home/SectionHeader.tsx` | Shared section heading/subtext/link header |
| `src/components/home/WorkSection.tsx` | Work card grid + `CaseModal` export |
| `src/components/home/ProcessReviews.tsx` | `ProcessPin` + `ReviewsGrid` |
| `src/components/home/widgets.tsx` | `ServiceCards`, `EngagementModels`, `TechTools` (also unused-on-home `Marquees`, `Lanyard`, `ChartBlock`) |
| `src/components/home/LoaderFx.tsx` | `HomeFx`, `HeroTitleDriftFx` (not mounted on home), services fx |
| `src/components/motion/anim.tsx` | `Words` splitter, `PageMotion` reveal/counter engine |
| `src/components/motion/FloatArt.tsx` | `Magnetic` wrapper (also default `FloatArt`) |
| `src/components/motion/SmoothScroll.tsx` | Lenis smooth scrolling + hash link handling |
| `src/components/CopyEmailButton.tsx` | Copy email CTA button |
| `src/components/Mock.tsx` | Work card mock art |
| `src/components/services/widgets.tsx` | `FaqList` (plus other services-page widgets) |
| `src/components/icons.tsx` | Shared icon wrappers |
| `src/components/chrome/Header.tsx` | Fixed nav pill, progress bar, services mega-menu |
| `src/components/chrome/MobileDock.tsx` | Mobile bottom navigation |
| `src/components/chrome/Footer.tsx` | Footer links, giant SUMAN wordmark, legal bar |
| `src/components/chrome/Cursor.tsx` | Custom cursor |
| `src/components/chrome/Toast.tsx` | Toast provider + toast pill |
| `src/components/chat/ChatWidget.tsx` | Floating AI chat widget |
| `src/data/home.ts` | Home section copy, steps, reviews, why items, engagement/tech headings |
| `src/data/site.ts` | Site identity, stats, platform proof, contact channels, hero proof, nav links |
| `src/data/services.ts` | Services, models, FAQ, extras |
| `src/data/about.ts` | Toolbox list |
| `src/data/cases.ts` | Case studies and `HOME_WORK` selection |
