# V2 Spec — Living Document

> The up-to-date description of what the finished v2 site will look like and how it is built.
> Updated at the end of every phase so it always matches the code. Product decisions live in `docs/PRD.md`; this file describes the build.
>
> **Status:** single-page redesign + Sydney Marathon Mission section built on `v2-redesign`, awaiting review · **Last updated:** 2026-12-16

---

## 1. Sitemap & navigation

One scrolling page at `/`. The top bar links to sections lower on the same page.

| Anchor | Section | Purpose | Tone |
|---|---|---|---|
| `#top` | Hero | 10-second positioning (PRD §6.2, §7.2) | dark |
| `#about` | About + proof row | Who / what / where; 3 proof numbers (§6.3) | light |
| `#experience` | Experience | Roles with one impact line + compact education (§6.4) | light |
| `#work` | Selected Work | ≤ 3 case studies as stacking cards (§6.5) | light |
| `#beyond` | Beyond Work | 4 one-line interest tiles (§6.6) | dark |
| `#marathon` | Sydney Marathon Mission | Why Santi is running, the foundation, race facts, donate link (not in PRD; Santi 2026-12-16) | light |
| `#contact` | Contact | Channels + form (§6.7) | dark (warm glow) |
| any other path | Not Found | "Page not found" + button to `/` | light |

- Nav links: About · Experience · Work · Beyond · **Sydney Marathon Mission** (highlighted pill: bronze outline, soft bronze fill, dot), plus a **Contact** pill on the right. Labels [[TBD: confirm]].
- The section in the middle of the screen is marked as current in the nav (`aria-current`).
- `vercel.json` rewrites every path to `index.html`; `App` shows the 404 page for anything other than `/`.
- **Supersedes PRD §7.1** (multi-page with one route per section, see Decision log). PRD §7.1 and the §8 route checks still need updating in `docs/PRD.md`.

---

## 2. Section specs

All copy comes from `src/content.js`. Sections below the hero fade and un-blur into view on scroll (`Reveal`), unless the visitor prefers reduced motion.

### Header (fixed)
Name · thin divider · nav links · Contact pill. Three looks, chosen by what is under it:
- **clear** — transparent with white text over the hero
- **light** — frosted white with dark text over white sections
- **dark** — frosted black with white text over black sections and the footer

Below 1024 px (`lg`): name + hamburger on the right (6 nav items don't fit a tablet bar); opens a full-screen black menu (native `<dialog>`; closes on link, `Esc`, X, or tap on empty space).

### Hero `#top`
Full-screen, near-black with a slowly drifting bronze glow (stands in for a photo, [[TBD: visual]]).
1. Eyebrow: name
2. `h1` headline [[TBD]], words fade in one by one
3. One-liner (Santi's edit of the PRD draft) · operator value [[TBD]] · ambition [[TBD]]
4. Buttons: primary [[TBD label]] → `#about` (white pill + arrow badge) · "Resume" (glass pill, downloads PDF)

### About `#about`
Small "About" label → large statement (¶1 [[TBD]]) with ¶2–3 [[TBD]] below, photo on the right (4:5, rounded) → proof row: 3 numbers with labels under thin lines (300% · 2,000+ · Top 10%, from v1 copy; picks [[TBD]]).

### Experience `#experience`
Large heading → rows separated by lines: **title** · org (grey), impact line below, dates on the right. 5 roles (ARQ dates + all impact lines [[TBD]]) → "Education" label → 3 compact rows.

### Selected Work `#work`
Centered large heading → 3 cards. Each card: dark glow panel (number, status pill, title, role) + Problem / What I did (check list) / Outcome. On desktop the cards are sticky, so each slides over the previous one with a small offset.

### Beyond Work `#beyond`
Black section, large heading, 2×2 tiles (1 column on mobile): Training, Reading, Football, Travel (from v1 copy; picks [[TBD]]).

### Sydney Marathon Mission `#marathon`
Large heading → two columns:
- Left: "The mission" label + 1–2 paragraphs in large display type ([[TBD]]) → "The foundation" label, foundation name, 1–2 sentence description, link button to the foundation's site (all [[TBD]]).
- Right (sticky on desktop): bronze-glow card with race facts (Race date [[TBD]] · Distance 42.2 km · Goal [[TBD]]) and a full-width donate button → fundraising page ([[TBD]] link; shows as a dimmed, non-clickable pill until provided).

### Contact `#contact`
Warm-glow dark band, centered: "Let's connect" (v1 heading) · location line (v1, confirm) · buttons: Email me (white + arrow), LinkedIn (glass, new tab), Book a Call ([[TBD]], not a link) → white card with "Send a message" form (name, email, subject, message; inline status).

### Footer
Black: name + © year · "Sections" column (anchor links) · "Elsewhere" column (LinkedIn, Email, Resume). Final content [[TBD]].

---

## 3. Design system (tokens)

CSS variables in `src/styles/index.css`, mapped to Tailwind names in `tailwind.config.js`. Components use only these names (plus Tailwind's `white` with opacity on dark backgrounds).

| Group | Token → value |
|---|---|
| Light | `paper` #ffffff · `surface` #f3f3f1 (inputs, light pills) · `ink` #0a0a0a · `muted` #5e5e5e (body, 6.4:1) · `subtle` #8a8a8a (labels, org names, large text only) · `line` #e5e5e3 · `glass` white 88% (header) |
| Dark | `night` #050505 · `night-surface` #121212 (tiles) · `night-muted` #9b9b9b (7.3:1) · `night-line` #262626 · `night-glass` black 80% (header) |
| Accent | `bronze` #c49a6c (`.hero-glow` gradient, highlighted nav item outline and dot) · `bronze-soft` bronze 16% (highlighted nav item fill) |
| Type | `font-display` Manrope 500/600 (headings, numbers, nav name) · `font-sans` Inter 400/500/600 (body). Google Fonts `<link>` + preconnect |
| Type scale | h1 `text-5xl`→`md:text-7xl` · section h2 `text-4xl`→`md:text-6xl` · statement `text-3xl`→`md:text-[2.75rem]` · numbers `text-5xl`→`md:text-6xl` · labels `text-sm uppercase tracking-[0.2em]` |
| Tracking | `tracking-tightest` −0.045em on display text |
| Radius | buttons full pill · cards `rounded-[2rem]` · inner panels `rounded-[1.5rem]` · tiles `rounded-[1.75rem]` |
| Shadow | `shadow-card` soft 80 px drop for floating cards |
| Spacing | Tailwind 4 px scale; gutters `px-6 md:px-10`; sections `py-24 md:py-36`; header `--header-height` 4.5rem (`h-header`, `pt-header`) |
| Layout | `max-w-6xl` content width |
| Breakpoints | Tailwind defaults; full nav from `lg` (1024), hamburger below; checked at 390, 1024 and 1440 |
| Motion | `animate-word-in` (hero words, 800 ms blur-in, staggered 70 ms) · `animate-drift` (hero glow, 18 s loop) · `.reveal` (700 ms fade + 24 px rise + blur on scroll-in) · smooth anchor scrolling. All off under `prefers-reduced-motion` |
| Focus | global `:focus-visible` 2 px outline in `currentColor` (works on light and dark) |

---

## 4. Component inventory

| Component | Props | Job | Used in |
|---|---|---|---|
| `Header` | `overHero?`, `basePath?` (`''` home, `'/'` on 404) | Fixed top bar; picks clear/light/dark look; nav + CTA; mobile menu state | Home, NotFound |
| `MenuButton` | `open`, `onClick` | Hamburger ↔ X with `aria-expanded`/`aria-controls`/`aria-label` | Header, MobileMenu |
| `MobileMenu` | `open`, `onClose`, `items`, `activeId` | Full-screen `<dialog>` with section links | Header |
| `Footer` | `basePath?` | Black footer with columns | Home, NotFound |
| `Section` | `id`, `heading`, `tone` (`light`/`dark`), `align?` | Anchor, background, spacing, large `h2` | Experience, Work, Beyond |
| `Reveal` | `as?`, `delay?`, `className?`, rest | Fade/blur-in on first scroll into view | most sections |
| `Button` | `href?` (else `<button>`), `variant` (`light`/`dark`/`inverse`/`glass`), `arrow?`, rest | The only button style: pill, optional round arrow badge | Hero, Contact, ContactForm, NotFound |
| `TimelineItem` | `title`, `org`, `dates`, `impact?`, `size?` | One experience/education row | Experience |
| `LinkButton` | `href` (null = not provided yet), `label`, `tone?` (`onDark`/`onLight`), `className?`, Button props | Button for links that may be missing: new tab for external links, dimmed non-clickable pill when `href` is null | Contact, Marathon |
| `CaseStudyCard` | `index`, `title`, `role`, `status?`, `problem`, `actions[]`, `outcome`, `labels` | One sticky case-study card | Work |
| `InterestTile` | `title`, `line`, `delay?` | One dark interest tile | Beyond |
| `ContactForm` | `copy` | Form + `role="status"` message; calls `sendContactMessage` | Contact |

Hooks: `usePageMeta` (title + description) · `useInView(id, rootMargin)` (is the hero still visible) · `useActiveSection(ids)` (nav highlight) · `useDarkUnderHeader()` (is a `[data-tone="dark"]` element under the header).

---

## 5. Architecture

### Folder structure
```
docs/                PRD, this spec
public/              served as-is: index.html, resume.pdf, profile.webp, icons, manifest
src/
  index.js           mounts <App/>
  App.jsx            '/' → Home, anything else → NotFound
  content.js         ALL copy, links and metadata
  pages/             Home (composes sections), NotFound
  sections/          Hero, About, Experience, Work, Beyond, Marathon, Contact
  components/        reusable UI (table above)
  services/          contact.js (EmailJS)
  hooks/             usePageMeta, useInView, useActiveSection, useDarkUnderHeader
  styles/index.css   Tailwind layers, design tokens, .hero-glow, .reveal
tailwind.config.js   token names, fonts, tracking, animations
vercel.json          rewrite all paths to index.html (so unknown paths reach the 404 page)
.env.example         names of required env vars
```

### Navigation
Plain `<a href="#section">` links: no router and no JavaScript needed to move around. `scroll-margin-top` keeps section tops below the fixed header; smooth scrolling only when motion is allowed.

### Content layer
`src/content.js` exports `site`, `sections` (with optional `highlight`), `nav`, `hero`, `proof`, `about`, `experience`, `work`, `beyond`, `marathon`, `contact`, `footer`, `notFound`. Missing values use `TBD('…')` and render as visible `[[TBD: …]]`; list them with `grep -n "TBD(" src/content.js`.

### Services
`src/services/contact.js` → `sendContactMessage({ name, email, subject, message })`. Throws if env vars are missing or EmailJS fails; the form shows its error message.

| Env var (Vercel: Preview + Production; locally `.env.local`) |
|---|
| `REACT_APP_EMAILJS_SERVICE_ID` |
| `REACT_APP_EMAILJS_TEMPLATE_ID` |
| `REACT_APP_EMAILJS_PUBLIC_KEY` |

### Dependencies
Runtime: `react`, `react-dom`, `@emailjs/browser`, `react-scripts`. Dev: `tailwindcss`, `postcss`, `autoprefixer`, `source-map-explorer`.
Production build: JS 66.9 kB gzip (v1: 104 kB), CSS 4.8 kB (v1: 11.4 kB).

---

## 6. Refactor log

| Phase | Change | Why | Status |
|---|---|---|---|
| P1 | Removed 16 packages: `next`, `axios`, `framer-motion`, `lottie-react`, `@tailwindcss/typography`, `web-vitals`, 4× `@testing-library/*`, `webpack-bundle-analyzer`, `aos`, `react-fast-marquee`, `react-toastify`, `react-icons`, `react-router-dom` | Unused or replaced (CSS/IntersectionObserver animation, inline status, inline SVG icons, anchor navigation) | ✅ |
| P1 | Deleted CRA leftovers, unused images, `GlowCard` | Dead code | ✅ |
| P1 | Fixed manifest; added `npm run lint` (0 warnings); removed `test`/`eject` scripts | Audit | ✅ |
| P2 | All copy in `src/content.js` | PRD §8 | ✅ |
| P3 | Replaced v1 UI with `pages/` + `sections/` + `components/` | Clean-slate redesign (PRD §7) | ✅ |
| P3 | EmailJS moved to `services/contact.js` with env vars | Credentials were hard-coded in a UI component | ✅ |
| P3 | Multi-page routes → one scrolling page; removed router, `Layout`, `Page`, `NextPageLink`, `ContactLink`, per-route pages | Santi's UX decision (2026-12-15) | ✅ |
| P3 | Placeholder pill for missing links moved from Contact into shared `LinkButton` | Needed in two places (Book a Call, donate/foundation links) | ✅ |
| P3 | Header look now follows the section starting right below it (1 px line under the header) | After a nav jump the strip behind the header shows the previous section, so the header looked wrong | ✅ |
| P4 | `GENERATE_SOURCEMAP=false` for production (Vercel env var) | 13 MB public source map | planned |

---

## 7. Decision log

| Date | Decision | Reason | Who |
|---|---|---|---|
| 2026-12-07 | PRD merged to `main` (PR #5) before work started | PRD had only lived on `imperfect/perfect-website` | Santi |
| 2026-12-07 | Keep CRA + Tailwind | PRD §8 "keep the existing stack" | PRD |
| 2026-12-08 | All v2 work on `v2-redesign`, merged to `main` once at the end | Avoid a half-redesigned live site | Santi |
| 2026-12-08 | Go straight to the new build for a first visual | Santi wants a visual to iterate on | Santi |
| 2026-12-08 | Native `<dialog>` for the (mobile) menu | Built-in `Esc`, inert background, focus return; no library | Claude |
| 2026-12-08 | `usePageMeta` hook instead of React 19 `<title>` hoisting | Avoids a second `<title>` next to the static one | Claude |
| 2026-12-08 | Reuse v1 copy where final text is TBD (Pausa, Synthesis, Beyond, location) | Real content beats placeholders for a first visual; flagged for review | Claude (review) |
| 2026-12-15 | **One scrolling page with a top nav bar** instead of a hamburger + one route per section | Santi prefers the perform.framer.website UX | Santi |
| 2026-12-15 | **Look & feel from perform.framer.website**: monochrome, Manrope display type, tight tracking, pill buttons with arrow badge, stacking cards, black sections, blur-in motion | Santi likes its aesthetics and colors | Santi |
| 2026-12-15 | Dark bronze-glow gradient instead of a hero photo | No photo of Santi for the hero yet; reference's stock photos aren't ours to use | Claude (provisional) |
| 2026-12-15 | Mapping: proof row = stats row; Work = stacking cards; Beyond = black section; Contact = closing CTA band + form card | Creative merge of the reference's sections with PRD content | Claude (review) |
| 2026-12-15 | Header switches between clear / light / dark depending on what's under it | Keeps nav readable over both white and black sections | Claude |
| 2026-12-16 | Add a **Sydney Marathon Mission** section with a highlighted nav item, fundraising link, mission and foundation context | Santi's request | Santi |
| 2026-12-16 | Marathon section placed after Beyond (light, between two dark sections); nav item is a bronze pill | Keeps light/dark rhythm; bronze ties it to the site's accent | Claude (review) |
| 2026-12-16 | Full nav from 1024 px; hamburger below | 6 items no longer fit at 768 px | Claude |
| 2026-12-15 | Removed `react-router-dom`; any non-`/` path shows the 404 | Router was only needed for multiple routes | Claude |

---

## 8. Open items

| Item | Blocks |
|---|---|
| Update PRD §7.1 and §8 (routes, "Next →", per-route titles) to the single-page model; add the Marathon section to §5/§6 | PRD consistency |
| Hero visual: photo of Santi, or keep the glow (§6.2) | Hero |
| Nav labels and Contact CTA wording; Book a Call link (§6.1, §10 Q5) | Header, Contact |
| Hero: headline (currently `TBD('Santi')`), operator value, ambition, primary CTA; confirm one-liner (§6.2) | Hero |
| Proof row: which 3 numbers (§6.2 proof strip) | About |
| About ¶1–3, word limit, photo (§6.3) | About |
| ARQ dates, 5 impact lines, intern merges, GPAs (§6.4) | Experience |
| Work: Pausa problem + systems, PO case (NDA?), Synthesis status + outcome, media, tags (§6.5) | Work |
| Beyond: final tile picks and lines (§6.6) | Beyond |
| Contact: keep form?, location wording, "Let's connect" heading (§6.7) | Contact |
| Marathon: mission paragraphs, foundation name + description + website, race date, fundraising goal, donate label, **fundraising page URL** | Marathon |
| Footer content (§6.8) | Footer |
| Site meta description, OG image, static meta in `index.html` (§8) | P4 |
| Analytics: Vercel Analytics or none (§4) | P4 |
| Updated resume PDF (§6.2) | launch |
| Personality adjectives, target role, "risk-averse" (§3, §10) | copy |
| Vercel env vars for EmailJS (Santi to add) | Contact form on preview/prod |

---

## 9. Phase status

| Stage / Phase | Status |
|---|---|
| Stage 0 — Preflight | ✅ |
| Stage 1 — Audit | ✅ |
| Stage 2 / P0 — Plan, spec, `CLAUDE.md` | ✅ |
| P1 — Cleanup (deps, dead files) | ✅ |
| P2 — Content layer | ✅ structure · 🔄 copy (TBDs) |
| P3 — New design | 🔄 single-page redesign built, awaiting review |
| P4 — Polish | ⏳ |
| P5 / Stage 4 — Release | ⏳ |
