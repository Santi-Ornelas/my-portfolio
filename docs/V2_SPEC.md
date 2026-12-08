# V2 Spec — Living Document

> The up-to-date description of what the finished v2 site will look like and how it is built.
> Updated at the end of every phase so it always matches the code. Product decisions live in `docs/PRD.md`; this file describes the build.
>
> **Status:** first full visual built on `v2-redesign` (P1–P3 first pass), awaiting review · **Last updated:** 2026-12-08

---

## 1. Sitemap & routes

| Path | Page | Purpose | Next → |
|---|---|---|---|
| `/` | Home | 10-second positioning (PRD §6.2, §7.2) | primary CTA → `/about` |
| `/about` | About | Who / what / where in ≤ 3 paragraphs (§6.3) | `/experience` |
| `/experience` | Experience | Roles with one impact line each + compact education (§6.4) | `/work` |
| `/work` | Selected Work | ≤ 3 product case studies (§6.5) | `/beyond` |
| `/beyond` | Beyond Work | 3–4 one-line interest tiles (§6.6) | `/contact` |
| `/contact` | Contact | One obvious way to reach me (§6.7) | none ([[TBD: none / back to Home]]) |
| `*` | Not Found | "Page not found" + button to `/` (§8) | — |

Labels and paths are [[TBD: confirm, PRD §7.1]]. The order of `pages` in `content.js` = menu order = "Next →" order = routes.

Every route: own `<title>` + meta description (via `usePageMeta`), scroll to top on entry, loads directly and on refresh (`vercel.json` rewrite).

---

## 2. Page specs

All pages render inside `Layout`: sticky header (menu button top-left, name top-right → `/`), `<main>`, footer. Inner pages use `Page` (meta, `h1`, content, `NextPageLink`). All copy comes from `src/content.js`.

### Home `/` — built
Vertically centred in one viewport (`100svh` minus header):
1. Eyebrow: name
2. `h1` headline — [[TBD]]
3. One-liner — PRD §6.2 draft (confirm)
4. Operator value — [[TBD]] · Ambition — [[TBD]]
5. Buttons: primary [[TBD label]] → `/about` · secondary "Resume" (downloads `/resume.pdf` as `Santiago-Ornelas-Resume.pdf`)
6. Not built: proof strip (optional, [[TBD]]) and visual ([[TBD]]).

### About `/about` — built
`h1` · three paragraphs ([[TBD]] ×3) beside the photo (`/profile.webp`, 4:5 crop; below the text on mobile) · Next → Experience.

### Experience `/experience` — built
`h1` · ordered list of `TimelineItem` (dates column | title · org + impact line) for 5 roles per PRD §6.4 (ARQ dates and all impact lines [[TBD]]) · `h2` Education with 3 compact entries (no GPAs) · Next → Work.

### Selected Work `/work` — built
`h1` · 3 `CaseStudy` rows (left: title, role, status pill; right: Problem / What I did / Outcome):
1. Pausa — actions and outcome from v1 copy; problem [[TBD]]
2. PO case — all [[TBD]]
3. Synthesis Intelligence — problem/action condensed from v1; status and outcome [[TBD]]

Not built: media and tech tags (PRD: [[TBD]]). Next → Beyond.

### Beyond Work `/beyond` — built
`h1` · 2-column grid (1 on mobile) of 4 `InterestTile`s: Training, Reading, Football, Travel — lines condensed from v1 copy (picks [[TBD]]) · Next → Contact.

### Contact `/contact` — built
`h1` · `ContactLink` rows: Email (mailto), LinkedIn (new tab), Book a Call ([[TBD]], not a link) · location line (v1 wording, confirm) · `h2` "Send a message" + `ContactForm` (name, email, subject, message; inline status).

### Not Found `*` — built
`h1` "Page not found" + "Back to home" button.

### Footer — built (provisional)
`© {year} Santiago Ornelas` · LinkedIn · Email. Final content [[TBD]].

---

## 3. Design system (tokens)

CSS variables in `src/styles/index.css`, mapped to Tailwind names in `tailwind.config.js`. Components use only these names, never raw hex values.

> **Provisional** ("calm, editorial", light-first) so there is something to react to. Replace once the design direction is decided.

| Group | Token → value |
|---|---|
| Color | `paper` #faf8f5 (page bg) · `surface` #ffffff (tiles, inputs) · `ink` #1c1b19 (text) · `muted` #5f5b54 (secondary text, ≈ 6.4:1 on paper) · `line` #e4dfd7 (dividers) · `accent` #2440b3 (buttons, hover, focus, current page) · `accent-hover` #1b3290 · `accent-ink` #ffffff (text on accent) |
| Theme | Light only. Theme toggle removed pending decision [[TBD]] |
| Type | `font-display` Fraunces 400/500 (headings, names, large links) · `font-sans` Inter 400/500/600 (body). Loaded from Google Fonts with preconnect |
| Type scale | h1 `text-4xl` → `md:text-6xl` (Home `md:text-7xl`) · h2 `text-2xl` → `md:text-3xl` · body `text-base`/`text-lg` · labels `text-xs uppercase tracking-widest` |
| Spacing | Tailwind 4 px scale; page gutters `px-6 md:px-10`; page padding `py-16 md:py-24` |
| Layout | content max width `max-w-5xl`; prose `max-w-prose`; header height `h-16` |
| Breakpoints | Tailwind defaults (`sm` 640, `md` 768, `lg` 1024); check at 390 / 768 / 1280 |
| Motion | `animate-enter`: fade + 8 px rise, 300 ms ease-out on page and menu entry; only under `motion-safe:` (none with reduced motion) |
| Focus | global `:focus-visible` 2 px `accent` outline, 3 px offset |

---

## 4. Component inventory

| Component | Props | Job | Used in |
|---|---|---|---|
| `Layout` | `children` | Skip link, sticky header, menu state, `<main>`, Footer; scroll to top on route change | `App` |
| `MenuButton` | `open`, `onClick` | Hamburger (3 bars) / X; `aria-expanded`, `aria-controls`, `aria-label` | `Layout`, `MenuOverlay` |
| `MenuOverlay` | `open`, `onClose`, `pages`, `currentPath` | Full-screen native `<dialog>`; closes on link, `Esc`, click on empty space; `aria-current` on current page | `Layout` |
| `Footer` | — (reads `footer` content) | Footer line + links | `Layout` |
| `Page` | `meta`, `heading`, `next?`, `children` | Meta tags, `h1`, content, `NextPageLink` | all inner pages, NotFound |
| `NextPageLink` | `to`, `label` | "Next → {label}" | `Page` |
| `Button` | `to` \| `href` \| neither (→ `<button>`), `variant` (`primary`/`secondary`), `className`, rest | The only button/CTA style | Home, NotFound, ContactForm |
| `TimelineItem` | `title`, `org`, `dates`, `impact?` | One role or education entry (`<li>`) | Experience |
| `CaseStudy` | `title`, `role`, `status?`, `problem`, `actions[]`, `outcome`, `labels` | One case study | Work |
| `InterestTile` | `title`, `line` | One interest (`<li>`) | Beyond |
| `ContactLink` | `label`, `value`, `href?` | One contact channel; plain text when no `href` | Contact |
| `ContactForm` | `copy` (labels, fields, messages) | Form + `role="status"` message; calls `sendContactMessage` | Contact |

Hook: `usePageMeta({ title, description })` — sets `document.title` and the description tag.

---

## 5. Architecture

### Folder structure
```
docs/                PRD, this spec
public/              served as-is: index.html, resume.pdf, profile.webp, icons, manifest
src/
  index.js           mounts <App/>
  App.jsx            router: one lazy route per entry in content.pages, plus 404
  content.js         ALL copy, links and page metadata
  pages/             Home, About, Experience, Work, Beyond, Contact, NotFound
  components/        reusable UI (table above)
  services/          contact.js (EmailJS)
  hooks/             usePageMeta.js
  styles/index.css   Tailwind layers + design tokens
tailwind.config.js   token names → CSS variables, fonts, enter animation
vercel.json          SPA rewrite
.env.example         names of required env vars
```

### Routing
- `BrowserRouter` → `Layout` → `Suspense` → `Routes`. Routes are generated from `content.pages`; each page is a `React.lazy` chunk (~1 kB each).
- `App` passes each page `meta`, `heading` (= menu label) and `next` (the following entry in `pages`).
- `vercel.json` rewrites every path to `/index.html`; Vercel serves real files first, so `/resume.pdf` and assets are unaffected.

### Content layer
`src/content.js` exports `site`, `pages`, `ui`, `home`, `about`, `experience`, `work`, `beyond`, `contact`, `footer`, `notFound`. Missing values use `TBD('…')`, which renders as visible `[[TBD: …]]`; find them with `grep -n "TBD(" src/content.js`.

### Services
`src/services/contact.js` → `sendContactMessage({ name, email, subject, message })`. Throws if env vars are missing or EmailJS fails; the form shows the error message and logs the details.

| Env var (Vercel: Preview + Production; locally `.env.local`) |
|---|
| `REACT_APP_EMAILJS_SERVICE_ID` |
| `REACT_APP_EMAILJS_TEMPLATE_ID` |
| `REACT_APP_EMAILJS_PUBLIC_KEY` |

`REACT_APP_*` values are inlined into the bundle at build time: configuration, not secrets. Protect them by restricting allowed origins in the EmailJS dashboard.

### Dependencies
Runtime: `react`, `react-dom`, `react-router-dom`, `@emailjs/browser`, `react-scripts`. Dev: `tailwindcss`, `postcss`, `autoprefixer`, `source-map-explorer`.
Production build: JS 76 kB gzip main + ~1 kB per page (was 104 kB, one bundle); CSS 3.7 kB (was 11.4 kB).

---

## 6. Refactor log

| Phase | Change | Why | Status |
|---|---|---|---|
| P1 | Removed 15 packages: `next`, `axios`, `framer-motion`, `lottie-react`, `@tailwindcss/typography`, `web-vitals`, 4× `@testing-library/*`, `webpack-bundle-analyzer`, `aos`, `react-fast-marquee`, `react-toastify`, `react-icons` | Unused or replaced (CSS animation, inline form status, text arrows) | ✅ |
| P1 | Deleted CRA leftovers (`App.css`, `logo.svg`, `App.test.js`, `setupTests.js`, `reportWebVitals.js`), unused images (`blockfin-*`, tech logos, 3 public SVGs), `GlowCard` | Dead code | ✅ |
| P1 | Fixed manifest name/colours; added `npm run lint` (0 warnings allowed); removed `test`/`eject` scripts | Audit | ✅ |
| P1 | Skipped cleaning the v1 UI in place | Single merge at the end means v1 cleanup would never ship | ✅ decided |
| P2 | All copy in `src/content.js`; v1 `data/` files and in-component copy removed | PRD §8 | ✅ |
| P3 | Replaced v1 UI (`Website/*`, `Components/*`, `context/`) with `pages/` + `components/` | Clean-slate redesign (PRD §7) | ✅ first pass |
| P3 | EmailJS moved to `services/contact.js` with env vars | Credentials were hard-coded in a UI component | ✅ |
| P3 | Fonts loaded via `<link>` + preconnect instead of CSS `@import` | Render-blocking | ✅ |
| P4 | `GENERATE_SOURCEMAP=false` for production (Vercel env var) | 13 MB public source map | planned |

---

## 7. Decision log

| Date | Decision | Reason | Who |
|---|---|---|---|
| 2026-12-07 | PRD merged to `main` (PR #5) before work started | PRD had only lived on `imperfect/perfect-website` | Santi |
| 2026-12-07 | Keep CRA + Tailwind + React Router | PRD §8 "keep the existing stack" | PRD |
| 2026-12-08 | All v2 work on one branch, `v2-redesign`, merged to `main` once at the end | Avoid a half-redesigned live site | Santi |
| 2026-12-08 | Follow Claude's Stage 2 recommendations (single P3 merge, hide Book a Call until there's a link, cut marquee, remove listed deps) | — | Santi |
| 2026-12-08 | Go straight to the new build for a first visual; P1–P3 first pass in one round | Santi wants a visual to iterate on | Santi |
| 2026-12-08 | Provisional design: light-first, Fraunces + Inter, ink-blue accent, warm off-white | Placeholder until direction/palette/fonts are decided | Claude (provisional) |
| 2026-12-08 | Hamburger top-left on all sizes, full-screen overlay; name top-right | PRD §7.1 default | Claude (provisional) |
| 2026-12-08 | No theme toggle for now; contact form kept | Simplest first pass; both are open questions | Claude (provisional) |
| 2026-12-08 | Native `<dialog>` for the menu | Built-in `Esc`, inert background, focus return; no library | Claude |
| 2026-12-08 | `usePageMeta` hook instead of React 19 `<title>` hoisting | Hoisting would add a second `<title>` next to the static one in `index.html` | Claude |
| 2026-12-08 | Reused v1 copy where the PRD keeps the section but final text is TBD (Pausa actions/outcome, Synthesis problem, Beyond tiles, location line) | Real content beats placeholders for a first visual; all flagged for review | Claude (review) |

---

## 8. Open items

| Item | Blocks |
|---|---|
| Design direction, references, palette, light/dark-first, fonts (PRD §7) | final P3 look |
| Menu: hamburger on desktop or inline links; overlay or drawer; name position (§7.1) | Layout |
| Theme toggle keep? (§6.1) | Layout |
| Primary CTA label + Book a Call link (§6.1, §6.2, §10 Q5) | Home, Contact |
| Route labels/paths confirmation (§7.1) | all |
| Hero: headline, operator value, ambition, proof strip, visual; confirm one-liner draft (§6.2) | Home |
| About ¶1–3, word limit, photo (§6.3) | About |
| ARQ dates, 5 impact lines, intern merges, GPAs (§6.4) | Experience |
| Work: Pausa problem + which systems, PO case (NDA?), Synthesis status + outcome, media, tags (§6.5) | Work |
| Beyond: final tile picks and lines (§6.6) | Beyond |
| Contact: form keep?, location wording, last page "Next →" (§6.7) | Contact |
| Footer content (§6.8) | Layout |
| Meta descriptions per route (6), OG image, static meta in `index.html` (§8) | P4 |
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
| P3 — New design | 🔄 first full pass, awaiting review |
| P4 — Polish | ⏳ |
| P5 / Stage 4 — Release | ⏳ |
