# AGENTS.md — College Company Operating Constitution

Read this file before performing any research, writing, code edit, or growth task in this repository. All vertical agents and IDE assistants operating on **College.Company** (`www.college.company`) must follow these rules without exception.

---

## 1. Brand Identity & Core Thesis

- **Entity name:** **College Company** (never "College Company Holding Group Inc." or "Operating Holding Group" on public surfaces).
- **One-line thesis:** *College is more than a campus.* The mark is an open ring (the campus) with a gap; a tangerine dot (the student, and the dot in *College.Company*) slips through the gap.
- **Public positioning:** The alternative institution of learning, workforce development, and team building for the **general collegiate population** — every student, not only varsity athletes.
- **Core headline:** `Learn a skill. Join a team. Earn from both.`
- **Four public doors (fixed order & names):**
  1. **Learn** (`/learn`)
  2. **Compete** (`/compete`)
  3. **Earn** (`/earn`)
  4. **Trust** (`/trust`)
- **Primary audience priority:** (1) Students & parents/guardians, (2) Schools & institutions, (3) Brands & sponsors, (4) Investors & partners (secondary path at `/institutions/investors`, never gating public content).
- **Tone:** Launch-film confidence, editorial restraint, warm, plain English, scrupulously honest about stage.

---

## 2. Non-Negotiable Honesty & Claims Policy

1. **Never invent statistics, school partnerships, testimonials, revenue figures, logos, or team members.** Every external statistic or legal threshold must cite a dated primary source (e.g., IRS, FTC, FAA, College Sports Commission).
2. **Label stage honestly.** Never describe a program as operating, sanctioned, or partnered unless verified by founder Kevin Mitchell. Valid public statuses in `src/data/programs.ts`: `Live`, `In development`, `Concept`.
3. **Retire banned investor-deck jargon** from all public copy, articles, and briefs:
   - Never use: *"sovereign infrastructure"*, *"institutional clearance"*, *"fiduciary orchestrator"*, *"clearance tiers"* (as a public concept), *"400+ campuses"*, *"43 owned brands"* (as operating companies), *"14,000+ varsity athletes"*, *"zero campus capex"*, *"100% pre-funded escrow"*, *"$41M college media rights"*, *"$6.8B media rights"*.
   - Where describing domain holdings, state accurately: *"a portfolio of college-focused properties and domains in development."*
4. **Educational disclaimers required.** Any tax, contract, NIL, financial aid, visa (F-1), or aviation (FAA) guidance must state clearly that it is general educational information — not individualized tax, legal, immigration, financial aid, or aviation counsel.
5. **No pre-checked checkboxes** on any form (newsletter topics, consent, or investor inquiry acknowledgments).
6. **No public login gates or CMS edit/delete controls.** All public pages and guides remain readable without an account.

---

## 3. Protected Verbatim Copy (Do Not Alter Without Explicit Founder Approval)

- **Ownership line (About page & Footer):**
  `College Company is a brand of College Esports Brands, a Massachusetts business founded by Kevin Mitchell.`
- **Footer copyright:**
  `© 2026 College Esports Brands. College Company is a brand of College Esports Brands.`
- **Footer location:**
  `Boston area, Massachusetts`
- **Development preview line (Footer & Terms):**
  `Development preview — programs, data, and commercial terms are illustrative and subject to verification.`
- **About page founder bio:**
  `Kevin Mitchell is a media and entertainment executive and educator specializing in immersive experiences, based in the Boston area, Massachusetts.`
- **College Creator Academy curriculum line (`/learn/college-creator-academy`):**
  `The Academy curriculum is built: 14 courses across 5 tracks, 70 lessons and 84 assignments, ready for pilot delivery.`
- **College Creator Academy Pilot section:** Preserve the exact heading `The College Creator Academy Pilot` and its 2027 pilot cohort paragraph.
- **Newsletter topic option (`components/NewsletterSignup.tsx`):** Preserve `{ id: 'cca-pilot', label: 'College Creator Academy Pilot' }` unchecked by default.
- **Student-First Charter:** Brands pay a clearly disclosed service fee; students and learners pay **zero commission (0%)**.

---

## 4. Visual System Guardrails (Summary)

- **Fonts:** `Inter` (`400–800`, display `800` with tight negative tracking) + `Tinos` italic (`400`, voice/taglines/pull quotes only — never full paragraphs).
- **Fixed palette:** Ink `#090A0C`, Raised Ink `#14161B`, Chalk `#F3EFE6`, Raised Chalk `#E6E0D3`, Cobalt `#2B3BFF`, Deep Cobalt `#1E2BD6`, Tangerine `#FF5A2C` (signal only; text on tangerine is always `#090A0C`).
- **Themes (`data-theme`):** `ink`, `chalk`, `cobalt`. Alternate neighboring sections so no two adjacent sections share the same ground.
- **Never use tangerine for text on chalk or cobalt** (fails WCAG contrast).
- **Geometry:** Square images and form inputs (`border-radius: 0`), pill buttons/chips/tags (`99px`), floating modals/popovers (`14px` `.cc-popover`).
- **Accessibility:** WCAG 2.1 AA floor, `min-h-[44px]` touch targets, no skipped heading levels (`h1 → h2 → h3`), meaningful `alt` text and `referrerPolicy="no-referrer"` on `<img>` tags, `window.alert`/`window.open` forbidden.

---

## 5. Multi-Agent Directory

| Role | Charter File | Primary Focus |
| :--- | :--- | :--- |
| **Editorial & Brand Orchestrator** | `.agents/orchestrator.md` | Routing, PR gatekeeping, brand/copy lock, citation check |
| **Learn Agent** | `.agents/verticals/learn.md` | CCA, NIL Money 101, For Parents, EsportsEducation.com, Creator Lab |
| **Compete Agent** | `.agents/verticals/compete.md` | CEX, CDRL, CRL, College GTA, AGONiQ |
| **Earn Agent** | `.agents/verticals/earn.md` | NIL Brand Match / Placement Desk, College NIL Hub |
| **Trust Agent** | `.agents/verticals/trust.md` | NIL Compliance Pro, PlayerNIL.org, IRS / FTC / NIL Go monitoring |
| **Institutions & Growth Agent** | `.agents/verticals/institutions-growth.md` | Campus Pilots, Investor Relations, Research Wire, Newsletter, SEO |

### Shared Functional Skills (`.agents/skills/`)
- `research.md` — Weekly sector scanning from `/api/rss/live` + primary regulatory sources
- `development.md` — Scoped UI/code changes in isolated Git worktrees
- `scaling.md` — Route, accessibility, responsive, RSS sync, and pilot-readiness audits
- `content.md` — Drafting Research Wire articles in `src/rssData.ts` + syncing `public/rss.xml`
- `engagement.md` — Topic-segmented newsletter drafts, parent checklists, inquiry reply templates
- `growth.md` — Inbound form trend reviews, campus outreach, pilot hypotheses

---

## 6. Key Commands & Technical Facts

- **Stack:** React 19 + Vite + TypeScript + Tailwind CSS + Express (`server.ts`, port `3000`) + Firebase Firestore.
- **Dev server:** `npm run dev` (`tsx server.ts`)
- **Production build & prerender:** `npm run build` (`vite build && node scripts/prerender-routes.mjs`)
- **Type check / lint:** `npm run lint` (`tsc --noEmit`)
- **Live RSS endpoint:** `GET /api/rss/live` (16 hardcoded HTTPS feeds across 6 sectors: `creator-economy`, `nil-sports`, `esports-gaming`, `drones-sim`, `immersive-tech`, `compliance-tax-ed`)
- **Syndicated XML feeds:** `/rss.xml`, `/feed.xml`, `/intelligence/rss.xml`, `/api/rss` (supports `?scope=editorial`, `?scope=live`, `?sector=<id>`). Whenever `src/rssData.ts` changes, regenerate `public/rss.xml` so the static fallback matches 1:1.
- **Public form endpoints:** `POST /api/newsletter`, `POST /api/contact`, `POST /api/brand-inquiry`, `POST /api/request-information`.
- **Publishing gate:** **Never push directly to `main` or auto-publish live.** Every agent output (brief, article draft, or code change) must land in a branch and open a **draft Pull Request** for founder review using `.agents/briefs/_templates/pr-checklist.md`.
