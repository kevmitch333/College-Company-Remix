/**
 * Syndicated Research Wire & Market Wire Feed for College Company.
 * Matches on-site Research Wire dispatches and Market Wire entries 1:1 in items and order.
 */

export interface ResearchDispatchItem {
  id: string;
  kind: 'article' | 'wire';
  title: string;
  subtitle: string;
  category: string;
  author: string;
  authorRole: string;
  pubDate: string;
  publishedAtFormatted: string;
  readTime: string;
  link: string;
  sourceName?: string;
  sourceUrl?: string;
  keyTakeaways: string[];
  content: string;
}

export const RESEARCH_WIRE_ITEMS: ResearchDispatchItem[] = [
  {
    id: 'art-09-college-is-more-than-a-campus',
    kind: 'article',
    title: 'College Is More Than a Campus: Why We Are Building the Alternative Institution',
    subtitle:
      'Every semester, general college students want real skills, a real team, and fair ways to earn — without needing a varsity letter or signing away their rights.',
    category: 'Vision',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Tue, 08 Dec 2026 09:00:00 GMT',
    publishedAtFormatted: 'December 2026',
    readTime: '5 min read',
    link: 'https://college.company/intelligence#art-09-college-is-more-than-a-campus',
    keyTakeaways: [
      'Most college students never step onto a varsity roster, yet traditional campus investments concentrate teams, media crews, and commercial support there.',
      'College Company is structured around four connected doors — Learn, Compete, Earn, and Trust — built for the general collegiate population.',
      'We are starting deliberately: the College Creator Academy curriculum is built for its 2027 pilot cohort, and every expansion is gated by real evidence.',
    ],
    content: `### The Gap Between the Lecture Hall and Real Work

Walk across almost any campus today and you will see two very different worlds. One world serves a narrow slice of varsity athletes with structured teams, cameras, coaching, and compliance offices. The other world serves everyone else: general students sitting in lecture halls, building side projects in dorm rooms, running scrappy campus clubs, and trying to figure out how to turn curiosity into a career.

Our mark — an open ring with a single dot moving through the gap — is built around a simple belief:

> College is more than a campus. The most durable preparation happens when students learn a real skill, join a real team, and learn how to earn from both honestly.

College Company exists as **the alternative institution for the general collegiate population**. Not to replace a degree, and not to mimic a varsity athletics department, but to give everyday students structured workforce training, open competition beyond varsity, and plain-English compliance literacy from day one.

### Four Doors That Reinforce Each Other

Instead of treating classes, clubs, sponsorships, and legal rules as separate silos, every program we are building sits inside one connected loop:

1. **[Learn](/learn)** — Specialized micro-courses built for modern jobs and entrepreneurship. Our flagship, [College Creator Academy](/learn/college-creator-academy), moves students from storytelling and live broadcast production through contracts, disclosure, and career readiness — paired with [NIL Money 101](/learn/nil-money-101) and dedicated guides [for parents and guardians](/learn/for-parents).
2. **[Compete](/compete)** — Team-building and competition open to every student, not only recruited rosters. Through [College Esports Expo (CEX)](/compete/college-esports-expo), [College Drone Racing League (CDRL)](/compete/college-drone-racing-league), [College Racing League (CRL)](/compete/college-racing-league), [College GTA](/compete/college-gta), and [AGONiQ](/compete/agoniq), students participate as players, pilots, mechanics, broadcasters, and event organizers.
3. **[Earn](/earn)** — Compliant, transparent pathways to earn while you learn. Under our **Student-First Charter**, [NIL Brand Match](/earn/nil-brand-match) charges participating brands a clearly disclosed service fee and takes **zero commission from students**.
4. **[Trust](/trust)** — The rules are part of the curriculum. [NIL Compliance Pro](/trust/nil-compliance-pro) and [PlayerNIL.org](/trust/player-nil) weave FTC paid-partnership disclosure, NIL reporting rules, contract literacy, and tax basics into every single program.

### Honest About Where We Are Today

The creator and college sports industries have no shortage of exaggerated slide decks. We are choosing editorial restraint and transparency instead. Every property across our portfolio of college-focused domains is clearly labeled **in development** or **concept**.

What *is* built right now is the foundation. The [College Creator Academy](/learn/college-creator-academy) curriculum is complete — **14 courses across 5 tracks, 70 lessons and 84 assignments, ready for pilot delivery** — as we prepare our first pilot cohort for 2027. Our expansion follows a disciplined four-phase sequence: *Design, Pilot, Prove, then Network*.

### Who We Are Inviting In

If you are a student who wants portfolio proof instead of generic theory, a parent looking for straight answers before your student signs anything, a campus advisor exploring a bounded [institutional pilot](/institutions), or a brand that wants clean, compliant campus relationships, every public guide on this site is open without an account.

Join the updates list on the [homepage](/#newsletter) or write to us directly on the [Contact page](/contact). Let’s build what college is supposed to feel like next.`,
  },
  {
    id: 'art-08-2026-tax-gap-1099-nec-and-nil-go',
    kind: 'article',
    title: 'The 2026–2027 Student Tax Trap: Why a $2,000 Form Rule Does Not Cancel a $400 Tax Obligation',
    subtitle:
      'With federal Form 1099-NEC reporting rising to $2,000 for 2026 payments while NIL Go stays at $600 and the IRS self-employment trigger holds at $400, families need a clearer checklist before filing season.',
    category: 'Trust & Taxes',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Thu, 03 Dec 2026 14:00:00 GMT',
    publishedAtFormatted: 'December 2026',
    readTime: '6 min read',
    link: 'https://college.company/intelligence#art-08-2026-tax-gap-1099-nec-and-nil-go',
    keyTakeaways: [
      'Three separate numbers now govern student creator and athlete earnings: $400 (IRS filing trigger), $600 (NIL Go third-party disclosure), and $2,000 (2026 Form 1099-NEC threshold).',
      'Fewer students earning between $400 and $1,999 from a single brand will receive a Form 1099-NEC in January 2027 — yet all net self-employment income at or above $400 remains taxable.',
      'Free gear, travel, stipends, and app payouts still count toward total compensation and require year-round recordkeeping.',
    ],
    content: `### Three Numbers Every Family Keeps Mixing Up

Heading into the 2027 tax filing season for calendar-year 2026 earnings, student creators, college athletes, and parents are navigating the most confusing rule gap in years. Three completely different agencies and frameworks now use three completely different dollar thresholds — and confusing one for another is how smart families get hit with surprise bills in April.

Here is how those three thresholds actually work for **2026 payments**:

- **$400 — IRS Net Self-Employment Filing Trigger (Unchanged):** Under federal tax law, if a student’s **net earnings** from self-employment (brand deals, creator sponsorships, freelance video editing, tutoring, or gig work after documented ordinary expenses) total **$400 or more** for the year, they generally must file a federal return and pay self-employment tax — whether or not a single tax form arrives in the mail.
- **$600 — NIL Go Third-Party Reporting Threshold (Unchanged for D-I Athletes):** Following the *House v. NCAA* settlement that took effect July 1, 2025, NCAA Division I student-athletes must disclose third-party NIL deals totaling **$600 or more** through **NIL Go**, the independent clearinghouse built with Deloitte under the [College Sports Commission](https://www.collegesportscommission.org/). That disclosure checks for a valid business purpose and fair market value — it is *not* a tax filing.
- **$2,000 — Federal Form 1099-NEC Reporting Threshold (New for 2026):** For payments made in calendar year 2026, federal law raised the threshold at which a business must send **Form 1099-NEC** from $600 to **$2,000** (adjusted for inflation starting in 2027). Meanwhile, federal **Form 1099-K** reporting for third-party payment apps sits at **$20,000 and 200 transactions** (though individual states may enforce lower thresholds).

> A missing 1099 form does not mean tax-free income. It only means the responsibility for tracking the total moved onto the student’s desk.

### Why the Gap Between $400 and $1,999 Matters Most for College Students

Most college creators and non-revenue athletes do not sign six-figure national campaigns. They land a $500 campus launch post, an $850 weekend video shoot, or $1,200 in ambassador payouts across a semester. In prior years, those brands sent a Form 1099-NEC in January, reminding the student to hand it to their parent or accountant.

For **2026 income**, a student can earn $1,500 from each of three separate sponsors — **$4,500 total** — and potentially receive **zero Form 1099-NECs** in early 2027. Under [IRS Gig Economy Tax Center guidance](https://www.irs.gov/businesses/gig-economy-tax-center), every dollar of that compensation — plus the fair market value of gifted gear, event travel, or product exchanges performed in return for posts — still belongs on the student’s tax return.

### Five Practical Steps Before December 31

1. **Pull every payout source into one sheet.** Export bank deposits, payment-app logs, invoices, and brand emails from January through December 2026. Do not wait for January envelopes.
2. **Log non-cash trades honestly.** If a company sent headphones, apparel, or travel *in exchange for* content deliverables, write down the date, deliverable, and retail fair market value.
3. **Separate ordinary business receipts.** Keep dated receipts for expenses genuinely tied to the work — microphones, editing software, cables, memory cards, or travel to a paid shoot — separate from personal spending.
4. **Set aside a tax reserve before spending.** Independent contractors do not have federal, state, Social Security, or Medicare taxes automatically withheld from payouts. Families who plan quarterly estimated payments avoid underpayment penalties.
5. **Check FAFSA, multi-state, and visa rules.** Taxable student earnings flow into future financial aid calculations. Deals filmed or performed outside a student’s home state can create non-resident state filings, and **F-1 international students** face strict federal work-authorization restrictions requiring consultation with a designated school official (DSO) and immigration attorney before doing any active U.S. work.

### Why We Teach This Upfront

This is the exact curriculum inside [NIL Money 101](/learn/nil-money-101) and our [For Parents & Guardians](/learn/for-parents) hub. Students should not have to decode IRS instructions or clearinghouse rules the night before a deadline.

*Educational notice: This dispatch provides general financial and tax literacy for informational purposes only — not individualized tax, legal, financial aid, or immigration advice. Always verify personal obligations with a qualified CPA, licensed attorney, your campus financial aid office, or your designated school official.*`,
  },
  {
    id: 'art-07-beyond-varsity-open-campus-competition',
    kind: 'article',
    title: 'Beyond Varsity: Designing College Esports, Drone Racing, and Sim Motorsport for Every Student',
    subtitle:
      'Early college esports copied the exclusivity of traditional varsity athletics. Inside the open-entry model behind CEX, CDRL, CRL, College GTA, and AGONiQ.',
    category: 'Compete',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Tue, 24 Nov 2026 11:00:00 GMT',
    publishedAtFormatted: 'November 2026',
    readTime: '5 min read',
    link: 'https://college.company/intelligence#art-07-beyond-varsity-open-campus-competition',
    keyTakeaways: [
      'Copying varsity recruiting locked the overwhelming majority of interested college students out of organized digital competition.',
      'Open-entry leagues unlock ten careers behind the stage for every competitor on screen: production, engineering, commentary, operations, and media.',
      'College Company’s five Compete programs remain in development or concept stage, built around campus clubs and general student access.',
    ],
    content: `### Where First-Wave College Esports Got Narrow

When universities began launching esports programs over the past decade, many copied the only playbook already on campus: the varsity athletics model. Build a single locked room, recruit a handful of top-ranked starters, and measure success strictly by win-loss records.

That model serves a tiny group of elite players well — and leaves almost everyone else standing in the hallway. The engineering major who wants to tune a racing rig, the communications sophomore who wants to direct a live broadcast, the casual gaming club president organizing a Friday night bracket, and the film student who wants to shoot sideline recap reels rarely get invited into a closed varsity roster.

### Team Building Built for the General Student Body

Our [Compete](/compete) door starts from a different premise: **competition is a workforce and community engine when the door stays wide open.** No varsity letter, recruiting highlight tape, or athletic department budget should be required to join a team, represent your school’s club, and build something public together.

Across our portfolio — all honestly labeled *in development* or *concept* today — each format opens a distinct doorway for general students:

- **[College Esports Expo (CEX)](/compete/college-esports-expo)** *(In development)* — Our flagship competition and showcase concept combining open-entry campus brackets, student-run broadcasts, and career panels.
- **[College Drone Racing League (CDRL)](/compete/college-drone-racing-league)** *(In development)* — First-person-view (FPV) quadcopter racing and hardware challenges uniting pilots, robotics clubs, and aviation hobbyists.
- **[College Racing League (CRL)](/compete/college-racing-league)** *(In development)* — Collegiate sim-motorsport where drivers, race strategists, telemetry analysts, and livery designers compete without real-world track costs.
- **[College GTA](/compete/college-gta)** *(In development)* — Moderated, team-based open-world decathlon play built for campus gaming clubs and everyday students who want collaborative formats beyond high-stress ranked ladders.
- **[AGONiQ](/compete/agoniq)** *(Concept)* — Cohort-friendly strategy and skill challenges designed for academic groups and student organizations without specialized hardware barriers.

### The Careers Happen Around the Arena

Having spent my career in media, entertainment, and immersive live experiences, one pattern has never changed: the spotlight shines on the performer, but the industry employs the crew.

> When a campus club hosts a real tournament, the competitors learn composure — and the student crew learns the exact production, audio, scheduling, and sponsorship skills employers hire for.

In every Compete format we are designing, a single match creates real, portfolio-worthy roles for:

1. **Broadcast & Camera Crews** — Lighting, switching, replay capture, audio mixing, and live directing tied directly to [College Creator Academy](/learn/college-creator-academy) Track 2.
2. **Hosts, Analysts & Storytellers** — Play-by-play commentary, desk hosting, photography, and short-form highlight editing.
3. **Engineers & Pit Crew** — Soldering, drone tuning, sim telemetry analysis, network stability, and safety checks.
4. **Operations & Club Leadership** — Bracket administration, sportsmanship enforcement, scheduling, and plain-English sponsor coordination.

### Start With a Conversation

We are not pretending these leagues are already running on hundreds of campuses. We are building them methodically alongside the student clubs, educators, and advisors who want open, modern alternatives to varsity-only play. If your campus club or department wants early rulebooks and pilot updates, reach out on our [Contact page](/contact) or join the [newsletter](/#newsletter).`,
  },
  {
    id: 'art-06-fpv-drone-racing-campus-to-career',
    kind: 'article',
    title: 'From Campus Drone Clubs to Aviation Careers: Understanding Indoor Racing, TRUST, and Part 107',
    subtitle:
      'How hands-on FPV racing blends engineering, safety discipline, and clear FAA pathways inside College Drone Racing League (CDRL).',
    category: 'Compete',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Mon, 16 Nov 2026 10:30:00 GMT',
    publishedAtFormatted: 'November 2026',
    readTime: '5 min read',
    link: 'https://college.company/intelligence#art-06-fpv-drone-racing-campus-to-career',
    keyTakeaways: [
      'FPV drone racing pulls aerospace, electrical engineering, media, and business students onto one collaborative campus team.',
      'FAA rules draw clear lines between enclosed indoor flights, outdoor recreational/educational flights (TRUST), and commercial or prize-driven flying (Part 107).',
      'Teaching flight safety and aviation rules alongside racing prepares students for real commercial UAS roles after graduation.',
    ],
    content: `### More Than a Spectacle Through Goggles

Watch a first-person-view (FPV) quadcopter weave through illuminated indoor gates and your first reaction is excitement. Watch what happens in the pit area ten minutes earlier and you see why universities care: students soldering replacement motors, diagnosing battery voltage sag, tuning flight-controller PID loops, tracking radio frequencies, and coordinating safety spotters.

That intersection of physical hardware, live spectacle, and real engineering discipline is why [College Drone Racing League (CDRL)](/compete/college-drone-racing-league) *(in development)* sits at the heart of our Compete door. It naturally connects robotics clubs, maker spaces, media departments, and aviation hobbyists who rarely share the same campus room.

### The Three FAA Pathways Every Campus Drone Club Should Know

Just like FTC disclosure and tax rules in creator partnerships, aviation safety belongs inside the program from day one — not slapped on after an incident. In the United States, how FAA rules apply to a college drone club depends on **where you fly** and **why you are flying**:

- **1. Enclosed Indoor Racing (Gyms, Labs & Netted Arenas):** The FAA regulates the National Airspace System outdoors. When a club races completely inside an enclosed campus gym or netted building, federal airspace registration and TRUST testing do not apply — though campus facility approval, spectator netting, battery fire-safety containers, and kill-switch failsafes are essential non-negotiables.
- **2. Outdoor Recreational & Qualifying Higher-Ed Flights (TRUST):** Flying outdoors for hobby practice, casual club racing, or qualifying accredited higher-education coursework generally operates under the statutory exception for limited recreational operations (*49 U.S.C. § 44809*). Every pilot needs the free online **FAA TRUST** (*The Recreational UAS Safety Test*) certificate ([official FAA TRUST overview](https://www.faa.gov/uas/recreational_flyers/knowledge_test_updates)), aircraft over **250 grams (0.55 lbs)** must be registered through FAA DroneZone, and pilots must follow airspace authorization, visual observer, and Remote ID rules.
- **3. Commercial, Paid, or Sponsored Prize Flights (Part 107):** The moment a flight crosses into compensation, commercial filming, paid campus marketing, or sponsored commercial competition, recreational rules no longer cover it. Those operations require an **FAA Part 107 Remote Pilot Certificate**, earned by passing a proctored federal knowledge test.

### Why That Regulatory Line Is Actually a Career Bridge

Students sometimes view FAA Part 107 as red tape. We see it as one of the cleanest micro-credentials a college student can earn alongside their degree.

> A student who learns to build, repair, fly, film with, and legally certify an unmanned aircraft graduates with tangible proof employers in inspection, film production, logistics, agriculture, and emergency response actively recognize.

By framing CDRL around standardized indoor/outdoor safety protocols, shared team roles (pilot, builder/mechanic, visual observer, race director, broadcast producer), and clear guidance on when a club flight requires TRUST versus Part 107, students build habits that translate directly into aviation, robotics, and live-production careers.

### Building CDRL Safely With Campus Clubs

CDRL is currently **in development**. We are gathering interest from student drone clubs, engineering faculty, and campus recreation directors who want clear rulebooks and low-barrier indoor micro-whoop or netted gym pilot formats before moving outdoors. Share your club’s interest anytime via our [Contact page](/contact).

*Educational notice: This overview summarizes general federal UAS pathways and is not formal aviation legal counsel. Always confirm current FAA rules, local airspace restrictions, and your institution’s environmental health and safety (EHS) drone policy before flying.*`,
  },
  {
    id: 'art-05-parent-guide-contract-red-flags',
    kind: 'article',
    title: 'The Kitchen-Table Contract Checklist: Six Red Flags Every Student and Parent Should Spot Before Signing',
    subtitle:
      'A friendly direct message or box of free gear can still carry perpetual likeness rights, broad exclusivity, or hidden commissions. Here is what families should read first.',
    category: 'Trust & Taxes',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Mon, 09 Nov 2026 13:00:00 GMT',
    publishedAtFormatted: 'November 2026',
    readTime: '5 min read',
    link: 'https://college.company/intelligence#art-05-parent-guide-contract-red-flags',
    keyTakeaways: [
      'Parents and guardians deserve plain-English transparency — no account wall or legal degree should be required to review student opportunities.',
      'Watch closely for perpetual likeness grants, sweeping category exclusivity, hidden commissions, and undefined deliverables.',
      'Even gifted products or event passes create material connections that require clear FTC paid-partnership disclosure.',
    ],
    content: `### When a First Opportunity Arrives in an Inbox

For most families, the first time "NIL" or "creator contract" becomes real is not at a press conference. It happens at the kitchen table — or over a late-night text — when a student forwards a PDF or a direct message offering free apparel, a discount code, or a few hundred dollars for three short videos.

Excitement makes it tempting to click *Sign* right away. Slowing down for ten minutes to check six specific clauses can protect a student’s name, schedule, and future earnings for years.

### Six Contract Red Flags Worth Flagging Early

These are the exact plain-language checkpoints we are building into [PlayerNIL.org](/trust/player-nil) *(in development)* and our [For Parents & Guardians](/learn/for-parents) hub:

1. **Perpetual or "In Perpetuity" Likeness Rights:** Watch for language letting a brand use your student’s photo, voice, or video *forever, worldwide, in any medium, including paid advertising*. A one-time $400 post should carry a clearly defined usage window (for example, 30 to 90 days organic reposting), not a lifetime license.
2. **Sweeping Exclusivity or Non-Compete Clauses:** Accepting a single energy bar or pair of headphones should not bar a student from working with an entire category of grocery, fitness, or apparel brands for the next twelve months — or create a conflict with their school’s campus policies.
3. **Hidden Commission Cuts or Long Lock-Ins:** Some agencies and marketplaces deduct hefty commissions directly from student earnings or lock students into multi-year auto-renewing representation deals. Always ask: *Who pays the platform, how much, and when can the student walk away?* (Under College Company’s [Student-First Charter](/earn/nil-brand-match), brands pay a clearly disclosed fee and students pay **zero commission**.)
4. **Vague Deliverables & Unlimited Revisions:** "Post regularly about our product" is a recipe for burnout during midterms. Fair agreements list the exact number of posts, format, length, due dates, approval window, and maximum revision rounds — plus a firm payment date (such as net-15 or net-30 after posting).
5. **Missing FTC Disclosure Language:** Under Federal Trade Commission rules, receiving cash, free gear, travel, or event access requires clear, conspicuous disclosure (such as **#ad** or *Paid Partnership*) where viewers actually see and hear it — never buried behind a "more" fold. Any brand asking a student to *hide* that a post is sponsored is an immediate walk-away.
6. **Automatic Renewals & Eligibility / Visa Blind Spots:** Check whether an agreement silently renews unless canceled in writing weeks ahead. For varsity student-athletes, confirm reporting deadlines (such as **NIL Go** for qualifying third-party deals). For **F-1 international students**, check with a designated school official (DSO) and immigration attorney *before* accepting active U.S. work.

### Why Parents Are a Core Audience Here

Too many youth and college platforms treat parents as an afterthought — hiding basic fee and rule explanations behind student-only logins. On College Company, every public guide across [Learn](/learn) and [Trust](/trust) is open to read without an account, and parents can always write directly to us at [Contact](/contact) with questions.

*Educational notice: This checklist is general educational information from College Company and is not legal advice. Before signing any binding contract, exclusivity clause, or representation agreement, consult a licensed attorney in your state.*`,
  },
  {
    id: 'art-04-anatomy-of-a-campus-pilot',
    kind: 'article',
    title: 'Start Small, Measure Everything: How a Bounded Campus Pilot Works Without Multi-Year Risk',
    subtitle:
      'Why universities, career centers, and student clubs do not need a varsity budget or an institutional overhaul to test creator workforce programming.',
    category: 'Institutions',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Mon, 02 Nov 2026 09:30:00 GMT',
    publishedAtFormatted: 'November 2026',
    readTime: '4 min read',
    link: 'https://college.company/intelligence#art-04-anatomy-of-a-campus-pilot',
    keyTakeaways: [
      'Campus leaders are rightly skeptical of multi-year software contracts and inflated promises.',
      'College Company follows four evidence-gated phases — Design, Pilot, Prove, and Network — before proposing wider rollouts.',
      'Success is measured by eight concrete proof signals, led by student completion, owned portfolio output, and compliance trust.',
    ],
    content: `### What Campus Leaders Actually Tell Us

Career center directors, media faculty, and student-affairs advisors already know their students want hands-on digital production, creator business literacy, and welcoming club competition. What stops good ideas from starting on campus is rarely student demand — it is vendor bloat.

Schools are routinely pitched three-year institutional licenses, capital-heavy arena buildouts, and sweeping marketing promises before a single local student finishes a single project. We think the burden of proof belongs on the program, not the school.

### Four Phases, Each Gated by Evidence

As outlined on our [For Institutions & Partners](/institutions) page, every institutional partnership we scope follows a simple sequence:

1. **Phase 0 · Design (Current Stage):** Align scope, student protections, faculty or club sponsors, semester calendar, and clear outcome measures with founding partners before enrollment opens.
2. **Phase 1 · Pilot:** Run a bounded cohort — for example, a single track or full cohort of [College Creator Academy](/learn/college-creator-academy) (*14 courses across 5 tracks, 70 lessons and 84 assignments, ready for pilot delivery*), an [NIL Money 101](/learn/nil-money-101) tax workshop, or an open club competition weekend — with direct operational support.
3. **Phase 2 · Prove:** Review honest results with campus leadership: who finished, what students built, what broke, and whether students and advisors actually want another term.
4. **Phase 3 · Network:** Only after a pilot proves real value and repeatable economics does it connect into multi-campus cohorts, alumni mentorship divisions, and employer-backed project sprints.

### Eight Proof Signals Instead of Vanity Metrics

Impressions and press releases do not tell a dean whether a program served students. Every College Company pilot is designed around **eight observable signals**:

- **Completion:** Share of enrolled students finishing assigned lessons, projects, and milestones.
- **Portfolio Output:** Finished video reels, live broadcasts, rate cards, and deliverables that **students own outright**.
- **Return Participation:** Students choosing voluntarily to come back for a second track or competition cycle.
- **Institutional Renewal:** Advisors, departments, or clubs electing to host another term after review.
- **Sponsor Renewal:** Brand partners returning after seeing deliverable quality and clean compliance hygiene.
- **Alumni Re-Engagement:** Graduates stepping in as mentors, judges, or community participants.
- **Career Signals:** Documented internships, freelance gigs, portfolio referrals, and entry-level roles.
- **Trust:** Zero hidden fees, clear FTC and NIL disclosure adherence, and genuine parent and advisor confidence.

### Preparing for 2027 Pilot Cohorts

No varsity athletics department is required, and pilot terms are scoped directly on request to match your campus size and calendar. If your institution, department, or student organization wants to co-design a 2027 pilot cohort, explore [For Institutions & Partners](/institutions) or email **info@college.company** through our [Contact page](/contact).`,
  },
  {
    id: 'art-01-creator-workforce-curriculum',
    kind: 'article',
    title: 'Inside the Five-Track Creator Economy Curriculum for General College Students',
    subtitle:
      'Why digital storytelling, live production, and contract literacy belong in every student’s career toolkit — not only varsity athletics.',
    category: 'Learn',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Wed, 14 Oct 2026 09:00:00 GMT',
    publishedAtFormatted: 'October 2026',
    readTime: '4 min read',
    link: 'https://college.company/intelligence#art-01-creator-workforce-curriculum',
    keyTakeaways: [
      'Most college students never play a varsity sport, yet want hands-on media, production, and entrepreneurship skills.',
      'College Creator Academy teaches content, live production, business basics, compliance, and career translation across five structured tracks.',
      'Compliance, FTC disclosure, and recordkeeping are taught upfront alongside creative craft.',
    ],
    content: `### Beyond Varsity-Only Programs

When people hear about college digital sports or NIL, they often picture a small fraction of division-one varsity starters. Yet across every campus, thousands of general students want practical experience in video production, commentary, community leadership, and digital brand partnerships.

### Five Practical Workforce Tracks

[College Creator Academy](/learn/college-creator-academy) *(preparing its first pilot cohort for 2027)* is organized into **14 courses across 5 tracks, 70 lessons and 84 assignments, ready for pilot delivery** — designed to turn curiosity into real portfolio proof:

- **Content & Storytelling Foundations**: Voice, narrative craft, editing structure, and accessible formatting.
- **Production & Broadcast Crafts**: Practical audio, lighting, camera setup, and live event workflows.
- **Business Models & Audience Growth**: Building owned media kits, clear deliverables, and realistic rate cards.
- **Compliance, Disclosure & Taxes**: FTC paid-partnership rules, contract redlines, and recordkeeping.
- **Workforce Readiness & Career Launch**: Translating student projects into internships, agency roles, or small businesses.

### Why Compliance Belongs in the Curriculum

Students should never have to guess what disclosures a post requires or what happens when a brand sends free gear instead of cash. Making the rules part of the curriculum empowers students and gives families confidence from day one. Explore the full track syllabus on the [College Creator Academy page](/learn/college-creator-academy).`,
  },
  {
    id: 'art-02-nil-money-and-family-taxes',
    kind: 'article',
    title: 'What Every Student & Parent Should Know Before Saying Yes to a First Brand Deal',
    subtitle:
      'A plain-English look at the IRS $400 filing trigger, NIL Go $600 reporting, quarterly estimates, and financial aid conversations.',
    category: 'Trust & Taxes',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Fri, 02 Oct 2026 13:30:00 GMT',
    publishedAtFormatted: 'October 2026',
    readTime: '5 min read',
    link: 'https://college.company/intelligence#art-02-nil-money-and-family-taxes',
    keyTakeaways: [
      'Net self-employment earnings of $400 or more generally require filing a federal tax return.',
      'Products, travel, and stipends can count as taxable fair market value alongside cash payments.',
      'Parents and students benefit from talking through W-9s, 1099-NECs, FAFSA timing, and state residency rules before signing.',
    ],
    content: `### Taxes Start Smaller Than Many Families Expect

A common myth is that students only owe taxes once a brand sends a Form 1099-NEC (a federal reporting threshold moving from $600 in prior years to **$2,000 for 2026 payments**). In reality, under federal tax rules, **net self-employment income of $400 or more** generally triggers a federal filing requirement — even if no 1099 form arrives in January and even when part of a deal is paid in gear or travel. *(For a deeper breakdown of the new 2026 rules, see our [December 2026 tax-gap dispatch](/intelligence#art-08-2026-tax-gap-1099-nec-and-nil-go).)*

### Key Checkpoints Covered in NIL Money 101

1. **The $400 Filing Trigger**: Tracking gross income minus documented ordinary expenses early avoids surprises in April.
2. **NIL Go & $600 Reporting**: Understanding how institutional and conference reporting disclosures operate alongside tax paperwork.
3. **Forms Season & Quarterly Estimates**: Knowing what a W-9 asks for upfront and setting aside a tax reserve before spending payouts.
4. **Scholarships, Aid & Multi-State Cautions**: Checking how taxable earnings affect need-based aid, plus non-resident state filings and strict federal rules for F-1 international students.

### Education First, Not Surprises

[NIL Money 101](/learn/nil-money-101) provides general financial literacy for students and parents so families know what questions to ask a qualified CPA, campus financial aid advisor, or designated school official before agreeing to terms.`,
  },
  {
    id: 'art-03-student-first-charter-brand-match',
    kind: 'article',
    title: 'Why the Placement Desk Charges Brands a Disclosed Fee — and Zero Commission to Students',
    subtitle:
      'How the Student-First Charter aligns brand safety, clear deliverables, and full payout transparency.',
    category: 'Earn',
    author: 'Kevin Mitchell',
    authorRole: 'Founder, College Company',
    pubDate: 'Sun, 20 Sep 2026 10:00:00 GMT',
    publishedAtFormatted: 'September 2026',
    readTime: '4 min read',
    link: 'https://college.company/intelligence#art-03-student-first-charter-brand-match',
    keyTakeaways: [
      'Students and creators receive 100% of agreed compensation with zero commission withheld.',
      'Brands pay a single, clearly disclosed platform fee scoped per campaign brief.',
      'Every campaign checklist pairs deliverables with FTC disclosure and compliance standards.',
    ],
    content: `### Rethinking Marketplace Incentives

Traditional talent and influencer marketplaces frequently deduct 15% to 25% directly from student payouts. For college students balancing classes and early career growth, hidden percentage cuts erode trust before a campaign even ships.

### The Student-First Charter

Under College Company's [Placement Desk model](/earn/nil-brand-match) *(in development)*:

- **Zero Student Commission**: Learners and student competitors never pay a marketplace cut out of earned brand fees.
- **Disclosed Brand Fee**: Brands see the campaign budget and the platform service fee separated cleanly upfront.
- **Compliance Built In**: FTC disclosure language, clear deliverable dates, and usage rights stay plain-English and easy to audit.

By keeping incentives clean on both sides, students keep what they earn and sponsors build credible, compliant campus relationships. Review our full [Trust standards](/trust) or submit an early campaign question on the [NIL Brand Match page](/earn/nil-brand-match).`,
  },
  {
    id: 'wire-05-irs-2026-1099-nec-threshold',
    kind: 'wire',
    title: '2026 Federal Form 1099-NEC Threshold Moves to $2,000 — Self-Employment Filing Stays at $400',
    subtitle:
      'Important update for student creators and athletes preparing for the 2027 tax filing season: fewer 1099-NEC forms will arrive automatically, while taxability stays unchanged.',
    category: 'Trust & Taxes',
    author: 'Internal Revenue Service (Reference)',
    authorRole: 'Tax Reference',
    pubDate: 'Thu, 03 Dec 2026 15:00:00 GMT',
    publishedAtFormatted: 'December 2026',
    readTime: '3 min read',
    link: 'https://college.company/intelligence/market-wire#wire-05-irs-2026-1099-nec-threshold',
    sourceName: 'IRS Gig Economy Tax Center',
    sourceUrl: 'https://www.irs.gov/businesses/gig-economy-tax-center',
    keyTakeaways: [
      'For payments made in calendar year 2026, payers generally issue Form 1099-NEC starting at $2,000 rather than $600.',
      'The IRS $400 net self-employment filing trigger did not change — students still must track and report all eligible income manually.',
    ],
    content: `Beginning with 2026 payments (filed in spring 2027), the federal Form 1099-NEC reporting threshold rose from $600 to $2,000 (indexed for inflation beginning in 2027). Students earning between $400 and $1,999 from a single sponsor should keep independent payout logs and receipts because federal self-employment tax still begins at $400 in net profit.`,
  },
  {
    id: 'wire-04-nil-go-college-sports-commission',
    kind: 'wire',
    title: 'NIL Go & College Sports Commission: $600 Third-Party Deal Disclosure Overview',
    subtitle:
      'Post-House v. NCAA clearinghouse rules require D-I student-athletes to disclose qualifying third-party deals of $600 or more for valid business purpose review.',
    category: 'Trust & Compliance',
    author: 'College Sports Commission (Reference)',
    authorRole: 'Regulatory Reference',
    pubDate: 'Tue, 01 Dec 2026 12:00:00 GMT',
    publishedAtFormatted: 'December 2026',
    readTime: '3 min read',
    link: 'https://college.company/intelligence/market-wire#wire-04-nil-go-college-sports-commission',
    sourceName: 'College Sports Commission',
    sourceUrl: 'https://www.collegesportscommission.org/',
    keyTakeaways: [
      'NCAA Division I student-athletes must report third-party NIL deals valued at $600 or more in aggregate through NIL Go.',
      'Deals are screened for a valid business purpose and reasonable fair market value — separate from federal tax filing.',
    ],
    content: `Under the regulatory framework overseen by the College Sports Commission following the July 2025 House v. NCAA settlement implementation, the Deloitte-operated NIL Go clearinghouse reviews third-party NIL agreements reaching $600 or more. Keeping dated deliverables, clear contracts, and fair market value notes protects student eligibility.`,
  },
  {
    id: 'wire-01-ftc-endorsement-guides',
    kind: 'wire',
    title: 'FTC Endorsement Guides: Clear Paid-Partnership Disclosures for Student Creators',
    subtitle:
      'A reminder on visible #ad labeling, video overlays, and material-connection transparency when students receive cash or free gear.',
    category: 'Trust & Compliance',
    author: 'Federal Trade Commission (Reference)',
    authorRole: 'Regulatory Reference',
    pubDate: 'Thu, 15 Oct 2026 14:15:00 GMT',
    publishedAtFormatted: 'October 2026',
    readTime: '3 min read',
    link: 'https://college.company/intelligence/market-wire#wire-01-ftc-endorsement-guides',
    sourceName: 'FTC Business Guidance',
    sourceUrl: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking',
    keyTakeaways: [
      'Free products, discounts, or event access trigger a material connection that requires clear disclosure.',
      'Disclosures should appear in plain language where viewers actually look and listen — not buried after a "more" fold.',
    ],
    content: `Federal Trade Commission guidance makes clear that when a student creator or athlete receives money, free products, or perks to talk about a brand, the relationship must be disclosed clearly and conspicuously. Both College Creator Academy and NIL Compliance Pro build practical FTC checklists into campaign workflows.`,
  },
  {
    id: 'wire-02-irs-gig-economy-tax-center',
    kind: 'wire',
    title: 'IRS Gig Economy & Self-Employment Tax Center: Reporting Rules for Creators',
    subtitle:
      'Key federal tax filing rules for independent contractor income, Form 1099-NEC, and keeping receipts for student earners.',
    category: 'Trust & Taxes',
    author: 'Internal Revenue Service (Reference)',
    authorRole: 'Tax Reference',
    pubDate: 'Wed, 14 Oct 2026 18:45:00 GMT',
    publishedAtFormatted: 'October 2026',
    readTime: '3 min read',
    link: 'https://college.company/intelligence/market-wire#wire-02-irs-gig-economy-tax-center',
    sourceName: 'IRS Gig Economy Tax Center',
    sourceUrl: 'https://www.irs.gov/businesses/gig-economy-tax-center',
    keyTakeaways: [
      'Self-employment tax filing begins at $400 in net earnings, independent of whether a Form 1099 was issued.',
      'Good recordkeeping separates gross revenue from deductible ordinary business expenses.',
    ],
    content: `According to official IRS guidance for gig workers and digital creators, taxable earnings must be reported even when work is part-time or paid in non-cash goods. NIL Money 101 translates these baseline federal rules into clear checklists for students and parents.`,
  },
  {
    id: 'wire-03-beyond-varsity-campus-clubs',
    kind: 'wire',
    title: 'Open Campus Competition: Designing Leagues Around Clubs & General Students',
    subtitle:
      'How CEX, CDRL, and CRL prioritize broad student access over varsity-only rosters.',
    category: 'Compete',
    author: 'College Company Editorial',
    authorRole: 'Program Brief',
    pubDate: 'Mon, 12 Oct 2026 16:00:00 GMT',
    publishedAtFormatted: 'October 2026',
    readTime: '3 min read',
    link: 'https://college.company/intelligence/market-wire#wire-03-beyond-varsity-campus-clubs',
    keyTakeaways: [
      'Campus gaming, drone, and sim-racing clubs welcome students across engineering, media, and business majors.',
      'All five Compete programs remain in development or concept stage with open interest forms for students and schools.',
    ],
    content: `College Company is designing CEX, College Drone Racing League (CDRL), College Racing League (CRL), College GTA, and AGONiQ so general college students and campus clubs can participate as players, mechanics, hosts, or organizers without requiring varsity recruiting.`,
  },
];

export interface RssItem {
  id: string;
  title: string;
  link: string;
  description: string;
  contentEncoded?: string;
  category: string;
  author: string;
  pubDate: string;
  sourceName?: string;
  sourceUrl?: string;
}

export const RSS_ITEMS: RssItem[] = RESEARCH_WIRE_ITEMS.map((item) => ({
  id: item.id,
  title: item.title,
  link: item.link,
  description: item.subtitle,
  contentEncoded: item.content,
  category: item.category,
  author: `${item.author} (${item.authorRole})`,
  pubDate: item.pubDate,
  sourceName: item.sourceName,
  sourceUrl: item.sourceUrl,
}));

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateRssXml(items: RssItem[] = RSS_ITEMS): string {
  const siteUrl = 'https://college.company';
  const feedUrl = `${siteUrl}/rss.xml`;
  const intelligenceUrl = `${siteUrl}/intelligence`;
  const buildDate = new Date().toUTCString();

  const itemsXml = items
    .map((item) => {
      const itemLink = item.link.startsWith('http') ? item.link : `${siteUrl}${item.link}`;
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(itemLink)}</link>
      <guid isPermaLink="false">${escapeXml(item.id)}</guid>
      <pubDate>${item.pubDate}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <author>info@college.company (${escapeXml(item.author)})</author>
      <description><![CDATA[${item.description}]]></description>
      ${item.contentEncoded ? `<content:encoded><![CDATA[${item.contentEncoded}]]></content:encoded>` : ''}
      ${item.sourceName && item.sourceUrl ? `<source url="${escapeXml(item.sourceUrl)}">${escapeXml(item.sourceName)}</source>` : ''}
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
     xmlns:atom="http://www.w3.org/2005/Atom"
     xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>College Company | Research Wire &amp; Updates</title>
    <link>${intelligenceUrl}</link>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
    <description>Plain-English guides and updates on micro-courses, collegiate competitions beyond varsity, and student-first earning compliance.</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <pubDate>${items[0]?.pubDate || buildDate}</pubDate>
    <copyright>© 2026 College Esports Brands. College Company is a brand of College Esports Brands.</copyright>
    <managingEditor>info@college.company (Kevin Mitchell)</managingEditor>
    <webMaster>info@college.company (Kevin Mitchell)</webMaster>
    <docs>https://www.rssboard.org/rss-specification</docs>
${itemsXml}
  </channel>
</rss>`;
}
