# Orchestrator PR Review Checklist

Complete before marking any agent Pull Request ready for founder review.

## 1. Brand, Copy & Honesty (`AGENTS.md` §§1–3)
- [ ] Protected verbatim copy untouched (ownership line, footer copyright, `Boston area, Massachusetts`, development preview line, Kevin Mitchell bio, CCA curriculum line `14 courses across 5 tracks, 70 lessons and 84 assignments`, CCA Pilot section, `cca-pilot` newsletter option).
- [ ] Entity named **College Company**; four doors named **Learn / Compete / Earn / Trust**; CEX badge is `CEX` (never `CEE`).
- [ ] Every program labeled honestly (`Live` / `In development` / `Concept` / `2027 Pilot`).
- [ ] Zero prohibited investor-deck jargon (*sovereign infrastructure, institutional clearance, fiduciary orchestrator, clearance tiers*, etc.).
- [ ] Every statistic, tax threshold, or legal rule cites a dated primary source. Zero invented partners, schools, testimonials, or numbers.
- [ ] Educational disclaimer included wherever tax, legal, contract, FAFSA, visa, or FAA rules are discussed.
- [ ] Zero PII (names, emails, private inquiry text) committed anywhere in the diff.

## 2. Visual System & Accessibility (`AGENTS.md` §4)
- [ ] Uses only approved brand tokens (`ink`, `chalk`, `cobalt`, `tangerine` signal); neighboring sections alternate themes.
- [ ] Zero tangerine text on `chalk` or `cobalt` surfaces.
- [ ] `Inter` + italic `Tinos` fonts preserved; square images/inputs (`0px` radius); pill buttons/chips (`99px`).
- [ ] No skipped heading levels (`h1 → h2 → h3`); no horizontal overflow or title/image overlap at `320px–1440px+`.
- [ ] Every `<img>` includes descriptive `alt`, `width`, `height`, `object-cover`, and `referrerPolicy="no-referrer"`.
- [ ] No pre-checked checkboxes on any form; no `window.alert` or `window.open`.

## 3. Technical & Feed Verification
- [ ] `npm run lint` (`tsc --noEmit`) passed with zero errors.
- [ ] `npm run build` (`vite build && node scripts/prerender-routes.mjs`) succeeded.
- [ ] If `src/rssData.ts` changed: `public/rss.xml` regenerated and matches item count & order 1:1.
- [ ] If `src/rssData.ts` changed: every new article has a unique image in `components/BlogEditorialSection.tsx`.
- [ ] All internal Markdown and JSX links resolve to valid paths in `src/routes.json`.
- [ ] No secrets or API keys added to tracked files.

---

**Orchestrator Verdict:** `APPROVE FOR FOUNDER REVIEW` | `CHANGES REQUESTED`
**Reviewer Notes:** <Concise summary of blockers or polish items>
