# Article Draft — <Title>

> Ready to map 1:1 into `RESEARCH_WIRE_ITEMS` in `src/rssData.ts` after founder review.

## Metadata (`ResearchDispatchItem`)
- **id:** `art-XX-short-kebab-slug` *(or `wire-XX-short-kebab-slug`)*
- **kind:** `article` | `wire`
- **title:** `<Clear, plain-English title>`
- **subtitle:** `<1–2 concise sentences explaining who this helps and why>`
- **category:** `Vision` | `Learn` | `Compete` | `Earn` | `Trust & Taxes` | `Trust & Compliance` | `Institutions`
- **author:** `Kevin Mitchell`
- **authorRole:** `Founder, College Company`
- **pubDate:** `<RFC-2822 UTC date, e.g. Tue, 08 Dec 2026 09:00:00 GMT>`
- **publishedAtFormatted:** `<Month YYYY>`
- **readTime:** `<X min read>`
- **link:** `https://college.company/intelligence#art-XX-short-kebab-slug`
- **suggestedImage:** `<Unique landscape asset path from /public/assets/aistudio/ or src/assets/images/>`
- **imageAlt:** `<Descriptive, meaningful alt text>`
- **sourceName / sourceUrl** *(wire briefs only)*: `<Primary Source>` — `https://...`

## Key Takeaways (3 bullets for articles, 2 for wire briefs)
- <Takeaway 1>
- <Takeaway 2>
- <Takeaway 3>

---

## Body (Supported Markdown Only — `###`, `>`, `-`, `1.`, `**`, `*`, `[label](url)`)

### <Opening Section Heading>

<Clear opening paragraph framing the real problem for students, parents, schools, or brands.>

> <Optional single-sentence pull quote in College Company's calm, confident voice.>

### <Core Practical Section>

- **<Point 1>:** <Detail>
- **<Point 2>:** <Detail>
- **<Point 3>:** <Detail>

### <Closing / Next Step>

<Link to relevant internal routes like [College Creator Academy](/learn/college-creator-academy) or [Contact](/contact). Stay honest about program status (In development / Concept / 2027 Pilot).>

*Educational notice (include if touching tax, legal, NIL, financial aid, F-1 visa, or FAA rules): This dispatch provides general educational information only — not individualized tax, legal, financial aid, immigration, or aviation advice.*

---

## Pre-Merge Verification Notes
- **Sources verified:** <List every external URL checked + date>
- **Internal routes verified against `src/routes.json`:** <Yes/No>
- **No unescaped backticks or Markdown tables:** <Yes/No>
- **Grid symmetry check on `/intelligence` (odd total articles = even 2-col grid):** <Current total → New total>
