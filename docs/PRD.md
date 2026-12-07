# PRD — Personal Website v2 (santiornelas-dev.io)

> **Owner:** Santiago Ornelas · **Status:** Draft · **Last updated:** [[TBD: date]]
> **Repo:** `~/Desktop/my-portfolio` · **Live:** https://www.santiornelas-dev.io · **Hosting:** Vercel (auto-deploys from `main`)

---

## 0. Instructions for Claude Code (read first)

- This PRD is the source of truth. If the code and the PRD disagree, follow the PRD. If the PRD is unclear, ask before you build.
- **Never invent content.** Anything marked `[[TBD: ...]]` has not been provided yet. Do not fill it with made-up copy, numbers, dates or claims. In the UI, leave a clearly visible placeholder (`[[TBD]]`) or skip the element, and list it in your summary.
- Work in the phases in §9. Use plan mode first, wait for approval, then implement one phase per git branch.
- Do not change what the PRD doesn't mention (build config, deploy settings, domain).
- When a phase is finished, report what changed, which `[[TBD]]` items are still open, and how to preview it locally.

---

## 1. Context

- I built v1 about 10 months ago, while job hunting, as a digital introduction to who I am and where I come from.
- Since then I took a role and left it: [ARQ, Product Owner, dates — e.g. ARQ, Product Owner, MMM YYYY–MMM YYYY]]. v1 doesn't mention it.
- I'm now looking for my next role: [[TBD: target role(s), e.g. Product Owner / Product Manager]] at [[TBD: company type/stage, e.g. consumer-tech startups, global scale-ups]], [[TBD: location / remote preference]].
- v2 updates the content, the positioning and the UI/UX together.

---

## 2. Problem

### 2.1 Problem statement
A recruiter or hiring manager who opens my site has about 10 seconds to decide whether I'm worth a conversation. **Today the site tells them the wrong story.** It presents me as a junior developer listing skills, when I'm a product person who combines strategy, technical execution and ownership. It also undermines its own credibility with clichés and unfinished content.

### 2.2 Who has the problem
| Audience | What they need in < 10 s | What they need in < 2 min |
|---|---|---|
| Primary: recruiters / hiring managers for [[TBD: target role]] | Who is this, what level, what role, how to contact him | Proof: what he has shipped, the outcomes, how he thinks |
| Secondary: founders / peers / network | What he's working on and what makes him interesting | A way to start a conversation |

### 2.3 Root causes (from the v1 audit)
1. **Positioning doesn't match.** The hero says *"Founder with background in Strategy Consulting + SWE"*, About says I'm looking for *"Product, Ops. or GTM"*, and my most recent role (PO) is missing. A reader can't tell what I want.
2. **The tone feels inauthentic.** The `coder.js` block (`hardWorker: true`, `hireable()`), the "👋 Available for opportunities" badge, the generic "Open to Opportunities → Collaboration / Mentorship" cards, and the thin stats ("2+ Years Exp", "2 Companies") read as template filler, not as me.
3. **The narrative is too long.** About Me is 5 paragraphs. It never answers the three questions that matter in 2–3 short paragraphs: **who I am, what I've done, where I'm heading.**
4. **Unfinished content shows.** "System 4/5/6 — PLACEHOLDER" is live, there are 6× "Demo video coming soon" and 2× "Website coming soon", and there are typos ("pivotted", "perfomer", "extremly").
5. **The signals point to the wrong role.** A large tech-logo marquee (which appears twice) and the GitHub links frame me as an engineer first. GitHub is out of scope for this version.

### 2.4 What it costs
Qualified readers leave, or file me under the wrong role, before they reach the parts that differentiate me: the Pausa outcomes, my consulting background, my range.

---

## 3. Goals & Non-goals

### Goals
- **G1 — Clear positioning in 10 s:** a first-time visitor can tell from the hero alone (1) where I come from and how fast I've moved, (2) the value I bring as an operator, and (3) where I'm heading. Max 2 sentences + 1 line of ambition.
- **G2 — Credible, authentic tone:** every element on the page is true, specific and finished. No gimmicks.
- **G3 — Concise story:** About = 2–3 paragraphs (who / what / where), with a touch of aspiration.
- **G4 — Proof over claims:** show work as product case studies (problem → my role → outcome), not as feature lists.
- **G5 — Low-friction contact:** one primary CTA, reachable from every section.

### Non-goals (this iteration)
- GitHub links or repo showcases.
- A blog, CMS or multi-page site. [[TBD: confirm single-page]]
- New backend features (beyond keeping the contact form working, if kept).
- Changes to the domain or hosting.

### Personality the site must convey
[[TBD: 3–5 adjectives, final]] — draft from my notes: *smart, curious, talented, driven to make high impact by building new solutions for consumers across the globe*, and [[TBD: replace "risk-averse"? see §10 Q1]].

---

## 4. Success Metrics

| Metric | Target | How to measure |
|---|---|---|
| 5-second test: a reader can state my role + 1 achievement | [[TBD: e.g. 4 of 5 testers]] | Show the hero to 5 people outside the project for 5 s, then ask |
| About read time | ≤ 60 s | Word count ≤ [[TBD: e.g. 180]] |
| Unfinished/placeholder items live in production | 0 | Pre-launch checklist §8 |
| Lighthouse (mobile): Performance / Accessibility / SEO | ≥ 90 each | Lighthouse in Chrome DevTools |
| Conversion events tracked | Resume download, contact click, [[TBD: Book a Call]] | [[TBD: Vercel Analytics / none]] |

---

## 5. Solution — Information Architecture

> Status per section: **Keep** = stays mostly as is · **Rework** = same purpose, new content/design · **Cut** = removed · **New**

| # | Page (v2) | v1 equivalent | Status | Job it does |
|---|---|---|---|---|
| 1 | Nav | Nav | Rework | Orientation + primary CTA |
| 2 | Hero | Hero + section-preview cards | Rework | 10-second positioning |
| 3 | About | About Me | Rework | Who / what / where, in 2–3 paragraphs |
| 4 | Experience | Professional Journey | Rework | Timeline with one impact line per role |
| 5 | Selected Work | Projects + "6 Systems" | Rework | 2–3 product case studies |
| 6 | Beyond Work | Life & Interests | Rework | Humanity, in short form |
| 7 | Contact | Let's Connect | Rework | One clear way to reach me |
| — | Tech-logo marquee | Technologies & Tools | [[TBD: Cut / replace with a short "Toolkit" line]] | — |
| — | "Open to Opportunities" cards | Contact sub-block | Cut | — |
| — | Section-preview cards under hero | Hero | Cut (duplicates the nav) | — |

[[TBD: any section to add, e.g. "How I work" / product principles, testimonials]]

---

## 6. Solution — Section Specs

### 6.1 Nav
- Items: [[TBD: final labels, e.g. About · Experience · Work · Contact]]
- Right side: theme toggle ([[TBD: keep?]]) + primary CTA: [[TBD: "Book a Call" → URL? or "Contact" → #contact]]
- **Acceptance:** See §7.1. Menu is the only navigation; every item routes to its own page.

### 6.2 Hero
- **Remove:** `coder.js` code block · "Available for opportunities" badge · GitHub icon · "2+ Years / 2 Companies" stats ([[TBD: replace with stronger proof points or remove]]).
- **Headline:** [[TBD]] (e.g. name + role)
- **One-liner (draft):** Left management consulting as a top performer to build in tech. In ~18 months, went from backend intern at a health-tech startup to launching crypto products at ARQ (backed by YC, Sequoia and Founders Fund).
- **Operator value (1 line):** [[TBD: e.g. "I turn ambiguous problems into shipped products, from strategy to code."]]
- **Ambition (1 line):** [[TBD: e.g. "Building toward becoming one of Latin America's leading product innovators."]]
- **Proof strip (optional, max 3 items):** [[TBD: e.g. "+300% app growth at Pausa" · "Ex-Oliver Wyman" · "CFA L1 top 10%"]]
- **CTAs:** primary [[TBD]] · secondary "Resume" → `/resume.pdf` ([[TBD: upload updated resume]])
- **Visual:** [[TBD: photo / no photo / abstract element]] — replaces the code block.
- **Acceptance:** everything above the fold on a 1280×800 and a 390×844 screen; no decorative code; at most 2 buttons.

### 6.3 About
- **Structure (fixed):**
  - ¶1 **Who I am:** [[TBD]]
  - ¶2 **What I've done:** [[TBD]]
  - ¶3 **Where I'm heading:** [[TBD]] (aspirational, specific)
- **Limit:** ≤ [[TBD: 180]] words in total. Photo: [[TBD: keep current / new]].
- **Acceptance:** 3 paragraphs at most; no lists of credentials (those belong in Experience).

### 6.4 Experience
- **Entries** (newest first), each with **title · company · dates · 1 impact line (≤ 20 words)**:
  - [[TBD: Product Owner · ARQ · dates · impact line]]
  - Founding Engineer · Pausa · Sept 2025 – Feb 2026 · [[TBD: impact line]]
  - Software Engineer Intern · Pausa · Jun – Aug 2025 · [[TBD: merge with the entry above?]]
  - Strategy Consultant · Oliver Wyman · Mar – Dec 2024 · [[TBD]]
  - Strategy Consultant Intern · Oliver Wyman · Aug 2022 – Jan 2023 · [[TBD: merge?]]
- **Education** (compact): B.Sc. Finance, Tec de Monterrey (2018–2022) · International Excellence Program, UC Berkeley (2021) · CFA Level I, top 10% (2023). [[TBD: keep GPAs?]]
- **Acceptance:** fits roughly one screen on desktop; there's no paragraph-length text.

### 6.5 Selected Work (case studies)
- **Format per case:** Title · My role · **Problem** (1–2 sentences) · **What I did** (≤ 3 bullets) · **Outcome** (metric) · [[TBD: media: image/video/none]]
- **Cases:**
  1. Pausa — [[TBD: which 1–2 of the systems to highlight, e.g. AI Mood Tracker]]
  2. [[TBD: a case from the PO role, if shareable]]
  3. Synthesis Intelligence — [[TBD: keep? current status?]]
- **Remove:** System 4–6 placeholders and every "coming soon" label. If an asset doesn't exist, leave it out.
- **Tech tags:** [[TBD: keep, at most 4 per case / remove]]
- **Acceptance:** at most 3 cases; each case has a measurable outcome or a clear status.

### 6.6 Beyond Work
- **Format:** [[TBD: 3–4 compact tiles, 1 line each]] picked from: training, reading, football, travel, biohacking.
- **Acceptance:** about one screen; one sentence per tile; every number in it is true.

### 6.7 Contact
- **Channels:** Email (santiago.ornsan@gmail.com) · LinkedIn (/in/santiago-ornelas) · [[TBD: Book a Call link]]. **No GitHub.**
- **Contact form:** [[TBD: keep (and verify it delivers) / remove]]
- **Keep:** location and time zone line ("Based in Mexico City, open to remote…") — [[TBD: confirm wording]].
- **Cut:** "Open to Opportunities / Collaboration / Mentorship" block; "Quick Response" card ([[TBD: confirm]]).
- **Acceptance:** one primary action is obvious; every link works.

### 6.8 Footer
- [[TBD: name · year · LinkedIn · email]]

---

## 7. Design Principles (UI/UX)

- **Clean slate:** v2 is a **full redesign, not a reskin**. Do not reuse v1's layout, components, gradients, cards or visual patterns. Only the content carries over (where §6 says so). Away from v1's "dev terminal + gradient" look.
- **Direction:** [[TBD: 2–3 words, e.g. calm, editorial, confident]]
- **References:** [[TBD: 2–3 sites I like and why]]
- **Color:** [[TBD: palette / light-first or dark-first]] · **Type:** [[TBD: font pairing]]

### 7.1 Navigation model: multi-page, not scroll
- Every section in the nav is its **own route**. One section per page; no long scroll across sections.
- **Routes** [[TBD: confirm labels/paths]]:
  | Path | Page |
  |---|---|
  | `/` | Home (Hero) |
  | `/about` | About |
  | `/experience` | Experience |
  | `/work` | Selected Work |
  | `/beyond` | Beyond Work |
  | `/contact` | Contact |
- **Menu:** hamburger icon (3 lines) fixed in the **top-left corner**, on all screen sizes [[TBD: or inline links on desktop?]].
  - Click → menu opens ([[TBD: full-screen overlay / side drawer]]); the icon turns into an **X** to close.
  - It also closes on: selecting a link, pressing `Esc`, clicking outside the menu.
  - The current page is highlighted in the menu.
  - Accessible: `aria-expanded`, `aria-label="Open menu"/"Close menu"`, focus is kept inside the menu while it's open, focus returns to the icon when it closes.
- Name/logo [[TBD: position]] links back to `/`.
- **Flow between pages:** each page ends with a "Next →" link to the next page in nav order, so readers keep moving without opening the menu.
- On every route change: scroll to top, update the page `<title>`.

### 7.2 Home / Hero is the most important screen
- It's the first impression and its only job is to make people want to keep browsing. Short, high-impact, nothing extra.
- Content per §6.2 only: one-liner + operator value + ambition + max 2 CTAs (e.g. "About me →", "Resume").
- Fits entirely in one viewport on desktop (1280×800) and mobile (390×844), with no scrolling.

### 7.3 General rules
- **Motion:** subtle only (page transitions, fade-ins); respect `prefers-reduced-motion`.
- **Copy rules:** specific > generic; numbers only if true; no emojis as section icons [[TBD: confirm]]; no buzzwords ("passionate", "rockstar", "relentless").
- **Responsive:** mobile-first; test at 390px, 768px and 1280px.
- **Accessibility:** WCAG AA contrast, alt text on every image, keyboard-navigable.

---

## 8. Technical Requirements & Launch Checklist

- **Stack:** keep the existing stack (it appears to be React + Tailwind, client-rendered). Claude Code: confirm from `package.json` before planning.
- **Routing:** add client-side routing (e.g. React Router if not already present). Each page is its own component.
- **Vercel rewrites:** add a `vercel.json` rewrite that sends every path to `index.html`, so opening or refreshing `/about` directly doesn't return a 404.
- **404 page:** an unknown path shows a simple "Page not found" page with a link back to `/`.
- **Content:** move all copy into one data file (e.g. `src/content.js`) so text changes don't touch components.
- **SEO/sharing:** a unique `<title>` and meta description **per route**; site-wide Open Graph image matching the new positioning: [[TBD: meta descriptions]].
- **Workflow:** one git branch per phase → Vercel preview URL → I review → merge to `main`.
- **Before merging to `main`:**
  - [ ] 0 `[[TBD]]` / "placeholder" / "coming soon" strings in the UI
  - [ ] Spell-check passed on all copy
  - [ ] All links and the resume download work
  - [ ] Every route loads directly and on refresh (no 404s), on the Vercel preview URL
  - [ ] Menu opens/closes by click, `Esc`, outside-click; works with keyboard only
  - [ ] Lighthouse mobile ≥ 90 (Performance, Accessibility, SEO)
  - [ ] Checked on a real phone

---

## 9. Build Plan (phases)

| Phase | Scope | Done when |
|---|---|---|
| P0 | Claude Code reads the repo, confirms the stack and writes `CLAUDE.md` | I approve the summary |
| P1 | Cleanup: remove the cut elements (§5), GitHub links and placeholders; fix typos | Preview has no slop |
| P2 | Content layer: extract copy to the content file; add new copy (once the `[[TBD]]`s are filled) | All copy lives in one file |
| P3 | New design: hero → about → experience → work → beyond → contact | Each section meets its acceptance criteria |
| P4 | Polish: responsive, motion, accessibility, SEO/OG, analytics | §8 checklist passes |
| P5 | Ship: merge to `main`, verify production | Live site matches the PRD |

---

## 10. Open Questions

1. **"Risk-averse"** — keep it, or use "risk-aware" or "calculated risk-taker"? For startups, risk-averse can read as hesitant.
2. Target role(s), seniority and geography: [[TBD]]
3. Is anything from the PO role shareable publicly (NDA)? [[TBD]]
4. Is Synthesis Intelligence still active, or is it archived? [[TBD]]
5. Book a Call: the tool and the link? [[TBD]]
6. Do I have a new photo or new visual assets? [[TBD]]
