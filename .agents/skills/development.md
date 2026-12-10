# Shared Skill: Development (Scoped Code & UI Execution)

Use this workflow when a vertical agent makes a scoped code, layout, route, or form improvement.

---

## Before Editing Code
1. Confirm you are working on a **dedicated branch or Git worktree** (never directly on `main`).
   - Branch naming: `agent/<vertical>-<short-task>` (e.g., `agent/learn-syllabus-a11y`).
2. Read only the files required by your vertical charter and task scope.
3. Verify the task does **not** touch another active agent's shared file (`src/rssData.ts`, `src/data/programs.ts`, `App.tsx`) simultaneously.

---

## Engineering & Design Rules
- **TypeScript + Tailwind CSS:** Strict types, top-level imports, semantic CSS theme variables (`--surface`, `--text`, `--accent`, `--dot`, `--rule`, `--line`) via `data-theme="ink" | "chalk" | "cobalt"`.
- **Zero visual regressions:** Do not invent new brand colors, rounded image corners (`border-radius: 0` on images and inputs), box shadows on flat surfaces, or tangerine text on `chalk`/`cobalt` backgrounds.
- **Mobile-first safety:** Design works cleanly at `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, and `1440px+` with zero horizontal overflow, zero overlapping text/images (use `min-w-0` + responsive `clamp()` on long unbroken titles), and `min-h-[44px]` touch targets.
- **Heading & image hygiene:** One `<h1>` per page, no skipped heading levels (`h1 → h2 → h3`), explicit `width`/`height`, meaningful `alt`, `object-cover`, and `referrerPolicy="no-referrer"` on every `<img>`.
- **Forms & security:** Server-side input validation in `server.ts`, zero pre-checked consent/topic checkboxes, clear inline error and success states, never use `window.alert`/`window.open`, never commit API keys or secrets.
- **Protected copy:** Never alter any line listed in `AGENTS.md` §3 unless explicitly instructed by the founder.

---

## Mandatory Verification Before Opening a Draft PR
1. Run type check / lint:
   ```bash
   npm run lint
   ```
2. Run full build + static route prerender:
   ```bash
   npm run build
   ```
3. Spot-check changed routes locally against `http://localhost:3000` (`npm run dev`).
4. Complete `.agents/briefs/_templates/pr-checklist.md` in the PR description and route to `.agents/orchestrator.md` for review.
