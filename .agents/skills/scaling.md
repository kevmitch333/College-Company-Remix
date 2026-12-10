# Shared Skill: Scaling (Site Health, RSS, A11y & Pilot Readiness)

Use this workflow for periodic infrastructure, performance, SEO, RSS, and operational-readiness audits before scaling traffic or launching new campus pilot cohorts.

---

## Audit Checklist

### 1. Routes & Prerendering
- Confirm every program in `src/data/programs.ts` has a 1:1 matching entry in `src/routes.json`.
- Confirm all routes return HTTP `200` on the running server (`npm run dev`).
- Verify `scripts/prerender-routes.mjs` succeeds during `npm run build` with no missing metadata (`title`, `description`, `canonical`).

### 2. RSS Feed Health & Sync
- Verify item count and order in `src/rssData.ts` match `public/rss.xml` (and `dist/rss.xml` after build) **1:1**.
- Query `GET http://localhost:3000/api/rss/live` and inspect all 16 upstream feed statuses (`active: true` vs. errors/timeouts).
- Flag any upstream feed that has returned `0` items or errors across two consecutive audits for replacement review in `src/server/rssAggregator.ts`.
- Verify `/rss.xml`, `/feed.xml`, `/intelligence/rss.xml`, and `/api/rss` all return HTTP `200` with `application/rss+xml` and balanced `<item>...</item>` XML.

### 3. Links, Images & Assets
- Verify all `/assets/aistudio/*` files referenced in code exist under `public/assets/aistudio/` and return HTTP `200`.
- Check every `<img>` tag across active components for `alt`, `width`, `height`, `object-cover`, `loading="lazy"` (below the fold), and `referrerPolicy="no-referrer"`.
- Check all internal Markdown links inside `src/rssData.ts` resolve to valid routes and article hashes.
- Spot-check external primary source URLs (note: `ftc.gov` may return Akamai WAF `404` to headless clients; flag for manual browser spot-check rather than deleting valid links).

### 4. Forms & Security
- Verify `POST /api/newsletter`, `/api/contact`, `/api/brand-inquiry`, and `/api/request-information` reject empty/invalid payloads with HTTP `400` JSON (never `404`/`500`).
- Confirm zero secrets are committed in `.env.example`, client code, or `.agents/`.
- Confirm `firestore.rules` remains strict if any database collections change.

### 5. Layout, Typography & Copy Integrity
- Confirm zero narrow `cc-container max-w-*` left-rail misalignments, proper `scroll-margin-top` for sticky headers, and no skipped heading levels (`h1 → h3`).
- Verify all protected verbatim copy lines in `AGENTS.md` §3 remain intact.

---

## Output
Save an audit report to `.agents/briefs/YYYY-MM-DD-scaling-audit.md` categorizing findings into:
- **Passed** (verified green)
- **Fixed** (small safe fixes in this PR)
- **Needs Founder Decision** (copy, external policy, or architecture trade-offs)
