# Portfolio Redesign Guide (step by step with Kilo)

Goal: boss er feedback onujayi site ke "content/proof first" banano, animation support role e rekhe.
Ekta step shesh kore, nijer chokhe check kore, tarpor porer step e jao. Ek sathe duto step diyo na.

## Target Home page order (final)

1. Hero + CTA
2. Trust strip (780+ projects, 87% repeat, 6+ years, Fiverr/Upwork badge)
3. Selected Work (real result + live link card e-i)
4. Services
5. Reviews (static)
6. Why clients switch (comparison table, rekhe dao)
7. Process (static)
8. About (short)
9. FAQ (short)
10. CTA + contact channels (email, WhatsApp, Fiverr, Upwork)

## Rules (protita prompt er shurute eta paste koro)

```
RULES FOR THIS TASK:
- Do only what this task describes. Do not touch unrelated files or sections.
- Keep the existing design system (colors, fonts, spacing, Tailwind tokens).
- Keep prefers-reduced-motion support (isCalm()) working for anything animated you add or keep.
- Put all editable text/links/numbers in the existing data files (site.ts, home.ts, cases.ts), not hardcoded in components.
- No invented content. Where real data is missing, use clearly marked placeholders (e.g. "TODO_REAL_VALUE").
- When done: run lint and build, fix errors, then list every file you changed with one line per file.
```

---

## STEP 1: Home order + Trust strip

Impact: shobcheye boro. Marquee soriye trust strip, section order thik kora.

```
TASK: Reorder the home page sections and replace the marquee with a trust strip.

1. In src/app/page.tsx, reorder sections to this exact order:
   Hero, TrustStrip (new), Selected Work, Services, Reviews, Why Clients Switch, Process, About, FAQ (placeholder section for now, will be built in a later step), CTA.
   Keep existing components for now (About, Process, Reviews stay as they are, only their position changes). Skip FAQ if it does not exist yet.
2. Remove the double Marquees component from the home page (do not delete the component file, it is still used on /services).
3. Create a new TrustStrip component placed directly below the hero. Content:
   - 780+ Projects shipped
   - 6+ Years building
   - 87% Repeat clients
   - 60+ Happy clients
   - A platform proof area with two slots: Fiverr and Upwork. Each slot shows platform name, rating, and jobs completed. Put these values in site.ts as PLATFORM_PROOF with TODO_REAL_VALUE placeholders and an optional profile URL.
   Stats must read from the same source as the existing About stats (do not duplicate numbers in two places).
4. Style: compact, high contrast, readable at a glance, no scrub or pin animations. A simple fade/reveal on enter is fine, using the existing PageMotion approach.
5. Mobile: stats in a 2x2 grid, platform proof below.
```

Check: home e hero er niche stats strip dekha jay? Order thik?

---

## STEP 2: Selected Work cards (modal soriye result card e)

```
TASK: Redesign the Selected Work section on the home page so proof is visible without opening a modal.

1. In WorkSection.tsx, keep the section but change each project card to show directly on the card:
   - Project name, category, year
   - Problem (one line)
   - Result number + result label (large and clear)
   - Stack tags
   - Two buttons: "Live project" (only rendered if liveUrl exists) and "Read case study" (links to /case-study/{slug})
2. Add an optional liveUrl field to the case type and data (cases.ts). Leave undefined for now.
3. Remove the card dimming/brightness and scale-down scroll effects. Keep a simple reveal on enter. Sticky stacking can stay only if it does not reduce readability; if unsure, use a normal vertical stack or 2-column grid.
4. The modal (CaseModal) must no longer be the only way to see details. Either remove it from the home page or keep it as an optional "Quick view" button. Do not break /projects, which also uses CaseModal.
5. The disclaimer "Demo projects and numbers. Swap in your real work." stays for now (it will be removed when real data is inserted).
```

Check: card dekhei problem + result bojha jay? Live button hide thake jodi link na thake?

---

## STEP 3: Reviews static

```
TASK: Replace the paginated reviews carousel on the home page with a static grid.

1. In ProcessReviews.tsx (ReviewsGrid), remove pagination and the exit/enter page transitions.
2. Show a static grid of featured reviews only. Add an optional featured: true flag to review items in home.ts and show 6 items (first 6 if no flags). 3 columns on desktop, 1 on mobile.
3. Each review card: star rating, quote, author name, role. Add optional fields company and screenshotUrl (a link/image for a Fiverr or Upwork review screenshot). Render them only when present.
4. Keep a simple reveal-on-enter. Remove hover rotate/scale effects that reduce readability.
5. Keep the "Sample client" data as is for now.
```

---

## STEP 4: FAQ on home + contact channels

```
TASK: Add a short FAQ section and a multi-channel contact block to the home page.

FAQ:
1. Reuse the existing FaqList component from services. Show only these 4 questions from the existing services FAQ data: "Can you work on my existing website or app?", "Who owns the code and accounts?", "How do payments work?", "What do AI tools cost to run?". Do not duplicate the text: import from the same data source and select by index or id. Place it after About, before the CTA.

Contact channels:
2. In site.ts add CONTACT_CHANNELS with: email (Suman@bytefied.com), whatsapp, fiverr, upwork. Use TODO_REAL_VALUE for the ones not yet known.
3. In the final CTA section keep the headline and the email button, and add a row of channel buttons (WhatsApp, Fiverr, Upwork). Hide any channel whose value is a TODO placeholder.
4. Do not add a form in this task.
```

---

## STEP 5: Process static

```
TASK: Replace the pinned horizontal-scroll Process section on the home page with a static layout.

1. In ProcessReviews.tsx (ProcessPin), remove the GSAP pin and horizontal scroll on desktop and the progress bar.
2. Render the 5 existing steps (Discover, Plan & Design, Build, Automate & Test, Launch & Support, with their timings) as a simple 5-column row on desktop and a vertical list on mobile. Keep all existing text.
3. Add a simple stagger reveal on enter only.
```

---

## STEP 6: About short

```
TASK: Replace the home page About block with a short version.

1. On the home page only, replace the lanyard, experience timeline and projects-per-year chart with: heading, the existing body paragraph, portrait photo (static, no physics), and a link "More about me" to /about.
2. Stats must not be repeated here (they now live in the TrustStrip).
3. Remove the POV paragraph section ("Looks aren't enough...") from the home page. Do not delete its component if other pages use it.
4. Do not change the /about page.
```

---

## STEP 7a: Footer and social links

```
TASK: Fix footer and header social links.

1. In site.ts replace the GitHub and LinkedIn root-domain placeholders with TODO_REAL_VALUE, and make Footer/Header hide any social link that is still a placeholder.
2. Add Fiverr and Upwork links from CONTACT_CHANNELS to the footer social column.
3. Create simple /privacy-policy and /terms pages with a clear TODO placeholder body, and link them in the footer.
```

## STEP 7b: SEO basics

```
TASK: Add basic SEO metadata to the Next.js App Router project.

1. In the root layout add metadata: metadataBase (use an env var SITE_URL), openGraph (title, description, url, siteName, image placeholder at /og.png), twitter card summary_large_image.
2. Add src/app/sitemap.ts listing all static routes plus all case study slugs.
3. Add src/app/robots.ts allowing all and pointing to the sitemap.
4. Add JSON-LD (Person + WebSite) on the home page.
5. Do not change page content.
```

## STEP 7c: Chat widget

Age ek ta decision nao: chat widget rakhbe? `/api/chat` route nei, tai ekhon backend chara local brain e cholche.

```
TASK: Handle the chat widget.
(Option A: keep) Make sure ChatWidget works fully without /api/chat: if the route does not exist or OPENAI_API_KEY is not set, use only the local brain and never call /api/chat. Remove the 4.5s teaser popup.
(Option B: remove) Remove ChatWidget from the layout, keep the component files.
```

---

## STEP 8: Final cleanup and check

```
TASK: Final check after the redesign. Do not add features.

1. Search the home page for any remaining pinned or scrubbed animations (ScrollTrigger pin, scrub on text opacity) and list them. Do not change /about, /services, /projects unless I say so.
2. Make sure everything still respects prefers-reduced-motion.
3. Run lint and build and report errors.
4. Report the final home page section order as found in code.
```

Tarpor nijer chokhe check koro: mobile, slow scroll, first screen e proof dekha jay kina.

---

## Real data insert checklist (design shesh hole)

| Ki                                                            | Kothay                                                                                  |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Real projects (name, problem, result, stack, liveUrl, images) | cases.ts + cases.extended.json                                                          |
| Disclaimer line soriye dao ("Swap in your real work")         | WorkSection.tsx:316, ProjectsExplorer.tsx:399, CaseList.tsx:87, CaseStudyDetail.tsx:252 |
| Real reviews (name, role, company, screenshot)                | home.ts REVIEWS                                                                         |
| Fiverr/Upwork rating + jobs + profile URL                     | site.ts PLATFORM_PROOF, CONTACT_CHANNELS                                                |
| GitHub, LinkedIn, WhatsApp                                    | site.ts                                                                                 |
| Before/after images for each case                             | /public/work/{slug}.webp and {slug}-before.webp                                         |
| OG image                                                      | /public/og.png                                                                          |
| Phone number (hardcoded)                                      | Footer.tsx:85, move to site.ts                                                          |

Client er permission niye project er nam/logo/result use koro.
