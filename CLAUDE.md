# CLAUDE.md

Personal website v2 (santiornelas-dev.io). Product source of truth: `docs/PRD.md`.
Build source of truth: `docs/V2_SPEC.md` — update it at the end of every phase.

## Stack
- React 19, Create React App (`react-scripts` 5), client-rendered
- Tailwind CSS 3 (tokens as CSS variables in `src/styles/index.css`, mapped in `tailwind.config.js`)
- One scrolling page with #anchor navigation (no router); any other path renders the 404. Vercel rewrite in `vercel.json`
- EmailJS for the contact form (via `src/services/contact.js`)

## Commands
- `npm start` — dev server on http://localhost:3000
- `npm run build` — production build (also runs ESLint; must pass with no new warnings)
- `npm run lint` — ESLint over `src/`, 0 warnings allowed
- Env vars: see `.env.example`; put local values in `.env.local` (gitignored)

## Folders
macOS is case-insensitive but Vercel is not: keep folder names lowercase and match import paths exactly.
- `src/content.js` — all copy, links and page metadata. Components never hard-code copy.
- `src/pages/` — `Home` (composes sections) and `NotFound`
- `src/sections/` — one component per page section (Hero, About, …); composes components
- `src/components/` — reusable UI; receives data via props
- `src/services/` — one module per external integration; one clear function, error handling, config from env vars
- `src/hooks/` — small shared hooks
- `public/` — static files served as-is (resume, images, icons)

## Coding standards
- One component = one job; short files; clear names (`CaseStudyCard`, not `Card2`).
- No dead code, commented-out blocks, unused imports or dependencies. Delete, don't hide.
- Markup or logic used twice → extract it. Styles come from tokens, never raw hex values.
- Size and compress images, lazy-load below-the-fold images; avoid needless state and effects.
- Accessible: semantic HTML, keyboard navigation, visible focus, WCAG AA contrast, `prefers-reduced-motion`.
- Animations only via `motion-safe:` utilities or the `.reveal` class, so reduced-motion users get none.
- No secrets in client code. `REACT_APP_*` vars are public at build time.
- Comments explain *why*, never *what*.

## Content rules
- Never invent copy, numbers, dates, claims or links. Only from the PRD or Santi.
- Unfilled content stays a visible `"[[TBD: …]]"` string in `content.js` and is listed in the spec's Open items.

## Git rules
- Never commit, merge or push to `main`. Santi merges via pull request.
- All v2 work happens on `v2-redesign`; it merges to `main` once, at the end.
- Small conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
- Each phase: build passes → commit → push → update `docs/V2_SPEC.md` → report → STOP for approval.

## Approvals needed
- Any new dependency (name it, say why, give the lighter alternative).
- Anything not in the PRD, or ambiguous in it.
- Never touch the domain, Vercel project settings or environment secrets; tell Santi what to change.
