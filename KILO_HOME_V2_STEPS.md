# KILO HOME V2 STEPS

(Tumi Kilo ke bolbe: "Read KILO_HOME_V2_STEPS.md. Run only STEP 05. Stop when done." Ek bare ekta step.)

Design reference: HOME_V2_DESIGN_DIRECTION.md (same folder or project root). Design intent ar rules sekhane ache.

---

## HOW KILO MUST USE THIS FILE (instructions for the AI agent)

1. When the user says "run STEP NN", do ONLY that step. Do not read ahead and do not start another step.
2. Apply GLOBAL RULES below plus the prompt of that step.
3. If the step is already done in the code (fully or partly), say exactly what is already done and only do what is missing. Do not redo finished work.
4. If a file or component named in the step does not exist or is named differently, find the closest match, say which one you used, and continue. If it is truly ambiguous, stop and ask.
5. When finished: run lint and build, fix errors, append ONE line to HOME_V2_PROGRESS.md in this format: `STEP NN done: <files changed, comma separated>`, then stop and reply with the report described in the step.
6. Never edit image files, never delete files, never change content text or numbers unless the step says so.

## GLOBAL RULES (apply to every step)

- Do only what the step describes. Do not touch unrelated sections or pages.
- Keep the existing design tokens (ink, paper, panel, accent, accent-soft, accent-ink, body, body-paper) and fonts (Bricolage Grotesque display, Instrument Sans body).
- All editable text, numbers and links live in data files (src/data/site.ts, home.ts, services.ts, about.ts, cases.ts). Components only read them. No duplicated data.
- Files must stay UTF-8. Edit with the editor/file tools only, never rewrite source files through shell redirects or PowerShell.
- Do not type arrow, dash, star, check or quote glyphs into JSX text. Use icon components (react-icons, already installed) or CSS shapes.
- Tailwind v4 classes inside components. globals.css only for things Tailwind cannot do (keyframes, mask, @property).
- Text rules: body text minimum 15px, labels minimum 14px. Never fade text with opacity classes (no text-white/60, text-ink/50 on readable text). On paper backgrounds muted text is text-body-paper, on ink backgrounds it is text-body.
- Contrast rules: text on accent fill is ink. Accent as text on paper uses accent-ink. Never white on accent.
- Motion rules: respect prefers-reduced-motion through the existing isCalm() helper (static final state, content always visible). Text is never hidden, blurred, dimmed or scrubbed by scroll. Reveals are one-time. No pinning, no horizontal scroll hijack, no parallax on text.
- Mobile first correctness: below 768px nothing may overflow horizontally, tap targets are at least 44px.
- Verify in a browser at 1440px and 390px if you can. If you cannot, say so clearly in the report and list what you could not verify.
- Report format: (1) what changed per item, (2) files changed, (3) anything not verified, (4) anything you noticed but did not change.

---

## STEP 01: Bug fixes (reviews, process, engagement, work preview, muted text)

> Tumi check koro: reviews desktop e 3 column grid, quote wrap kore. Process e circle title dhake na. Engagement button bullet er sathe lege nei. Work preview mock puro dekha jay. Paper section er subtext porte pari.

```
TASK: Fix 5 layout regressions on the home page.

1. Reviews (ReviewsGrid in ProcessReviews.tsx):
   - 768px and up: a static 3-column grid with 6 cards, 24px gap, equal heights. No horizontal scroll, no scrollbar, no dots.
   - Below 768px: horizontal swipe row with scroll-snap, each card w-[85vw] max-w-[340px] shrink-0, dots below. The native scrollbar must be fully hidden (verify the scrollbar-hide utility really is defined in globals.css: scrollbar-width none and ::-webkit-scrollbar display none; add it if missing).
   - The quote must wrap normally (remove any whitespace-nowrap, give the card a fixed width so text wraps). Quote 16-17px, never clipped.

2. Process (ProcessPin):
   - The number circle must never overlap the title. Remove the absolute positioning of the circle and the extra mt-5 and pl-10 hacks.
   - 768px and up: 5 columns. Inside each card, top to bottom: 32px number circle, timing chip, title, description. Remove the horizontal connector line (a better one comes in a later step).
   - Below 768px: vertical list. Each card has a title row: circle on the left, title next to it, then the timing chip, then the description.
   - Remove line-clamp from the description on all breakpoints so the full text shows.

3. Engagement cards (EngagementModels): make the card flex flex-col, the bullet list flex-1, and the button wrapper mt-auto pt-6 so there are at least 24px between the last bullet and the "Start this" button on every breakpoint. The badge stays a small inline pill.

4. Work card preview crop (WorkSection.tsx): the mock previews are cropped at top and bottom. Remove max-h-[150px] from the preview frame. New frame: h-[180px] sm:h-[200px] lg:h-[220px], flex centered, overflow hidden, rounded-2xl. Scale the mock so each variant (chat, chart, shop, flow) fits fully with at least 12px margin top and bottom: measure the natural height of each Mock variant and set the scale per variant (or use a small measuring wrapper). All four must be fully visible on desktop and on mobile.

5. Muted text on light sections is too faint. On bg-paper sections (Work, Services, Process, Tech, FAQ) replace text-body (#A9B0BC) with text-body-paper (#3D4640) everywhere it is used: SectionHeader subtext and link, FAQ answers, the Work disclaimer (14px, no opacity), and the "View all projects", "All services", "Full toolbox" links (text-ink, font-semibold). Make SectionHeader theme-aware (paper vs ink) so this is automatic.
```

---

## STEP 02: Tokens, eyebrow label, flat sections, grid texture

> Tumi check koro: shob section full-width flat, heading chhoto ar sharper, section er upore "01 ---- Selected work" label, hero/why/engagement e halka grid texture.

```
TASK: Global design tokens for home V2.

1. Heading scale: change .h2 to font-size clamp(2.25rem, 4.6vw, 4.25rem), line-height 1, letter-spacing -0.03em. Keep weight, color rules and the balance wrap. Hero and CTA headings have their own sizes and must not change.

2. Eyebrow: create a SectionEyebrow component (props: index, label). Layout: a row with the index in accent color (accent-ink on paper sections), then a 28px 1px line (a div, not a glyph), then the label in uppercase, 13px, tracking 0.14em, font-semibold, muted color that is theme-aware (body on ink, body-paper on paper). 16px margin below. Use it inside the shared SectionHeader (new props index and eyebrow) and directly above the h2 in Process, About and FAQ. Put the values in home.ts section data: work 01 "Selected work", testimonials 02 "Client reviews", services 03 "Services", whyMe 04 "Why me", process 05 "Process", engagement 06 "Working together", tech 07 "Stack", about 08 "About", faq 09 "FAQ".

3. Flat sections: Work, Process, About and the Final CTA are currently rounded inset panels. Remove rounded-4xl md:rounded-[3rem] from them and make their backgrounds full-bleed like the other sections: the section element spans the full width with the background, and the .wrap moves inside it. Content width and vertical padding stay the same.

4. Grid texture: add one .bg-grid utility in globals.css (the only new CSS): two linear-gradients, vertical and horizontal 1px lines of rgb(255 255 255 / 0.04), background-size 64px 64px, with mask-image radial-gradient(ellipse at center, black 30%, transparent 75%). Apply it through an absolutely positioned decorative div (aria-hidden, pointer-events-none, z-0, content on z-10) in the Hero, Why me and Engagement sections. Leave the hero orbs for now.
```

---

## STEP 03: Motion helpers (hooks and tokens, no visual change)

> Tumi check koro: site dekhte ager moto-i. Shudhu build pass korbe.

```
TASK: Create shared motion helpers. Do not change how any section looks in this step.

1. Create src/lib/motion.ts exporting constants: REVEAL = { y: 24, duration: 0.6, ease: "power2.out", stagger: 0.08, start: "top 85%" }, HOVER_MS = 250, COUNT = { duration: 1.4, ease: "power3.out" }.

2. Create src/components/motion/useReveal.ts: a hook useReveal(scopeRef, selector, options?) that, inside a gsap.context scoped to scopeRef, does gsap.from(elements, { y, autoAlpha: 0, duration, ease, stagger, clearProps: "all", scrollTrigger: { trigger: first element or scope, start, once: true } }) using REVEAL as defaults (options can override y, stagger, start, duration). If the existing isCalm() helper returns true, do nothing (elements stay visible). Clean up with ctx.revert(). Register ScrollTrigger the same way the existing components do.

3. Create src/components/motion/useIsActive.ts: a hook useIsActive(ref, rootMargin = "0px") that returns true only while the element intersects the viewport (IntersectionObserver) AND document.hidden is false (listen to visibilitychange). Returns false on the server.

4. Do not migrate existing sections yet. They will adopt the hooks in their own steps.
```

---

## STEP 04: Hero V2 desktop (split layout + live pipeline card)

> Tumi check koro: 1024px er upore left e headline, right e pipeline card, card er node ekta ekta kore orange hoy, niche "Handled in 4.2 s". 1024px er niche ager moto centered. "SOFTWARE THAT" kothao wrap/overflow korche na (1024, 1280, 1440, 1920).

```
TASK: Rebuild the hero for desktop (lg, 1024px and up) as a split layout with a live pipeline visual. Below 1024px the hero stays exactly as it is now (centered, no card).

1. Data (home.ts): add HERO_STATUS = "Open for new projects" and HERO_PIPELINE = { title: "lead-pipeline", status: "Live", steps: [ { id: "form", label: "Form submitted", detail: "A visitor asks about a booking system." }, { id: "read", label: "AI read it", detail: "Request summarised, intent: new project." }, { id: "score", label: "Lead scored", detail: "92 of 100. Budget and timing fit." }, { id: "crm", label: "Saved to CRM", detail: "Contact and deal created in HubSpot." }, { id: "reply", label: "Reply sent", detail: "Time slot emailed, team told on Slack." } ], footer: { prefix: "Handled in", value: 4.2, unit: "s", suffix: "No human touched it." } }.

2. Hook: create src/components/home/usePipelineLoop.ts: usePipelineLoop(stepCount, enabled) returns { index }. index is -1 (idle) then 0..stepCount-1 advancing every 900ms; after the last step index becomes stepCount (all done) and holds 1800ms; then back to -1 for 600ms and the loop restarts. When enabled is false the timer is paused and the index is frozen. When isCalm() is true return index = stepCount (everything done, static) and never start a timer. Clean up timers on unmount.

3. Component: create src/components/home/HeroPipeline.tsx (client component).
   - Wrapper: role="img" with aria-label "Animated example of an automated lead pipeline", children aria-hidden. Uses useIsActive(ref) as the enabled flag.
   - Card: bg-panel, 1px border white/10, rounded-[1.75rem], p-6. Header row: title on the left (14px, font-medium, white, mono-like tracking), on the right a "Live" pill with a small accent dot (animate-ping halo only when active).
   - Step list: each row has a 40px circle on the left, label (16px semibold white) and detail (14px text-body) on the right. All text is always visible, only the circle and border change state:
     idle: circle border white/15, icon in text-body.
     active: circle bg accent with ink icon and a 6px soft ring (box-shadow 0 0 0 6px rgb(255 122 26 / 0.15)).
     done: circle border accent with a check icon (LuCheck) in accent.
     Icons (react-icons/lu): LuInbox, LuSparkles, LuGauge, LuDatabase, LuSend.
   - Connector: a 2px vertical line behind the circles (white/10) with an accent fill whose height follows the index (CSS transition 500ms), plus a small accent dot at the end of the fill.
   - Footer row, separated by a 1px border-top: "Handled in" + a number + "s" + "No human touched it." The number shows ((min(index + 1, stepCount) / stepCount) * footer.value).toFixed(1), 0.0 when idle, footer.value when all done.
   - A soft accent radial glow sits behind the card (absolute, accent at 20% opacity, blurred, aria-hidden).

4. Hero layout (src/app/page.tsx hero section): at lg and up use grid lg:grid-cols-12 gap-12 items-center. Left col-span-7 content, right col-span-5 HeroPipeline (hidden below lg with hidden lg:block).
   - Left column on lg: text-left, items-start. Add above the H1 a status chip (inline-flex, rounded-full, border white/15, px-4 py-2, 14px, accent pulse dot, text from HERO_STATUS) - visible on all breakpoints.
   - H1: keep the three lines and colors. On lg+ left aligned and sized so that "SOFTWARE THAT" fits the left column on one line with no overflow at 1024, 1280, 1440 and 1920 wide: start with clamp(2.5rem, 5vw, 4.75rem) and adjust until verified. Below lg keep the current size and centering.
   - Subline max-w-xl, left aligned on lg+. Buttons: on lg+ a flex row with auto width (not the 2-column grid), on smaller screens keep the current grid. Proof row left aligned on lg+.
   - Remove the two blurred orange orbs from the hero (keep the grid texture).
   - Keep md:min-h-svh and vertical centering.
```

---

## STEP 05: Hero V2 mobile ribbon

> Tumi check koro: 390px e hero te CTA er niche choto pipeline ribbon, hero + stats ekshathe first screen e dekha jay.

```
TASK: Add a compact pipeline ribbon to the hero below 1024px (lg:hidden). Reuse the hook and data from STEP 04. Do not change the desktop hero.

1. Create src/components/home/HeroPipelineRibbon.tsx (client). Uses usePipelineLoop(HERO_PIPELINE.steps.length, enabled from useIsActive) from STEP 04. Do not duplicate the loop logic.
2. Layout: one horizontal row of 5 circles (28px) connected by 2px lines, with an accent fill that follows the index; circle states match the desktop card (idle, active accent, done check). Under the row a single 14px line shows the active step label and detail (for example "Lead scored. 92 of 100. Budget and timing fit."); when idle show the first step; when all done show "Handled in 4.2 s. No human touched it." Total height at most 80px. role="img" with a short aria-label, inner content aria-hidden.
3. Place it under the hero proof row, mt-6, lg:hidden.
4. Check that on 390x844 and 360x740 the hero content plus the first row of trust stats is still visible without scrolling beyond the first screen (above the bottom dock). If not, reduce hero vertical padding (not the text sizes) until it fits, and report the numbers.
```

---

## STEP 06: Trust strip as one unified panel

> Tumi check koro: 4 ta stat + Fiverr/Upwork ekta panel e, alada light card nei.

```
TASK: Rebuild the Trust strip (TrustStrip.tsx) as one unified panel. Data still comes from STATS and PLATFORM_PROOF.

1. Remove the two separate light platform cards.
2. Container max-w-5xl mx-auto. Panel: rounded-[1.75rem], border border-white/10, bg-panel, overflow-hidden.
3. Row 1 (stats): 4 columns on md+, 2x2 on mobile, with 1px white/10 dividers between items (border-l on md for items after the first; on mobile a grid divider). Each stat: value in display font 40px mobile / 60px md, accent color, keep the data-count count-up and suffix, label 14px text-body. Padding py-8 px-6.
4. Row 2 (platforms), separated by a 1px white/10 border-top: a 2-column grid on md+, stacked on mobile, with a 1px divider between them. Each item is one full-width link (target="_blank", rel="noopener noreferrer", aria-label like "Suman on Fiverr, opens in a new tab"): 44px white rounded-xl icon badge with the brand icon in brand color (SiFiverr #1DBF73, SiUpwork #14A800), platform name (display font 18px white), then rating (FaStar in accent, number 28px display white, label "rating" 14px text-body), then jobs completed (number 28px display white, label 14px text-body), and on the right a 36px circle arrow button (white/10 background, white arrow; on hover accent background and ink arrow). Hover on the item: bg-white/5. Render an item only if its profileUrl is a real value.
5. Add an optional client logo row: in site.ts add export const CLIENT_LOGOS: { name: string; src: string; href?: string }[] = []. If it is non-empty render a "Trusted by" label (14px, text-body) and a row of logos (height 28px, grayscale, full color on hover) below the panel, 40px margin. If empty render nothing.
6. Section padding py-12 md:py-16. Entrance: use useReveal from STEP 03 on the panel (one reveal for the whole panel).
```

---

## STEP 07: Work showcase layout (list + stage)

> Tumi check koro: desktop e left e 4 project er list, right e boro preview + details. Hover/click e bodle crossfade. Mobile e stacked card (ager moto). Result number count-up.

```
TASK: Rebuild the Selected work section on the home page as a showcase. Do not change the /projects page or CaseModal.

1. Data: add optional fields to the case type used by HOME_WORK: quote?: string, clientName?: string, clientRole?: string. Leave them undefined for now. Create src/lib/parseResult.ts exporting parseResult(text): returns { prefix, value, decimals, suffix } for strings like "70%", "3x", "+38%", "<1 min" (prefix is anything before the first number, suffix anything after), or null if there is no number.

2. Desktop (lg and up): grid lg:grid-cols-12 gap-8 (hidden below lg).
   Left col-span-5: a vertical tablist (role="tablist", aria-orientation="vertical") with the 4 projects as buttons (role="tab", aria-selected, aria-controls). Each item: category and year (14px, text-body-paper), name (display font 22px), and on the right the result number (display 28px, accent-ink) with its label under it (14px). Inactive: border border-ink/10, bg-transparent. Hover: bg-white. Active: bg-ink, text white, border-ink, result number in accent. Padding p-5, gap-3, rounded-2xl.
   Right col-span-7: the stage (role="tabpanel", aria-labelledby the active tab): bg-panel, rounded-3xl, p-6, text white.
     a. Preview frame: h-[320px], rounded-2xl, bg white/5, border white/10, a slim browser bar on top (three 8px dots and a url pill with the project slug), then the Mock centered and scaled to fit fully (reuse the scale logic from STEP 01).
     b. Below the frame: category and year, name (display 32px), result number very large (display 80px, accent) with count-up using parseResult and gsap (COUNT tokens from STEP 03, restart every time the active project changes, static if isCalm()), result label, the full problem text (no line clamp, 16px, text-body), stack chips, the quote block (only if quote exists: quote text 17px white, then clientName and clientRole 14px), and buttons "Live project" (only if liveUrl) and "Read case study".
   Interaction: the active index is state (default 0). Change it on click, on focus, and on mouse enter with a 120ms hover-intent delay. Arrow Up/Down moves between tabs (roving tabindex). Content change: crossfade, old content fades out in 150ms then new content fades and moves in (opacity 0 to 1, y 8 to 0, 250ms). No autoplay. If isCalm() switch instantly.

3. Mobile (below lg): keep the stacked cards from STEP 01 (preview, name, result, problem, stack, buttons). Render them only below lg (lg:hidden). Make sure no duplicate ids exist between the two structures.

4. Keep the SectionHeader, the "View all projects" link and the disclaimer line.
```

---

## STEP 08: Work mock micro-animations

> Tumi check koro: preview active hole chat typing, chart bar grow + $ count-up, shop item slide + total tick, flow node ekta ekta kore light. Total 2.5s er moddhe, ekbar.

```
TASK: Add short micro-animations to the Mock previews (Mock.tsx). Open Mock.tsx first and read how the four variants (chat, chart, shop, flow) are built.

1. Add an optional prop playKey?: string | number to Mock. When playKey changes (and on first mount when it is defined) run a gsap timeline once. If playKey is undefined, or isCalm() is true, render the final static state and do not animate (other pages that use Mock must look and behave exactly as today).
2. Add data attributes to the existing elements so the timeline can target them (do not restructure the markup):
   - chat: first bubble appears (0.4s), three typing dots pulse for 0.8s, the reply bubble appears, and the caption switches from "Drafted by AI" to "Approved by a person" with a small check icon.
   - chart: bars scaleY from 0 to 1 with stagger 0.06 (origin bottom), and the revenue number counts up from 0 to 48,200 over 1.2s.
   - shop: item rows slide in from the left with stagger 0.12, the total number ticks up to its final value, and the Pay button does one soft scale pulse.
   - flow: the step cards appear one by one (0.3s each) and each accent dot turns on as its card appears.
   Total timeline length at most 2.5s. Use gsap.from so the final state is the normal state (content stays visible if JS fails).
3. Wire it up: in the desktop showcase stage from STEP 07 pass playKey = the active project id. In the mobile stacked cards, create a small wrapper that sets playKey the first time the card enters the viewport (IntersectionObserver, once).
4. The animation must restart cleanly when playKey changes quickly (kill the previous timeline first).
```

---

## STEP 09: Testimonials V2 (desktop grid with featured card + rating summary)

> Tumi check koro: desktop e 1 ta boro featured card (2 column x 2 row) + 5 chhoto card, upore Fiverr/Upwork rating summary. Mobile swipe ager moto.

```
TASK: Upgrade the home Testimonials section (ReviewsGrid). Mobile (below 768px) keeps the swipe row from STEP 01 unchanged.

1. Rating summary: under the SectionHeader, a row of inline pills (flex-wrap gap-3) one per platform that has a real profileUrl: platform icon (brand color, 20px), "5.0" (read from PLATFORM_PROOF, display font 18px white), FaStar in accent, and "120+ jobs" (14px, text-body). Each pill is a link to profileUrl. Pill style: border white/15, rounded-full, px-4 py-2.
2. Desktop (lg and up): grid lg:grid-cols-3 gap-6. The first review is featured: lg:col-span-2 lg:row-span-2, accent border, larger padding (p-10), quote in display font 26px white, stars 24px. The next two reviews stack in the third column (row 1 and row 2). Reviews 4, 5 and 6 fill the third row. All 6 reviews come from the existing selection logic. Between 768px and 1023px use 2 columns without the featured span.
3. Card contents (all cards): a quote mark icon (react-icons/fa FaQuoteLeft, accent, 24px, 32px for the featured), the star row (role="img", aria-label), the quote (normal cards 17px), and the author row (avatar or initials circle, name, role and company, optional source tag, optional "View review" link when screenshotUrl exists). Cards are bg-panel, border white/10, rounded-3xl, p-7, flex flex-col with the author row pinned to the bottom (mt-auto).
4. Entrance: use useReveal (STEP 03) on the cards. No hover rotation or scale.
```

---

## STEP 10: Services bento

> Tumi check koro: desktop e 2 ta boro card (AI agents, SaaS) chhoto animated visual soho, niche 4 ta compact card. Hover e deliverables dekha jay.

```
TASK: Rebuild ServiceCards (widgets.tsx) as a bento grid. Keep the data from services.ts (services array in its current order).

Breakpoints:
- Below 768px: keep the current 2-column compact tiles (icon, name, timeline chip, whole tile is a link, blurb hidden).
- 768px to 1023px: 2-column grid of cards with icon, name, blurb, timeline chip and "See details" link.
- 1024px and up: bento. grid grid-cols-12 gap-4. Item 1 (automation) lg:col-span-7, item 2 (saas) lg:col-span-5, items 3 to 6 lg:col-span-3 each.

Big cards (items 1 and 2): light card (white, border ink/10, rounded-3xl, p-8, min-h-[300px], flex flex-col). Icon 48px, name (display 26px), blurb (17px, text-body-paper, no clamp), timeline chip, and a "See details" link with an arrow icon (LuArrowRight), the whole card links to /services#{id}.
  - Item 1 visual (bottom of the card): a row of 4 small nodes connected by lines, labels from the service's existing visual flow data ("New email", "AI reads it", "Sheet updated", "Team notified"; if it is not in services.ts data move it there from wherever it lives). The nodes light up one after another (accent fill) once when the card enters the viewport (0.4s each), using useIsActive or a ScrollTrigger once. Static all-lit state when isCalm().
  - Item 2 visual: 7 small bars (different heights, ink/15 with the last two accent) that grow once from 0 on enter (0.8s, stagger 0.06), with a small label "MRR" and a number counting up (display font 24px).
Compact cards (items 3 to 6): light card, p-6, icon 40px, name (display 18px), one-line blurb (15px, line-clamp-1), timeline chip. On hover (only where (hover: hover)) the card border becomes accent, the arrow icon appears and moves 4px, and the first 3 items of the service's deliverables list slide down inside the card (grid-rows 0fr to 1fr transition 300ms). On touch devices they stay collapsed.
Entrance: useReveal (STEP 03) on all cards. Hover lift -4px on all cards.
```

---

## STEP 11: Why me restyle

> Tumi check koro: 3 boro statement, upore 01/02/03 orange index, text boro ar clear.

```
TASK: Restyle the "Why clients switch" section cards on the home page. Content text stays as it is.

1. Cards: bg-panel, border white/10, rounded-3xl, p-8 md:p-10, flex flex-col, hover border accent/40 (transition 250ms). Remove the orange number circle.
2. Inside each card, top to bottom: a large index (01, 02, 03) in display font 56px accent (generated from the array index, not hardcoded), the pain label (the existing italic objection text) at 15px text-body with a 1px white/10 divider under it (mt-4 pt-4 border-t), then the answer in display font bold 26px (20px on mobile) white, leading-snug, mt-6.
3. Grid: md:grid-cols-3 gap-6, single column on mobile. Use useReveal (STEP 03) on the cards. Keep the section header and the eyebrow.
```

---

## STEP 12: Process timeline with scroll-drawn line

> Tumi check koro: desktop e upore ekta line scroll korle left to right orange fill hoy, node gulo line pass korle orange hoy. Card text shob shomoy visible. Mobile e vertical line.

```
TASK: Rebuild the Process section as a timeline. Only the line and the nodes are driven by scroll. Text is never faded or hidden.

1. Data (home.ts): add a fourth field "output" to each of the 5 process steps (convert the tuple to an object if needed, keep the existing three values and text): 1 "A one-page scope and the number to improve", 2 "A fixed quote and a clickable design", 3 "A live preview link, updated every week", 4 "A test report plus a speed and security check", 5 "Docs, handover and 30 days of fixes". (Draft copy, the user will edit it.)
2. Desktop (md and up): a 5-column grid. A track runs across the top of the grid at the vertical center of the node row: a 2px line (bg-ink/15) with an accent fill on top of it. Nodes are 36px circles centered on the line, one above each card column (default: white bg, border ink/20, number in ink; "on" state: accent bg, accent border, ink number). Cards sit BELOW the node row and never overlap it: timing chip, title (display 20px), full description (15px, text-body-paper), and a "You get:" line (14px, "You get" in semibold ink, the output text in text-body-paper) separated by a 1px ink/10 border-top.
3. Scroll behavior: a ScrollTrigger on the grid (start "top 75%", end "bottom 55%", scrub true) scales the fill from 0 to 1 on X (transform-origin left). In onUpdate toggle the "on" state of node i when progress * 5 is greater than i (state via a class or data attribute, not React state per frame). Nothing else is scrubbed.
4. Mobile (below md): vertical timeline: the track is a 2px vertical line at left 18px, the fill scales on Y with the same ScrollTrigger logic, nodes (32px) sit on the line, cards have pl-14 and the node is vertically aligned with the title row.
5. isCalm(): fill is 100%, all nodes in the "on" state, no ScrollTrigger.
6. Cards use useReveal (STEP 03) for a one-time entrance. Keep the eyebrow, heading and subtext.
```

---

## STEP 13: Engagement models V2

> Tumi check koro: card e "Best for" line, hover e orange spotlight mouse er pichone, Monthly card e halka glow.

```
TASK: Polish the Engagement models cards on the home page.

1. Data (services.ts MODELS): add bestFor to each model (draft copy, user will edit): Fixed project "A clear product or feature with a known scope.", Monthly partner "Ongoing improvements and automation.", One-week sprint "Validating an idea before a bigger build."
2. Card content order: badge (if any), name, outcome line, then a "Best for" line (label "Best for" 14px semibold white, the text 14px text-body), then the 3 bullets, then the button pinned to the bottom (keep the 24px minimum gap from STEP 01).
3. Spotlight hover: only where (hover: hover). On pointermove set CSS variables --mx and --my on the card (px relative to the card). Add an absolutely positioned overlay inside the card (pointer-events-none, rounded like the card, opacity 0, group-hover opacity 100, transition 250ms) with background radial-gradient(360px circle at var(--mx) var(--my), rgb(255 122 26 / 0.14), transparent 60%). Content stays above the overlay.
4. The badge card (Monthly partner): keep the accent border and add a soft glow shadow (shadow-[0_0_40px_rgb(255_122_26/0.15)]) with a slow 6s opacity pulse of the glow via a keyframe in globals.css. No pulse when prefers-reduced-motion.
5. Use useReveal (STEP 03) for the card entrance. Remove the old gsap block in EngagementModels.
```

---

## STEP 14: Stack section grouped by category

> Tumi check koro: 4 ta group card (Frontend, Backend and data, AI and automation, Business tools), protita te icon chip.

```
TASK: Replace the single chip cloud in the home Tech/Tools section with 4 grouped cards.

1. Data: in about.ts (next to TOOLBOX) add TOOL_GROUPS = [ { title: "Frontend", items: ["Next.js", "React", "Tailwind", "GSAP", "TypeScript"] }, { title: "Backend and data", items: ["Node", "PostgreSQL", "Supabase", "Docker", "REST APIs"] }, { title: "AI and automation", items: ["Claude", "OpenAI", "RAG", "n8n", "Make"] }, { title: "Business tools", items: ["Stripe", "HubSpot", "WordPress"] } ]. Every name must exist in TOOLBOX; verify and report any mismatch.
2. TechTools: render the groups in a grid: 1 column on mobile, 2 on md, 4 on lg, gap-4. Each group is a light card (white, border ink/10, rounded-3xl, p-6): the group title (14px uppercase, tracking 0.12em, font-semibold, text-body-paper), then a flex-wrap row of chips (reuse the existing chip style and the existing brand icon map; names without an icon are text-only chips).
3. Section padding becomes py-14 md:py-24 (it is real content now). Keep the SectionHeader, eyebrow and "Full toolbox" link.
4. Use useReveal (STEP 03) for the cards, stagger 0.08. Chips have a hover lift of -2px only.
```

---

## STEP 15: About V2

> Tumi check koro: boro photo orange frame e (jodi notun orange photo already replace kora thake), photo er upor 2 ta chip (6+ years, 780+ projects), right e 3 row timeline.
> Note: public/images/suman.webp file ta tumi nijer haate notun orange photo diye replace koro. Kilo image bodlabe na.

```
TASK: Rebuild the About section on the home page. Do not edit or replace any image file.

1. Layout: grid lg:grid-cols-12 gap-12 items-center. Left col-span-5: the portrait figure. Right col-span-7: content. Below lg stacked, photo first.
2. Portrait: figure with rounded-[2.5rem], overflow-hidden, bg-accent (orange frame so the orange photo background blends into the edges), aspect-[4/5] (max-h-[460px] on mobile), image /images/suman.webp with object-cover object-top. Add two static chips on top of the figure: bottom-left "{STATS years} years building" and top-right "{STATS projects} projects shipped" (read values from STATS in site.ts), white background, ink text, 14px semibold, rounded-full, px-4 py-2, shadow-lg. No animation on the chips.
3. Right column: eyebrow, the existing H2, the existing paragraph (text-body, 18px), then a 3-row experience timeline, then the "More about me" button (white pill on ink, keep Magnetic).
   Timeline rows (reuse the timeline data that still exists in home.ts if it does; otherwise add it to home.ts): 2025 to now "AI automation and SaaS developer" (agents, workflow pipelines and subscription products that remove the busywork for founders); 2023 to 2025 "Full stack developer" (Next.js, Node and databases: business dashboards, stores and the first subscription products); 2021 to 2023 "Freelance web developer" (HTML, CSS and JavaScript, then landing pages, business sites and WordPress builds for local businesses). Row layout: period on the left (14px, text-body, fixed 120px column), title (display 18px white) and description (15px text-body) on the right, 1px white/10 divider between rows, py-5.
4. Use useReveal (STEP 03) for the figure and the rows. The section background stays ink.
5. In your report say whether /images/suman.webp currently has an orange or a dark background.
```

---

## STEP 16: FAQ V2

> Tumi check koro: left e heading + ek line + "Still unsure? Email me", right e numbered accordion, answer text bhalo dekha jay.

```
TASK: Polish the home FAQ section (FaqList can stay shared with /services; add a variant prop or build a home-specific wrapper, do not change how /services looks).

1. Left column: eyebrow, H2 "FAQ", a line "Short answers to what clients ask first." (16px, text-body-paper) and a link "Still unsure? Email me" using the email from CONTACT_CHANNELS (mailto, text-ink font-semibold, with LuArrowRight, 44px tap height).
2. Accordion rows (home variant): min height 64px, an index (01, 02, 03, 04) in accent-ink 14px semibold on the left (index from the array), the question in display font bold 20px md:22px, a LuPlus icon on the right that rotates 45 degrees when open (300ms). Rows separated by 1px ink/15 borders.
3. Answer: 16px, text-body-paper (full contrast), pb-6, indented to align with the question text. Keep the grid-rows expand animation (500ms) and the aria attributes (aria-expanded, aria-controls, role="region", aria-labelledby). The first item is open by default.
```

---

## STEP 17: Final CTA with "Start with a question" composer card

> Tumi check koro: orange section e left e heading + 2 button, right e white card: topic chip, textarea, Send, niche WhatsApp/Fiverr/Upwork. Send e mailto khole prefilled.

```
TASK: Rebuild the layout of the final CTA section. The orange background, heading text and subline stay. This replaces the old right side (the knot was removed earlier).

1. Data (home.ts): add CTA_TOPICS = ["Automate my business", "Build a SaaS product", "New website", "AI chatbot"] and CTA_REPLY_NOTE = "Usually replies within 24 hours."
2. Layout: grid lg:grid-cols-12 gap-12 items-center inside the .wrap. Left col-span-7: heading, subline, and the two buttons ("Start a project" and Copy email). REMOVE the old "Prefer chat?" row from the left (it moves into the card). Right col-span-5: the composer card. Below lg the card stacks under the buttons, mt-10.
3. Create src/components/home/ContactComposer.tsx (client component): card bg-white, text-ink, rounded-[1.75rem], p-6 md:p-8, shadow-2xl shadow-black/20.
   - Title "Start with a question" (display font 24px bold) and a subline "No brief needed. Pick a topic or just write." (15px, text-body-paper).
   - Topic chips (flex-wrap gap-2), single select, aria-pressed: unselected border border-ink/20 text-ink, selected bg-ink text-white. Chip height 40px, 14px text.
   - A textarea (3 rows, 16px, border border-ink/20, rounded-2xl, p-4, placeholder "What are you trying to build or fix?", focus ring accent).
   - A "Send" button (bg-ink text-white, rounded-full, px-7 py-3, full width on mobile). On click build mailto:{email}?subject={encodeURIComponent("Project enquiry: " + (selected topic or "General"))}&body={encodeURIComponent(textarea value)} and set window.location.href. No backend. If the message is empty and no topic is selected still allow sending (subject "Project enquiry: General").
   - Under a 1px ink/10 divider: "Prefer chat?" (14px semibold) and the channel links (WhatsApp, Fiverr, Upwork from CONTACT_CHANNELS, hide those without a real href, each with its icon SiWhatsapp, SiFiverr, SiUpwork at 18px, 15px bold labels, 44px tap height, open in a new tab with rel="noopener noreferrer", never wrap the labels), then the CTA_REPLY_NOTE line (14px, text-body-paper).
4. Reuse the existing CTA reveal. The mailto email comes from SITE or CONTACT_CHANNELS, never hardcoded.
```

---

## STEP 18: Footer status line

> Tumi check koro: footer er tagline er niche "Available for new projects" + reply note.

```
TASK: Add a small status block to the footer (Footer.tsx). Nothing else changes.

1. Under the tagline add a row: an accent dot with a ping halo (reduced motion: static dot), the text from HERO_STATUS (home.ts, 15px white), and under it the CTA_REPLY_NOTE text (14px, text-body). mt-6.
2. Keep all other footer content, the giant SUMAN wordmark and the 44px tap targets.
```

---

## STEP 19: Final QA (report only)

> Tumi check koro: report ta amake paste koro. Ami dekhe bolbo ki fix lagbe.

```
TASK: Report only. Do not change any file in this task.

1. List the home sections in the order they appear in code with each one's theme (ink/paper/accent).
2. List every ScrollTrigger pin, scrub, scrolled text animation, parallax, physics or floating decorative element still used on the home page. Expected: only the Process line and node scrub and the hero pipeline loop.
3. Search the home page components for opacity-based text colors (text-white/xx, text-ink/xx, opacity-xx on text) and for font sizes below 14px (text-xs, text-[10px] to text-[13px]) and list them with file and line.
4. Search the whole project for hardcoded copies of: 780, 87, 60, "fiverr.com", "upwork.com", "wa.me", the email address, the phone number, outside site.ts. List file and line.
5. Search for mojibake sequences (the characters starting with "Ã", "â€", "â†", "Â") and for any BOM at the start of source files. List them.
6. List components that are no longer used anywhere (for example Marquees, Lanyard, ChartBlock, CtaKnotFx, HomeFx, old Process/Reviews code) with their file paths. Do not delete them.
7. Run lint and build and report the result. If you can run Lighthouse or a similar check, report performance, CLS and LCP for the home page on mobile; if not, say so.
8. Verify reduced motion: for each animation added in steps 03 to 18 say whether it is guarded by isCalm() and what the static state is.
```
