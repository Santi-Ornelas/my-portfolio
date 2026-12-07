# V2 Spec — Living Document

> The up-to-date description of what the finished v2 site will look like and how it is built.
> Updated at the end of every phase so it always matches the code. Product decisions live in `docs/PRD.md`; this file describes the build.
>
> **Status:** proposed target state (Stage 2, awaiting approval) · **Last updated:** 2026-12-07

---

## 1. Sitemap & routes

| Path | Page | Purpose | Next → |
|---|---|---|---|
| `/` | Home | 10-second positioning (PRD §6.2, §7.2) | `/about` |
| `/about` | About | Who / what / where in ≤ 3 paragraphs (§6.3) | `/experience` |
| `/experience` | Experience | Roles with one impact line each + compact education (§6.4) | `/work` |
| `/work` | Selected Work | ≤ 3 product case studies (§6.5) | `/beyond` |
| `/beyond` | Beyond Work | 3–4 one-line interest tiles (§6.6) | `/contact` |
| `/contact` | Contact | One obvious way to reach me (§6.7) | [[TBD: none / back to Home]] |
| `*` | Not Found | "Page not found" + link to `/` (§8) | — |

Labels and paths are [[TBD: confirm, PRD §7.1]]. Order above = menu order = "Next →" order.

Every route: unique `<title>` + meta description, scroll to top on entry, loads directly and on refresh (Vercel rewrite).

---

## 2. Page specs

All pages render inside `Layout` (menu button top-left, name/logo → `/`, footer) and use `Page`, which sets the title/meta, renders the `<h1>` and ends with `NextPageLink`. All copy comes from `src/content.js`.

### Home `/`
1. `h1` headline — [[TBD]]
2. One-liner — PRD §6.2 draft (marked draft until confirmed)
3. Operator value line — [[TBD]]
4. Ambition line — [[TBD]]
5. Proof strip (optional, ≤ 3 items) — [[TBD]]
6. CTAs (≤ 2, `Button`): primary [[TBD]] · secondary "Resume" → `/resume.pdf` ([[TBD: updated resume]])
7. Visual — [[TBD: photo / none / abstract]]

Acceptance: whole page fits in one viewport at 1280×800 and 390×844; no decorative code.

### About `/about`
1. `h1`
2. ¶1 Who I am · ¶2 What I've done · ¶3 Where I'm heading — all [[TBD]], ≤ [[TBD: 180]] words total
3. Photo — [[TBD: keep `/profile.webp` / new]]
4. `NextPageLink` → Experience

### Experience `/experience`
1. `h1`
2. List of `TimelineItem` (newest first): title · company · dates · impact line (≤ 20 words). Entries per PRD §6.4; ARQ entry and impact lines [[TBD]]; intern-role merges [[TBD]]
3. Education (compact `TimelineItem`s, no impact line): B.Sc. Finance (Tec de Monterrey), UC Berkeley IEP, CFA Level I — GPAs [[TBD]]
4. `NextPageLink` → Work

Acceptance: roughly one desktop screen, no paragraphs.

### Selected Work `/work`
1. `h1`
2. ≤ 3 `CaseStudy`: title · role · problem · ≤ 3 "what I did" bullets · outcome · optional media · optional tags (≤ 4). Cases [[TBD]] (PRD §6.5)
3. `NextPageLink` → Beyond

Acceptance: no "coming soon", no placeholder media; each case has an outcome or a clear status.

### Beyond Work `/beyond`
1. `h1`
2. 3–4 `InterestTile`s, one sentence each — picks [[TBD]]
3. `NextPageLink` → Contact

### Contact `/contact`
1. `h1`
2. `ContactLink` list: Email · LinkedIn · Book a Call ([[TBD: link]]). No GitHub.
3. Location / time-zone line — [[TBD: confirm wording]]
4. `ContactForm` — [[TBD: keep / remove]]

Acceptance: one primary action is obvious; every link works.

### Not Found `*`
`h1` "Page not found" + `Button` → `/`.

### Footer (all pages)
[[TBD: name · year · LinkedIn · email]]

---

## 3. Design system (tokens)

Defined once: CSS variables in `src/styles/index.css`, exposed to Tailwind via `tailwind.config.js` (`bg-surface`, `text-muted`, …). Components never use raw hex values or arbitrary colours.

> Values are [[TBD]] until the design direction is decided (PRD §7: direction, references, palette, fonts).

| Group | Tokens | Value |
|---|---|---|
| Color | `bg`, `surface`, `text`, `text-muted`, `accent`, `accent-contrast`, `border`, `focus` | [[TBD]] — every text/bg pair must pass WCAG AA |
| Theme | light-first or dark-first; second theme only if the toggle is kept | [[TBD]] |
| Type | families: `font-display`, `font-body` | [[TBD: pairing]] |
| Type scale | `text-xs` … `text-4xl`, fluid `clamp()` for display sizes | set with fonts |
| Spacing | Tailwind default 4 px scale; page gutters `px-6 md:px-10` | proposed |
| Layout | content max width `max-w-3xl` (reading), `max-w-5xl` (Work) | proposed |
| Breakpoints | Tailwind defaults (`md` 768, `lg` 1024, `xl` 1280); tested at 390 / 768 / 1280 | proposed |
| Motion | fade/translate ≤ 8 px, 150 ms (UI) / 300 ms (page), `ease-out`; **none** under `prefers-reduced-motion` | proposed |
| Focus | 2 px `focus` ring with offset on every interactive element (`focus-visible`) | proposed |

---

## 4. Component inventory

| Component | Props | Job | Used in |
|---|---|---|---|
| `Layout` | `children` | Skip link, header (MenuButton + name link), `<main>`, Footer; scroll to top on route change | `App` (wraps all routes) |
| `MenuButton` | `open`, `onClick` | Hamburger ↔ X, `aria-expanded`, `aria-label` Open/Close menu | `Layout` |
| `MenuOverlay` | `open`, `onClose`, `pages`, `currentPath` | Native `<dialog>` menu; closes on link, `Esc`, outside click; highlights current page | `Layout` |
| `Footer` | `footer` (content) | Footer line + links | `Layout` |
| `Page` | `meta` ({title, description}), `heading`, `next`, `children` | Sets `<title>`/`<meta>`, renders `h1` + content + `NextPageLink` | every page |
| `NextPageLink` | `to`, `label` | "Next → {label}" | `Page` |
| `Button` | `to` \| `href`, `variant` (`primary`\|`secondary`), `download?`, `children` | The only button/CTA style | Home, NotFound, Contact |
| `TimelineItem` | `title`, `org`, `dates`, `impact?` | One role or education entry | Experience |
| `CaseStudy` | `title`, `role`, `problem`, `actions[]`, `outcome`, `media?`, `tags?` | One case study | Work |
| `InterestTile` | `title`, `line` | One interest | Beyond |
| `ContactLink` | `label`, `value`, `href` | One contact channel | Contact |
| `ContactForm` | — | Form UI + inline status (`aria-live`); calls `services/contact` | Contact (if kept) |
| `ThemeToggle` | — | Only if the toggle is kept [[TBD]] | `Layout` |

---

## 5. Architecture

### Folder structure
```
docs/                PRD, this spec
public/              static files served as-is: resume.pdf, profile.webp, og-image, icons
src/
  index.js           mounts <App/>
  App.jsx            router: lazy-loaded routes inside <Layout/>
  content.js         ALL copy, links and page metadata (single source of content)
  pages/             one component per route; composes components, no styling logic
  components/        reusable UI pieces (table above); no hard-coded copy
  services/          external integrations, one module each (contact.js)
  hooks/             small shared hooks (e.g. useScrollToTop)
  styles/index.css   Tailwind layers + design-token CSS variables
tailwind.config.js   maps tokens to Tailwind names
vercel.json          SPA rewrite so deep links work
```

### Routing
- `react-router-dom` (already installed): `BrowserRouter` → `Routes` inside `Layout`; each page imported with `React.lazy` + one `Suspense`, so every route is its own small JS chunk.
- Route list is generated from `content.pages` (path, label, meta), so the menu, "Next →" order and routes cannot drift apart.
- `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`. Vercel serves real files (`/resume.pdf`, JS, images) first and only rewrites unknown paths, so the router can show the 404 page.
- Per-route `<title>`/`<meta name="description">`: rendered inside `Page`. React 19 hoists these tags into `<head>` natively, so no helmet library is needed.

### Content layer
`src/content.js` exports one object: `site` (name, links, resume path), `pages` (path, label, meta), and one key per page (`home`, `about`, `experience`, `work`, `beyond`, `contact`, `footer`, `notFound`). Unfilled values are literal `"[[TBD: …]]"` strings so they stay visible and can be found with `grep "\[\[TBD"`.

### Services
`src/services/contact.js` → `sendContactMessage({ name, email, subject, message })`: returns on success, throws a readable `Error` on failure. Uses EmailJS (already a dependency) with:

| Env var (set in Vercel: Preview + Production) | Value |
|---|---|
| `REACT_APP_EMAILJS_SERVICE_ID` | current `service_…` id |
| `REACT_APP_EMAILJS_TEMPLATE_ID` | current `template_…` id |
| `REACT_APP_EMAILJS_PUBLIC_KEY` | current public key |

Note: CRA inlines `REACT_APP_*` values into the bundle at build time, so they are configuration, not secrets. The real protection is restricting allowed origins to the site's domains in the EmailJS dashboard.

### Dependencies (target)
Keep: `react`, `react-dom`, `react-router-dom`, `react-scripts`, `@emailjs/browser` (if form kept), `react-icons`, `tailwindcss`, `postcss`, `autoprefixer`, `source-map-explorer`.
Remove: `next`, `axios`, `framer-motion`, `lottie-react`, `@tailwindcss/typography`, `web-vitals`, `@testing-library/*`, `webpack-bundle-analyzer`, `aos`, `react-fast-marquee`, `react-toastify`.
New: none planned.

---

## 6. Refactor log

| Phase | Change | Why | Status |
|---|---|---|---|
| P1 | Delete unused deps (`next`, `axios`, `framer-motion`, `lottie-react`, `@tailwindcss/typography`, `web-vitals`, testing libs, `webpack-bundle-analyzer`) | Unused; `next` triggers CVE alerts/bot PRs | planned |
| P1 | Delete dead files: `GlowCard`, `App.css`, `logo.svg`, `App.test.js`, `setupTests.js`, `reportWebVitals.js`, `blockfin-*.webp`, `hero.svg`, `section.svg`, `blur-23.svg`; unused CSS classes/tokens | Dead code | planned |
| P1 | Cut from v1 UI: `coder.js` block, availability badge, stats, GitHub links, SummaryCards, marquee, "Open to Opportunities", "Quick Response", System 4–6, "coming soon" labels; hide dead "Book a Call" | PRD §5, §6 | planned |
| P1 | Fix typos ("pivotted", "perfomer", "extremly") | PRD §2.3 | planned |
| P1 | Fix manifest name, add `lint` script | Audit | planned |
| P2 | Move all copy from 6 locations into `src/content.js` (v2 shape) | PRD §8, audit "mixed concerns" | planned |
| P3 | Replace v1 UI (`Website/*`, `Components/*`, `MainBrain`) with `pages/` + `components/`; remove `aos`, `react-fast-marquee`, `react-toastify` | Clean-slate redesign (PRD §7); CSS transitions + inline status are lighter | planned |
| P3 | Extract EmailJS into `services/contact.js` with env vars | Audit: credentials hard-coded, mixed concerns | planned |
| P3 | Theme applied before first paint (inline script in `index.html`) if toggle kept | Audit: theme flash | planned |
| P4 | Font loaded via `<link>` + preconnect (or self-hosted) instead of CSS `@import` | Render-blocking | planned |
| P4 | `GENERATE_SOURCEMAP=false` for production | 13 MB public source map | planned |

---

## 7. Decision log

| Date | Decision | Reason | Who |
|---|---|---|---|
| 2026-12-07 | PRD merged to `main` (PR #5) before work started | PRD had only lived on `imperfect/perfect-website` | Santi |
| 2026-12-07 | One branch per stage/phase, merged by Santi via PR | Matches PRD §0; overrides "single `v2-redesign` branch" in the kickoff | Santi |
| 2026-12-07 | Keep CRA + Tailwind + React Router; no framework migration | PRD §8 "keep the existing stack" | PRD |
| 2026-12-07 | Rebuild UI from scratch; keep only content, contact service, build setup | PRD §7 clean slate makes fixing v1 components wasted work | proposed |
| 2026-12-07 | Native `<dialog>` for the menu, no focus-trap library | Built-in `Esc`, inert background and focus return; zero bundle cost | proposed |
| 2026-12-07 | React 19 native `<title>`/`<meta>` per route, no helmet library | Zero dependency | proposed |

---

## 8. Open items

| `[[TBD]]` | Blocks |
|---|---|
| Design direction, references, palette, light/dark-first, font pairing (PRD §7) | P3 (all pages) |
| Menu: hamburger on desktop or inline links; overlay or drawer (§7.1) | P3 Layout |
| Theme toggle keep? (§6.1) | P3 Layout |
| Primary CTA + Book a Call tool/link (§6.1, §6.2, §10 Q5) | P3 Home, Contact |
| Route labels/paths confirmation (§7.1) | P3 foundation |
| Hero: headline, operator value, ambition, proof strip, visual (§6.2) | P2/P3 Home |
| About ¶1–3, word limit, photo (§6.3) | P2/P3 About |
| ARQ entry, impact lines, intern merges, GPAs (§6.4) | P2/P3 Experience |
| Case studies: Pausa systems, PO case (NDA?), Synthesis status, media, tags (§6.5) | P2/P3 Work |
| Beyond tiles (§6.6) | P2/P3 Beyond |
| Contact form keep?, location wording, Quick Response cut (§6.7) | P3 Contact |
| Footer content (§6.8) | P3 Layout |
| Tech marquee: cut or "Toolkit" line (§5) | P1 |
| Meta descriptions per route, OG image (§8) | P4 |
| Analytics: Vercel Analytics or none (§4) | P4 |
| Updated resume PDF (§6.2) | P3 Home / launch |
| Personality adjectives, target role, "risk-averse" (§3, §10) | copy in P2 |
| Last page "Next →": none or back to Home | P3 Contact |

---

## 9. Phase status

| Stage / Phase | Status |
|---|---|
| Stage 0 — Preflight | ✅ |
| Stage 1 — Audit | ✅ |
| Stage 2 / P0 — Plan, spec, `CLAUDE.md` | 🔄 awaiting approval |
| P1 — Cleanup | ⏳ |
| P2 — Content layer | ⏳ |
| P3 — New design | ⏳ |
| P4 — Polish | ⏳ |
| P5 / Stage 4 — Release | ⏳ |
