# Home Page Design Spec (trailer-style home)

Home page ekta **trailer**: protita section ekta proshner uttor dey, ar shesh e ekta link diye details page e pathay.
Boss er point: design content ke serve korbe, content ke lukabe na. Client site e dhukei proof dekhbe.

---

## 1. Rules (shob section e lagu)

**Content**

- Ek section = ek kotha. Heading + ek line + 3-6 item + ekta CTA link.
- Details modal/pinned scroll e lukano jabe na. Details page e jabe.
- Home desktop e 8-10 screen er beshi hobe na.
- Shob editable data (number, link, text) ek jaygay: `site.ts` (stats, platform, contact), `home.ts`, `cases.ts`, `services.ts`. Component e hardcode nei.

**Rong**

- Background alternate: **ink (dark) ↔ paper (light)**. Lime shudhu accent (button, number, highlight) ar ekta boro section e (Final CTA).
- Dark section e card = panel (#0C1718) + border. Paper section e card = white + halka border. Exception: Selected Work card dark thakbe (result ta pop korar jonno).

**Typography**

- Section heading (H2): display font, 40-56px desktop, 32-36px mobile.
- Section er upore ekta ek line subtext (18px, readable muted, faded noy).
- Body/card text minimum 15px. Label/tag minimum 14px. Kono opacity diye text fade kora jabe na.

**Spacing**

- Section vertical padding: `py-20 md:py-28` (ager `py-24 md:py-36` theke kom).
- Container: max-width 1280px, side padding 20px mobile / 40px desktop.
- Card radius: 1.75rem. Button: pill.

**Section header pattern (shob section e ek)**

```
[small label]            (optional, 13px uppercase)
Heading                                  [View all →]  (link, right aligned)
One line subtext
```

**Animation**

- Allowed: enter e halka fade/translate reveal (stagger 0.08-0.1), hover e 4px lift ba border color change.
- Remove: pinned/horizontal scroll, text opacity scrub, card dimming/scale-down, physics, tilt, floating decorative art, custom cursor.
- prefers-reduced-motion shob jaygay respect.

**Mobile (390px)**

- Single column, no horizontal page overflow, tap target minimum 44px.
- Hero + Trust strip ekta screen e fit howar chesta.

---

## 2. Final section order + layout

| #   | Section           | Background | Visitor er proshno                         |
| --- | ----------------- | ---------- | ------------------------------------------ |
| 1   | Navbar            | ink        | Ekhane ki ki ache?                         |
| 2   | Hero              | ink        | Tumi ke, ki koro, amar jonno?              |
| 3   | Trust strip       | ink        | Eta ki real?                               |
| 4   | Selected work     | paper      | Dekhao ki baniyecho                        |
| 5   | Testimonials      | ink        | Onno keu bhorsha kore?                     |
| 6   | Services          | paper      | Amar kaj ta tumi korte paro?               |
| 7   | Why me            | ink        | Onno freelancer/agency er cheye keno tumi? |
| 8   | Process           | paper      | Kaj shuru hole ki hobe?                    |
| 9   | Engagement models | ink        | Koto lagbe, kivabe kaj hoy?                |
| 10  | Tech/tools row    | paper      | Ei tools e expert?                         |
| 11  | About (short)     | ink        | Manush ta ke?                              |
| 12  | FAQ               | paper      | Amar chinta gulor uttor ache?              |
| 13  | Final CTA         | **lime**   | Ekhon ki korbo?                            |
| 14  | Footer            | ink        | Aro kichu?                                 |

### 1. Navbar

- Logo, 4-5 link (Home, Services, Projects, Case Study, About), ekta "Let's talk" button (lime).
- Scroll down e hide, up e show (ager moto).

### 2. Hero

- Layout: boro headline (existing "I build software that works alone"), niche subline, 2 CTA ("See selected work", "Start a project"), tar niche choto proof row (avatar + naam + bio).
- Hero te stat number nei (stat Trust strip e).
- Background: solid ink, ekta soft lime glow thakte pare, kintu text er upor contrast kombe na.
- Animation: existing hero fade-in only.

### 3. Trust strip

- Layout (desktop): row 1 = 4 ta boro stat (780+, 6+, 60+, 87%). Row 2 = Fiverr card + Upwork card (light solid card, brand icon, rating boro, jobs boro, "View profile →").
- Mobile: stat 2x2, platform card duto stack.
- Background hero r sathe ek (ink), majhkhane kono ghola color/gradient nei.
- Data: `STATS`, `PLATFORM_PROOF` (site.ts).
- CTA: card click = profile link.

### 4. Selected work

- Layout: 2x2 card grid (mobile 1 column), equal height.
- Card (dark panel, paper bg r upor): preview frame (16/10), meta (category · year), name, **result number boro lime + label**, problem (max 2 line), stack tag, "Live project" (jodi liveUrl thake) + "Read case study".
- 3D art nei, modal nei.
- Header link: "View all projects →" (/projects).
- Real data bosle: client naam/logo ar ek line quote card e jog hobe.

### 5. Testimonials

- Layout: 3-column static grid, 6 ta review. Prothom ta highlighted (lime border). Shob card ek style.
- Card: 5 star, quote (16-17px), naam, role, company, optional avatar, optional Fiverr/Upwork screenshot link.
- Pagination/carousel nei.
- Header link: "Read more on Fiverr/Upwork →" (platform review page).

### 6. Services

- Layout: 3x2 compact card grid (mobile 1 column). Image nei.
- Card (white on paper): icon (brand/line icon), service naam, ek line blurb, timeline chip ("2 weeks"), "See details →".
- Data: services.ts (short blurb + timeline), icon ekta local map e service id diye.
- Header link: "All services →" (/services).

### 7. Why me

- Layout: 3 ta boro differentiator card (icon/number + ek line heading + 1-2 line body). Content existing pain-point/comparison data theke nao (jemon: written update every week, fixed quote before start, 30 days free fixes, one person from call to launch).
- Comparison table home theke soriye /services ba /about e jabe (decision niche).
- Header link: "How I work →" (/services ba /about).

### 8. Process

- Layout: desktop e ek row e 5 step (numbered, naam, timing, ek line). Mobile e vertical list. Pin/horizontal scroll nei.
- Background paper (lime noy).
- Data: existing 5 step.

### 9. Engagement models (NOTUN)

- Layout: 3 ta card: Fixed project, Monthly partner, One-week sprint. Protita e ek line outcome + 3 bullet (existing data) + "Start" button.
- Ekta card `featured` hote pare (lime border + "Most popular" badge), decision niche.
- Data: services.ts er existing engagement models (duplicate koro na, import koro).
- Header link: "Compare in detail →" (/services#models).

### 10. Tech/tools row (NOTUN)

- Layout: ek line e logo/icon row (wrap kore mobile e), 12-18 ta, grayscale na, readable.
- Source: existing TOOLBOX data. Brand icon (react-icons/si) thakle icon, na thakle text chip.
- Interactive/physics nei. Choto section, kom padding.

### 11. About (short)

- Layout: photo ek pashe, heading + 2-3 line + "More about me →" onno pashe.
- Stats ekhane repeat korbe na. Timeline/chart/lanyard nei.

### 12. FAQ

- Layout: 4-5 question accordion (existing FaqList component), single column, max-width 860px.
- Data: services FAQ theke select kora.

### 13. Final CTA

- Only lime section. Boro heading, ek line subtext, 2 button ("Start a project", "Copy email"), niche "Prefer chat? WhatsApp · Fiverr · Upwork" row (16px, bold, readable, lime er upor dark text).
- Data: `CONTACT_CHANNELS`.

### 14. Footer

- 3 column: tagline, nav, social + contact. Giant "SUMAN" lettering rakha jay (decorative, ekbar reveal).
- Real social link, Privacy Policy, Terms.

---

## 3. Current → Target (ekhon ki ki change hobe)

| Section           | Ekhon                           | Change                                    |
| ----------------- | ------------------------------- | ----------------------------------------- |
| Hero              | Done                            | Kichu na                                  |
| Trust strip       | Done                            | Kichu na                                  |
| Selected work     | Done                            | Real data pore                            |
| Testimonials      | Services er pore                | Services er **age** anano, background ink |
| Services          | Image-heavy dark card           | Compact + paper background                |
| Why me            | Table + 3 pain card             | 3 differentiator card, table soriye dao   |
| Process           | Lime section                    | Paper background, ek row                  |
| Engagement models | Home e nei                      | **Notun**                                 |
| Tech row          | Home e nei                      | **Notun**                                 |
| About             | Paper                           | Ink background                            |
| FAQ               | Done                            | Paper background                          |
| Final CTA         | Done                            | Chat row boro kora                        |
| Dev badge         | Next.js dev overlay e red issue | Console check kore fix                    |

---

## 4. Implementation steps (ekta ekta kore, check kore next)

| Step | Kaj                                                            |
| ---- | -------------------------------------------------------------- |
| A    | Section order + background rhythm (ink/paper) + padding komano |
| B    | Services compact card                                          |
| C    | Why me: 3 differentiator card                                  |
| D    | Process static ek row, paper bg                                |
| E    | Engagement models section (notun)                              |
| F    | Tech row (notun)                                               |
| G    | Testimonials polish (highlight, avatar, screenshot support)    |
| H    | Final CTA chat row boro + dev badge console check              |
| I    | Final QA: mobile, contrast, console, section order             |

Protita step er por: desktop + mobile screenshot nao, check koro, tarpor next step.

---

## 5. Prompts

### Rules (protita prompt er shurute paste koro)

```
RULES FOR THIS TASK:
- Do only what this task describes. Do not touch unrelated files or sections.
- Keep the existing design system (colors, fonts, spacing tokens) and prefers-reduced-motion support.
- Editable text, numbers and links must live in data files (site.ts, home.ts, cases.ts, services.ts), not hardcoded in components. Do not duplicate data.
- Do not add any "demo" or "TODO" labels.
- Minimum text size 15px for body/card text and 14px for labels. No opacity-based text fading.
- Run lint and build, then list every file you changed with one line per file.
```

### Step A: order + background rhythm

```
TASK: Reorder the home page sections and apply an ink/paper background rhythm. Do not redesign section internals.

1. Section order in src/app/page.tsx:
   Hero, Trust strip, Selected work, Testimonials (reviews), Services, Why me ("Why clients switch"), Process ("How I build"), About, FAQ, Final CTA. (Engagement models and Tech row will be added later between Process and About, so leave room for them.)
2. Create one place for section themes (a SECTION_THEME map next to the section list in page.tsx or in a small shared file):
   hero: ink, trust: ink, work: paper, testimonials: ink, services: paper, whyMe: ink, process: paper, engagement: ink, tech: paper, about: ink, faq: paper, cta: lime.
   Sections read their background/text colors from their theme, not from hardcoded classes.
3. Apply it now to the existing sections. Inside each section, adjust text/card colors only as needed so contrast stays AA on the new background (paper sections: dark ink text and white cards with a subtle border; ink sections: light text and --color-panel cards with border). Do not change layouts.
   - Services moves from dark to paper.
   - Process moves from lime to paper. Remove the lime background from Process.
   - About moves from paper to ink.
   - Lime is used only by the Final CTA section (and normal accents like buttons/numbers).
4. Selected work keeps its dark cards on the paper background (exception).
5. Reduce every section's vertical padding to py-20 md:py-28 (hero and footer excluded).
6. At the end report: the final section order found in code, and any section where you had to change inner colors.
```

### Step B: Services compact

```
TASK: Make the home page Services section compact. Only the home page version; /services must not change.

1. Remove the service preview images/mocks from the home cards.
2. Layout: 3x2 grid on desktop (md:grid-cols-3), 1 column on mobile. Section sits on the paper background, so cards are white with a subtle border.
3. Card contents, top to bottom:
   - Icon in a 48px rounded square (use react-icons/lu or react-icons/si, pick one fitting icon per service id from a small icon map inside the component: automation, saas, fullstack, websites, chatbot, integration).
   - Service name (display font, 20-22px).
   - One line: the existing blurb from services.ts (max 2 lines).
   - Timeline chip (existing timeline value, e.g. "2 weeks").
   - "See details →" link to /services#{id}.
4. Section header: heading "My Services", one-line subtext, right-aligned link "All services →" to /services.
5. Hover: 4px lift and border color change only. Entrance: simple fade/translate reveal, stagger 0.08.
6. All text from services.ts, nothing duplicated or hardcoded.
```

Baki step gulor prompt (C-I) lagle bolo, ekta ekta kore dibo.

---

## 6. Open decisions (tomar)

1. **Why me te comparison table**: home theke soriye /services ba /about e nibe, na choto version home e rakhbe?
2. **Engagement models e kon card `featured`**: Fixed project, Monthly partner, na One-week sprint?
3. **Testimonials vs Services order**: ekhon proof-first (testimonials age). Tomar client ra jodi prothome "amar kaj korte paro?" diye shuru kore, services 4 e niye ashte paro.

---

## 7. QA checklist (shesh e)

- Hero + Trust strip mobile er first screen e dekha jay.
- Protita section e ek second e bojha jay ki proshner uttor dey.
- Shob text bright, kono faded text nei.
- Home e kono pinned/scrub animation nei.
- Browser console e error/warning nei, dev overlay te issue count 0.
- Shob link/CTA kaj kore, placeholder URL root domain e jay na.
- Real data bosanor checklist: KILO_REDESIGN_GUIDE.md er last section.
