# Shared Skill: Research (Weekly Sector Intelligence)

Use this workflow inside any vertical agent to turn live industry news and primary regulatory updates into a crisp, cited, 1-page delta brief.

---

## Inputs
1. The active vertical charter (`.agents/verticals/<vertical>.md`).
2. Live sector headlines from the local or deployed RSS aggregator:
   - `GET http://localhost:3000/api/rss/live` (or filtered XML via `/rss.xml?scope=live&sector=<sectorId>`).
   - Valid `sectorId` values: `creator-economy`, `nil-sports`, `esports-gaming`, `drones-sim`, `immersive-tech`, `compliance-tax-ed`.
3. Primary regulatory / official sources relevant to the vertical (e.g., `irs.gov`, `ftc.gov`, `faa.gov`, `collegesportscommission.org`).

---

## Step-by-Step Procedure

1. **Collect signals:** Pull headlines from the vertical's mapped RSS sector(s) over the past 7–30 days.
2. **Filter ruthlessly:** Keep only the **3–5 developments** that genuinely change something for students, parents, campus clubs, educators, or brand sponsors. Skip clickbait, rumors, and varsity-transfer-portal gossip unless it affects general NIL policy.
3. **Verify against primary sources:** Whenever an article mentions a dollar threshold, deadline, federal law, FAA rule, or clearinghouse rule, trace it back to the official government or governing-body page before citing it. Never trust secondary blog numbers alone.
4. **Check for stale site copy:** Compare verified changes against `src/data/programs.ts` and `src/rssData.ts`. Flag any existing wording that needs updating (exact file + line/ID).
5. **Propose 1–2 concrete actions:** Each action should map to one of our skills (`Content`, `Development`, `Engagement`, `Growth`, or `Scaling`) with a clear owner.
6. **Save the brief:** Write your output to `.agents/briefs/YYYY-MM-DD-<vertical>-<slug>.md` using `.agents/briefs/_templates/research-brief.md`.

---

## Quality Rules
- Every factual claim has a **dated source URL**.
- Distinguish clearly between **confirmed rules/facts** and **unverified reports / proposals**.
- Zero invented statistics, zero prohibited jargon, zero PII.
- Maximum length: ~1 page (concise bullets over walls of prose).
