# Shared Skill: Content (Research Wire & Market Wire Publishing)

Use this workflow to turn an approved research brief or vertical topic into a publish-ready **Research Wire article** (`kind: 'article'`) or **pinned Market Wire reference brief** (`kind: 'wire'`).

---

## Editorial Voice & Standards
- Plain, warm, confident, jargon-free English — readable by a first-year college student *and* reassuring to a parent at the kitchen table.
- Target **600–900 words** (4–6 min read) for articles; **50–90 words** (2–3 min read) for pinned Market Wire reference briefs.
- Ground every claim in verifiable facts or clearly linked primary sources. **Zero invented stats, schools, logos, or testimonials.**
- Include an italic educational disclaimer at the bottom of any article touching taxes, contracts, NIL clearinghouse rules, financial aid, visas (F-1), or FAA drone regulations.
- Author attribution for founder essays: `author: 'Kevin Mitchell'`, `authorRole: 'Founder, College Company'`.

---

## Supported Markdown (`src/utils/markdown.tsx`)
Use **only** supported syntax so zero raw symbols ever leak on screen:
- `### Subheading` (preferred section heading inside articles; renders under the article `<h2>` title)
- `> Pull quote text` (renders in italic `Tinos` with `.cc-pull-quote` left rule — use 1–2 per article max)
- `- Bullet item` and `1. Numbered item`
- `**bold**`, `*italic*`, `[Link Label](/internal-route)` or `[Source](https://...)` (nested links inside bold/italic are supported)
- **Avoid unescaped backticks** inside TypeScript template literals in `src/rssData.ts` (use `**#ad**` instead of raw backticks).
- **Avoid Markdown tables** (not parsed by `markdown.tsx`; use crisp bulleted lists instead).

---

## Two-Step Publishing Flow

### Stage A — Draft Only (Safe for Parallel Agents)
Save a standalone draft to `.agents/briefs/YYYY-MM-DD-<vertical>-article-<slug>.md` using `.agents/briefs/_templates/article-draft.md`.

### Stage B — Integrating Into the Site (Single Branch Only)
1. Add the new `ResearchDispatchItem` at the **top** of `RESEARCH_WIRE_ITEMS` (or top of the `wire` group) in `src/rssData.ts`, keeping newest-first chronological order.
   - ID convention: `art-XX-short-slug` or `wire-XX-short-slug` (never rename existing IDs so shared `#hash` URLs never break).
   - Valid RFC-2822 `pubDate` (e.g., `Tue, 08 Dec 2026 09:00:00 GMT`).
   - Category pills: stick to existing clean labels (`Vision`, `Learn`, `Compete`, `Earn`, `Trust & Taxes`, `Trust & Compliance`, `Institutions`).
2. Add a **unique landscape image** mapping for every new article in `ARTICLE_IMAGES` inside `components/BlogEditorialSection.tsx` (reuse approved high-res photos under `/public/assets/aistudio/` or `src/assets/images/` — avoid duplicating another visible card's thumbnail).
3. Check grid symmetry on `/intelligence`: the unfiltered view displays **1 featured banner + a 2-column lower grid**. Odd total article counts (`7`, `9`, `11`, `13`) produce perfectly even rows with zero orphan card.
4. **Regenerate `public/rss.xml`** so the static fallback matches `src/rssData.ts` 1:1:
   ```bash
   npx tsx -e 'import fs from "fs"; import { generateRssXml } from "./src/rssData.ts"; fs.writeFileSync("public/rss.xml", generateRssXml() + "\n", "utf8");'
   ```
5. Run `npm run lint` and `npm run build`, verify every internal `/...` link exists in `src/routes.json`, and open a **draft PR** for Orchestrator + founder review.
