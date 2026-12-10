# `.agents/briefs/` — Agent Output Workspace

Vertical agents deposit dated research memos, article drafts, newsletter digests, scaling audits, and growth briefs here for review via **draft Pull Requests**.

## File Naming Convention
```
YYYY-MM-DD-<vertical>-<topic-slug>.md
```
Examples:
- `2026-12-15-trust-2027-irs-inflation-check.md`
- `2026-12-18-compete-indoor-drone-safety-checklist.md`
- `2026-12-20-learn-article-student-media-kits.md`
- `2026-12-22-scaling-monthly-site-audit.md`
- `2027-01-05-engagement-january-newsletter-draft.md`

## Templates (`_templates/`)
- `research-brief.md` — Weekly sector delta memo
- `article-draft.md` — Research Wire dispatch draft matching `src/rssData.ts`
- `pr-checklist.md` — Mandatory quality & brand review checklist before merging any PR

## Rules
- **Never commit PII** (real user emails, names, phone numbers, or private form submissions) in this folder.
- Once an article draft is merged into `src/rssData.ts`, you may archive or delete the draft file in a follow-up PR to keep the directory tidy.
