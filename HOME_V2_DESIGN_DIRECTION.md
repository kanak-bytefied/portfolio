# Home V2: Design Direction (next level, high class, visual animation)

Goal: home page ke ekta "premium agency-grade" experience banano, jekhane client content ek nojore pore, abar animation dekhe bole "eta high class".
Boss er rule ta thakche: content/proof age, animation tar support.

---

## 0. Ekhon ki ki bug ache (screenshot theke dhorlam)

Eigulo V2 er age fix korte hobe, nahole kono design-i high class lagbe na.

1. **Reviews**: desktop e card ek-ta 85vw boro, quote ek line e clip hoye jay, native scrollbar dekha jay. Mobile e o quote wrap kore na (kete jay). (M3 er "mobile only" rule desktop e leak korechhe.)
2. **Process**: number circle title er upor bose text dhake ("1 Discover", "Automate" er "A" lukano). Description "..." diye kata.
3. **Engagement**: "Start this" button last bullet er sathe lege ache.
4. **Work card preview**: mock (chat, chart, shop) top/bottom kata. Frame er height onek chhoto.
5. **Paper section e muted text onek faint**: section subtext, "View all projects", FAQ answer, Tools subtext (#A9B0BC on #F7F5F2, contrast ~2:1). Eta ekhon boss er "porte pare na" problem.
6. Section corner: Work/Process/About/CTA rounded inset panel, baki flat. Inconsistent.
7. CTA er right side ekhon faka (knot soriye).

---

## 1. Concept: "A system that works alone"

Headline already ei kotha bole. V2 te site nijeo seta dekhabe:

- **Signature visual**: ekta chhoto orange *signal pulse* jeta ekta pipeline er upor diye cholte thake. Hero te boro, baki section e chhoto motif hishebe (process line, work preview, CTA).
- **Feel**: "quiet precision". Dark ink canvas, hairline border, onek space, orange shudhu signal hishebe (screen er ~10% er beshi na).
- **Content first**: visual animation shob shomoy text er pashe thake, text er upor na. Text kono shomoy hide/blur/scrub hobe na.

---

## 2. Design language (tokens)

**Colors**
- Orange (#FF7A1A) = signal only: CTA, result number, active state, pulse. Paper section e orange text lagle accent-ink (#C2410C).
- Ink (#030719) / Paper (#F7F5F2) alternate. Panel (#0F1218) dark card. Hairline: white/8 on dark, ink/10 on paper.
- Muted text on dark: #A9B0BC. Muted text on paper: #3D4640 (kokhono #A9B0BC na).

**Type scale**
| Use | Size | Weight |
|---|---|---|
| Hero H1 (desktop) | clamp(3rem, 6.4vw, 6rem), 3 line | 800 display |
| Section H2 | clamp(2.25rem, 4.6vw, 4.25rem) | 800 display |
| Card title | 22-24px | 700 display |
| Result number | 72-96px | 800 display, orange |
| Body | 16-18px | 400 sans |
| Small/label | 14px min | 500-600 sans |
| Eyebrow | 13px uppercase, tracking .14em | 600 sans |

**Rhythm**
- Shob section full-bleed rectangle (rounded panel nei). Content .wrap (1280px).
- Section padding: py-16 md:py-28. Header block ar content er majhe 40px desktop / 24px mobile.
- Card radius 24px, container radius 32px. Button pill.
- Section eyebrow: "01  ----  Selected work" (index orange, 28px line, label uppercase). Eta editorial feel dey.
- Ink section e halka 64px grid texture (4% white lines, radial mask). Paper section e plain.

**Cards (2 type e shob)**
- Dark card: panel bg, 1px white/8 border, radius 24, hover: border white/25 + 4px lift.
- Light card: white bg, 1px ink/10 border, radius 24, soft shadow, hover: border accent + 4px lift.

---

## 3. Motion language

**Principles**
1. Reading-safe: shob text enter korar 500ms er moddhe fully readable.
2. One-time reveal: scroll e ekbar-i, repeat nei.
3. Loops sudhu decorative visual e (hero pipeline), slow, offscreen e pause.
4. Scroll-scrub shudhu line/progress/number e, kokhono text e na.
5. prefers-reduced-motion: shob static final state.

**Motion tokens**
| Token | Value |
|---|---|
| Reveal | y 24 -> 0, opacity 0 -> 1, 0.6s, power2.out, stagger 0.08 |
| Heading | line mask rise 0.7s, expo.out (max 0.4s total stagger) |
| Hover | 250ms ease, translateY -4px |
| Number count | 1.4s power3.out, ekbar |
| Pipeline pulse | 0.9s per node, loop 8s, pause offscreen |
| Chart/bar grow | 0.8s, stagger 0.06 |

**Allowed (shesh list)**
- Hero pipeline loop (SVG + GSAP timeline)
- Work preview mock micro-animation (ekbar, 2.5s max, preview active hole)
- Count-up number
- Process progress line draw (scrub, line only)
- Hover lift / spotlight / border glow
- Engagement featured card border glow (slow, 6s)

**Banned**
- Pinned sections, horizontal scroll hijack, text opacity scrub, blur reveal on body text, text dimming, parallax on text, floating decorative art, cursor-follow tilt on content cards.

**Performance**
- Hero visual: SVG + CSS only, no video/Lottie/canvas. No new heavy library.
- Animation pause: IntersectionObserver + document.hidden.
- LCP element = hero H1 (text), image/animation LCP block korbe na.

---

## 4. Section by section (V2)

### Hero (ink)
- **Desktop (lg+)**: 12-col grid. Left 7 col: status chip ("Open for new projects" + pulse dot), H1 3 line (orange line 2), subline, 2 CTA, proof row (avatar + naam + bio). Right 5 col: **Pipeline card**.
- **Pipeline card** (visual): panel card 1px border, radius 28, header "lead-pipeline" + "Live" dot. 5 node vertical: Form submitted -> AI read it -> Scored 92/100 -> Saved to CRM -> Reply sent, Team told. Node states: idle (hairline), active (orange border + soft glow + typing status text), done (check icon). Node er majhe 1px connector, tar upor orange pulse dot sequentially cholte thake. Footer: "Handled in 4.2 s. No human touched it." number 0 -> 4.2 sync kore count.
- Loop: 5 node x 0.9s + 1.8s hold, tarpor reset. Offscreen e pause. Reduced motion e shob node "done" static.
- Data: services page er FlowSim data reuse (duplicate na).
- Background: grid texture + ekta soft orange glow card er pichone. Blur orb gulo soriye dao.
- **Mobile**: card hidden. Text + CTA + proof row. CTA er niche 56px "mini pipeline" ribbon (5 chip horizontal, pulse cholche). Hero + stats first screen e fit.
- Entrance: H1 line mask rise (0.7s), baki fade up.

### Trust (ink)
- Ekta unified panel (1px border, panel bg, radius 28): row 1: 4 stat (56px orange, count-up) hairline divider diye. Row 2: Fiverr + Upwork inline (icon, rating, jobs, "View profile" arrow).
- Ager 2 ta alada light card er jaygay ek panel: noise kom, hierarchy bhalo.
- Client logo row (pore real data): panel er niche, grayscale-to-color hover.

### Selected work (paper) - Showcase
- **Desktop**: left 5 col: 4 project list (tab style): naam, category/year, result number (small). Right 7 col: boro **preview stage** (browser/phone frame, panel bg) + niche active project er details: problem, result (boro orange, count-up), stack chips, quote slot (real data pore), "Live project" + "Read case study".
- Hover/focus/click e active project bodle: preview crossfade 300ms + mock micro-animation. No autoplay. Keyboard: tablist (arrow keys).
- Mock micro-animations (ekbar, activation e):
  - chat: bubble 1 in, typing dots, AI reply in, "Approved by a person" check
  - chart: bar grow + $ count-up to 48,200
  - shop: items slide in, total tick, Pay button pulse
  - flow: node ekta ekta kore light
- Mock full visible hobe (crop kora jabe na), frame er shathe fit.
- **Mobile**: 4 ta stacked card, protita te preview (full) + result + problem + button. Preview scroll e enter hole animation chole.

### Testimonials (ink)
- Top: rating summary ("5.0 on Fiverr", "5.0 on Upwork") platform icon soho.
- **Desktop**: grid 3 col. Prothom review featured (2 col span, boro quote 22px). Baki 5 chhoto card. Quote mark icon, naam, role, company, source tag.
- **Mobile**: swipe row, card width 85vw (max 340px), quote wrap kore, dots.
- Real data: screenshot link "View review" jodi thake.

### Services (paper) - Bento
- 12-col bento: AI agents (7 col) + SaaS (5 col) boro card, tar niche 4 ta compact (3 col each).
- Boro card e chhoto animated visual (AI: mini 4-node flow; SaaS: mini bar chart). Compact card: icon, naam, ek line, timeline chip.
- Hover: arrow move, border accent, deliverables first 3 item dekha jay (desktop only).
- Mobile: 2-col compact tile (ekhon-r moto), blurb hidden.

### Why me (ink)
- 3 boro statement, kintu ekhon-er cheye bhalo type: index (01/02/03) orange, pain label small, answer 28px. Card er upore hairline.
- Pain label contrast thik.

### Process (paper)
- **Desktop**: 5 column, upore ekta horizontal line er upor circle node. Page scroll korle line progress left to right draw hoy (scrub, shudhu line), node gulo orange hoy line pass korle. Card circle er niche (overlap nei), timing chip, title, **full description**, "You get:" line (draft copy, edit koro).
- **Mobile**: vertical timeline, left line, node title row er pashe, line scrub same.
- Card text kokhono fade/hide hobe na.

### Engagement (ink)
- 3 card, hover e spotlight (radial gradient mouse follow, CSS variable). Featured (Monthly) card e slow animated border glow.
- Card: name, outcome, "Best for:" line (draft), 3 bullet, button bottom e pinned (mt-auto, 24px gap).

### Stack (paper) - Grouped
- Ager chip cloud-er jaygay 4 column group: Frontend, Backend and data, AI and automation, Business tools. Protita group e icon chip. Heading er niche, kono animation chhara hover lift.

### About (ink)
- Photo boro (orange background wala notun portrait), 40px radius, orange bg frame, 5 col. Photo er pashe 2 ta floating chip ("6+ years", "780+ projects", static).
- Right 7 col: eyebrow, H2, paragraph, **3-row experience timeline** (2021-2026, home.ts er existing data), CTA.

### FAQ (paper)
- 2 col, left heading + short line + "Still unsure? Email me" link. Right accordion. Answer text full contrast (#3D4640), 16px. Open state e orange index number.

### Final CTA (orange)
- Left: heading, subline, 2 button.
- Right: **"Start with a question" composer card** (Netro-style idea, kintu amader mailto diye): white card, 4 chip ("Automate my business", "Build a SaaS", "New website", "AI chatbot") select korle subject set hoy, ekta textarea (optional), "Send" -> mailto prefilled. Niche contact list: WhatsApp, Fiverr, Upwork (icon + label), "Usually replies within 24h" line.
- Mobile: card heading er niche stack.

### Footer (ink)
- Status line "Available for new projects" (pulse dot). Baki ager moto. Giant SUMAN thakbe.

---

## 5. Reference site theke ki nichhi, ki alada korchi

| Reference | Ki nichhi | Amader version |
|---|---|---|
| Design Monks | Hero te social proof (rating) age; client headshot + quote project er sathe; process er sathe "produces" deliverable; "alternative" comparison | Trust panel; work quote slot; process "You get"; why me |
| Netro | Hero er "Share your idea" box + chips; live metric number; project log er live link + case study duto button | CTA composer; count-up; work buttons |
| Dutoi | Showreel video, logo marquee | Amader alternative: **hero pipeline visual** (video chhara, text pashe thake, fast load) |

---

## 6. Step plan (ekta ekta kore Kilo)

| Step | Kaj |
|---|---|
| V0 | Bug fix (reviews, process, engagement, work crop, muted text) |
| V1a | Tokens: H2 scale, eyebrow, flat sections, grid texture |
| V1b | Shared reveal hook + motion tokens |
| V2 | Hero desktop split + pipeline card visual |
| V3 | Hero mobile ribbon + hero polish |
| V4 | Trust unified panel |
| V5 | Work showcase layout (list + stage) |
| V6 | Work mock micro-animations |
| V7 | Testimonials grid + rating summary |
| V8 | Services bento |
| V9 | Why me + Process timeline (line scrub) |
| V10 | Engagement + Stack grouped |
| V11 | About + FAQ |
| V12 | CTA composer + footer status |
| V13 | Final QA (desktop + mobile screenshot, contrast, perf, reduced motion) |

Protita step er por desktop + mobile screenshot nao, check koro, tarpor porer step.

---

## 7. Asset ar data lagbe (design shesh e, ekhon na)

- Orange portrait: public/images/suman.webp (800x800, 100KB er niche).
- 3-4 real project screenshot/mock, client quote, client naam (permission shoho).
- Client logos (jodi thake), real reviews + Fiverr/Upwork screenshot.
- Real rating, jobs count, profile URL, WhatsApp number.
- Process "You get" ar Engagement "Best for" copy final kora.

---

## 8. Acceptance checklist

- First screen (desktop): hero H1 + proof + pipeline visual dekha jay, scroll kora chhara bujha jay ke ki kore.
- Prottek section e ek second e bojha jay ki proshner uttor.
- Shob text AA contrast, 14px minimum, kono opacity-faded body text nei.
- Home e kono pin / text scrub / body blur nei.
- Reduced motion e shob static, kono content hide thake na.
- Mobile 390px: horizontal overflow nei, hero + stats first screen e, tap target 44px.
- Lighthouse performance 90+, CLS < 0.05.
- Console e error/warning nei.
