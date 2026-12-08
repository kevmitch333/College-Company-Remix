import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DOOR_META, getProgramsByDoor, ProgramItem } from '../src/data/programs';
import { RESEARCH_WIRE_ITEMS } from '../src/rssData';
import { ProgramStatusBadge } from './public/SiteBreadcrumbs';
import { NewsletterSignup } from './NewsletterSignup';
import {
  BrandMark,
  SignalDot,
  HeadlineText,
  ConstituentList,
  StrikeList,
  PillarGeometricGraphic,
  ClosingScatterSignature,
  Reveal,
} from './brand/BrandPrimitives';
const HERO_IMG = '/assets/aistudio/hero_97af4581.jpg';
const ESPORTS_TEAM_IMG = '/assets/aistudio/esports-team_1057aa01.jpg';
const COMPETE_EXPO_IMG = '/assets/aistudio/compete-expo_95ebedda.jpg';
const DRONE_RACING_IMG = '/assets/aistudio/drone-racing_1c8926f6.jpg';
const DRONE_WORKSHOP_IMG = '/assets/aistudio/drone-workshop_bee52fb2.jpg';
const EARN_NIL_SIGNING_IMG = '/assets/aistudio/earn-nil-signing_fcc4ec4f.jpg';
const NIL_ATHLETE_BASKETBALL_IMG = '/assets/aistudio/nil-athlete-basketball_cc387fce.jpg';
const NIL_ATHLETE_FOOTBALL_IMG = '/assets/aistudio/nil-athlete-football_1a7f3fda.jpg';
const PARENTS_GUARDIANS_IMG = '/assets/aistudio/parents-guardians_a0730d45.jpg';

export interface ConsumerPublicViewProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const ConsumerPublicView: React.FC<ConsumerPublicViewProps> = ({ onNavigate }) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path, hash);
  };

  const scrollToLearn = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('learn')?.scrollIntoView({ behavior: 'smooth' });
  };

  const learnPrograms = getProgramsByDoor('learn').filter((p) => !p.parentEntry);
  const forParentsProgram = getProgramsByDoor('learn').find((p) => p.parentEntry);
  const competePrograms = getProgramsByDoor('compete');
  const earnPrograms = getProgramsByDoor('earn');
  const trustPrograms = getProgramsByDoor('trust');
  const latestArticles = RESEARCH_WIRE_ITEMS.filter((item) => item.kind === 'article').slice(0, 3);

  const renderHairlineItem = (program: ProgramItem, showImage = false) => (
    <article
      key={program.id}
      className="border-t border-line pt-6 pb-8 flex flex-col justify-between gap-6"
    >
      <div className="space-y-3">
        {showImage && (
          <a
            href={program.path}
            onClick={(e) => handleLinkClick(e, program.path)}
            className="block aspect-[3/2] w-full bg-surface-raised border border-line overflow-hidden mb-4"
          >
            <img
              src={program.image}
              alt={program.imageAlt}
              loading="lazy"
              width={640}
              height={427}
              className="w-full h-full object-cover object-center"
            />
          </a>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow-label">
            {program.doorLabel}
            {program.badge ? ` · ${program.badge}` : ''}
            {program.flagship ? ' · Flagship' : ''}
          </span>
          <ProgramStatusBadge status={program.status} />
        </div>

        <h3 className="heading-card">
          <a
            href={program.path}
            onClick={(e) => handleLinkClick(e, program.path)}
            className="hover:text-accent transition-colors"
          >
            {program.name}
          </a>
        </h3>

        <p className="body-copy-sm text-ink-muted">{program.oneLine}</p>
      </div>

      <div>
        <a
          href={program.path}
          onClick={(e) => handleLinkClick(e, program.path)}
          className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-bold text-ink hover:text-accent transition-colors"
        >
          <span>Learn more</span>
          <ArrowRight size={16} />
        </a>
      </div>
    </article>
  );

  return (
    <div>
      {/* ================================================================= */}
      {/* 1. HERO (ink)                                                     */}
      {/* ================================================================= */}
      <section data-theme="ink" className="cc-section">
        <div className="cc-container space-y-12">
          <div className="cc-two-col items-center">
            <div className="space-y-7">
              <div className="flex items-center gap-4">
                <BrandMark size={48} decorative />
                <span className="eyebrow-label">Learn · Compete · Earn · Trust</span>
              </div>

              <h1 className="display-hero-compact">
                Learn a skill. Join a team. Earn from both
                <SignalDot />
              </h1>

              <p className="voice-md text-ink-muted">
                College is more than a campus.
              </p>

              <p className="body-copy text-ink-muted">
                College Company is the alternative institution for the general collegiate population — micro-courses for jobs and entrepreneurship, competitions beyond varsity, and compliant ways to earn while you learn.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#learn"
                  onClick={scrollToLearn}
                  className="cc-btn-primary"
                >
                  <span>Explore programs</span>
                  <ArrowRight size={17} />
                </a>

                <a
                  href="/institutions"
                  onClick={(e) => handleLinkClick(e, '/institutions')}
                  className="cc-btn-secondary"
                >
                  <span>For Institutions &amp; Partners</span>
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <div className="aspect-[16/9] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={HERO_IMG}
                  alt="Four college students walking together across campus at dusk in front of a lit stadium carrying a camera with ring light, headphones, and a laptop"
                  width={1176}
                  height={504}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="small-copy">
                Development preview · all unlaunched programs marked Proposed.
              </p>
            </div>
          </div>

          <div className="border-t border-line pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <ConstituentList />
            <span className="cc-tag self-start sm:self-auto">Development preview</span>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. DOOR 1 — LEARN (chalk)                                         */}
      {/* ================================================================= */}
      <section id="learn" data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4 max-w-3xl">
                <div className="eyebrow-label">{DOOR_META.learn.eyebrow}</div>
                <h2 className="display-h1">
                  <HeadlineText text={DOOR_META.learn.headline} />
                </h2>
                <p className="body-copy text-ink-muted">
                  {DOOR_META.learn.description}
                </p>
              </div>
              <a
                href="/learn"
                onClick={(e) => handleLinkClick(e, '/learn')}
                className="cc-btn-secondary shrink-0 self-start md:self-end"
              >
                <span>All Learn programs</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={150}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
              {learnPrograms.map((program) => renderHairlineItem(program, true))}
            </div>
          </Reveal>

          {forParentsProgram && (
            <Reveal delayMs={220}>
              <div className="border-t-2 border-line-strong pt-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 aspect-[3/2] w-full bg-surface-raised border border-line overflow-hidden">
                  <img
                    src={PARENTS_GUARDIANS_IMG}
                    alt="Parent and college student reviewing guides together on a laptop at a kitchen table"
                    loading="lazy"
                    width={640}
                    height={427}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="md:col-span-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <div className="eyebrow-label">For Parents &amp; Guardians</div>
                    <p className="voice-quote text-ink">
                      {forParentsProgram.oneLine}
                    </p>
                  </div>
                  <a
                    href={forParentsProgram.path}
                    onClick={(e) => handleLinkClick(e, forParentsProgram.path)}
                    className="cc-btn-primary shrink-0 self-start lg:self-center"
                  >
                    <span>Open For Parents</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. BRAND STATEMENT — STRIKE LIST (ink)                            */}
      {/* ================================================================= */}
      <section data-theme="ink" className="cc-section">
        <div className="cc-container space-y-10">
          <StrikeList
            lines={['Not a league.', 'Not a course.', 'Not an agency.']}
            statement="The connective layer."
          />
          <ConstituentList />
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. SPOTLIGHT — CREATE (cobalt)                                    */}
      {/* ================================================================= */}
      <section data-theme="cobalt" className="cc-section">
        <div className="cc-container">
          <div className="cc-two-col items-center">
            <Reveal>
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="eyebrow-label">Learn · Earn</div>
                  <h2 className="display-verb">
                    Create
                    <SignalDot />
                  </h2>
                </div>
                <PillarGeometricGraphic kind="create" className="text-ink" />
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="space-y-8">
                <div className="space-y-3">
                  <span className="cc-tag">Proposed</span>
                  <h3 className="heading-card">
                    <a
                      href="/learn/college-creator-academy"
                      onClick={(e) => handleLinkClick(e, '/learn/college-creator-academy')}
                      className="hover:underline underline-offset-4"
                    >
                      College Creator Academy
                    </a>
                  </h3>
                  <p className="body-copy-sm text-ink-muted">
                    Storytelling, production, and audience-building taught as a portfolio, not a lecture. Students leave with published work across five structured tracks.
                  </p>
                </div>

                <div className="border-t border-line pt-6 space-y-3">
                  <span className="cc-tag">Proposed</span>
                  <h3 className="heading-card">
                    <a
                      href="/learn/nil-money-101"
                      onClick={(e) => handleLinkClick(e, '/learn/nil-money-101')}
                      className="hover:underline underline-offset-4"
                    >
                      NIL &amp; student-athlete creator education
                    </a>
                  </h3>
                  <p className="body-copy-sm text-ink-muted">
                    Education, not brokerage: what a name is worth, how brand deals work, and how to stay inside the rules that apply.
                  </p>
                </div>

                <blockquote className="cc-pull-quote">
                  Creation becomes curriculum, and a portfolio students carry forward.
                </blockquote>

                <div>
                  <a
                    href="/learn/college-creator-academy"
                    onClick={(e) => handleLinkClick(e, '/learn/college-creator-academy')}
                    className="cc-btn-primary"
                  >
                    <span>Explore Creator Academy</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. DOOR 2 — COMPETE (chalk)                                       */}
      {/* ================================================================= */}
      <section id="compete" data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-14">
          <div className="cc-two-col items-center">
            <Reveal>
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="eyebrow-label">{DOOR_META.compete.eyebrow}</div>
                  <h2 className="display-verb">
                    Compete
                    <SignalDot />
                  </h2>
                </div>
                <PillarGeometricGraphic kind="compete" className="text-ink" />
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="space-y-6">
                <p className="voice-md text-accent">
                  Open to every student, not just varsity.
                </p>
                <p className="body-copy text-ink-muted">
                  {DOOR_META.compete.description}
                </p>
                <blockquote className="cc-pull-quote">
                  Competition is one of the strongest engagement engines on any campus.
                </blockquote>
                <div>
                  <a
                    href="/compete"
                    onClick={(e) => handleLinkClick(e, '/compete')}
                    className="cc-btn-secondary"
                  >
                    <span>All Compete programs</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Compete Editorial Photography (CEX / Esports & Arena) */}
          <Reveal delayMs={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-[3/2] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={ESPORTS_TEAM_IMG}
                  alt="College esports team competing in black-and-orange jerseys with headsets at arena monitors"
                  loading="lazy"
                  width={960}
                  height={640}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="aspect-[3/2] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={COMPETE_EXPO_IMG}
                  alt="College esports player wearing a headset cheering in victory with teammates in an orange-lit arena"
                  loading="lazy"
                  width={960}
                  height={640}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          {/* Ledger Table of all 5 Compete Programs */}
          <Reveal delayMs={220}>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-line-strong text-[12px] font-bold text-ink-muted">
                    <th className="py-3 pr-6">Program</th>
                    <th className="py-3 pr-6">Overview</th>
                    <th className="py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {competePrograms.map((program) => (
                    <tr
                      key={program.id}
                      className="border-b border-line align-top hover:bg-surface-raised transition-colors"
                    >
                      <td className="py-5 pr-6 font-extrabold text-[18px] leading-snug whitespace-nowrap">
                        <a
                          href={program.path}
                          onClick={(e) => handleLinkClick(e, program.path)}
                          className="hover:text-accent transition-colors inline-flex items-center gap-2"
                        >
                          <span>{program.name}</span>
                          <ArrowRight size={15} />
                        </a>
                      </td>
                      <td className="py-5 pr-6 text-[16px] text-ink-muted leading-relaxed min-w-[260px]">
                        {program.oneLine}
                      </td>
                      <td className="py-5 text-right font-bold text-[14px] text-accent whitespace-nowrap">
                        Proposed
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. SPOTLIGHT — FLY (ink)                                          */}
      {/* ================================================================= */}
      <section data-theme="ink" className="cc-section">
        <div className="cc-container space-y-12">
          <div className="cc-two-col items-center">
            <Reveal>
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="eyebrow-label">Compete · Learn</div>
                  <h2 className="display-verb">
                    Fly
                    <SignalDot />
                  </h2>
                </div>
                <PillarGeometricGraphic kind="fly" className="text-ink" />
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="space-y-6">
                <span className="cc-tag">Proposed</span>
                <h3 className="heading-h2">College Drone Racing League</h3>
                <p className="body-copy text-ink-muted">
                  One sport that spans engineering, coding, piloting, and broadcast. Teams build the machine, tune the software, fly the course, and film the race.
                </p>
                <blockquote className="cc-pull-quote">
                  Engineering, piloting, and broadcast in one sport most campuses have never seen.
                </blockquote>
                <div>
                  <a
                    href="/compete/college-drone-racing-league"
                    onClick={(e) => handleLinkClick(e, '/compete/college-drone-racing-league')}
                    className="cc-btn-secondary"
                  >
                    <span>View CDRL details</span>
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={220}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="aspect-[3/2] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={DRONE_RACING_IMG}
                  alt="College FPV drone pilots wearing goggles with controllers racing quadcopters through lit orange indoor gates"
                  loading="lazy"
                  width={960}
                  height={640}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="aspect-[3/2] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={DRONE_WORKSHOP_IMG}
                  alt="Four college engineering students soldering and assembling carbon-fiber FPV racing drones at a workshop table"
                  loading="lazy"
                  width={960}
                  height={640}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. DOOR 3 — EARN (cobalt)                                         */}
      {/* ================================================================= */}
      <section id="earn" data-theme="cobalt" className="cc-section">
        <div className="cc-container space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4 max-w-3xl">
                <div className="eyebrow-label">{DOOR_META.earn.eyebrow}</div>
                <h2 className="display-h1">
                  <HeadlineText text={DOOR_META.earn.headline} />
                </h2>
                <p className="body-copy text-ink-muted">
                  {DOOR_META.earn.description}
                </p>
              </div>
              <a
                href="/earn"
                onClick={(e) => handleLinkClick(e, '/earn')}
                className="cc-btn-secondary shrink-0 self-start md:self-end"
              >
                <span>Explore Earn</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={150}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-2">
              <blockquote className="cc-pull-quote">
                Student-First Charter: brands pay a clearly disclosed service fee; students and learners pay zero commission.
              </blockquote>
              <a
                href="/trust"
                onClick={(e) => handleLinkClick(e, '/trust')}
                className="cc-link text-[15px] font-semibold shrink-0"
              >
                See how Trust protects students →
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={190}>
            <div className="grid grid-cols-1 md:grid-cols-[1.45fr_0.72fr_1.45fr] gap-5 items-stretch">
              <div className="aspect-[3/2] md:aspect-auto md:h-[300px] lg:h-[360px] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={EARN_NIL_SIGNING_IMG}
                  alt="College student-athlete signing a partnership agreement at a desk while a student camera and audio crew films behind him"
                  loading="lazy"
                  width={960}
                  height={640}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="aspect-[2/3] max-w-xs mx-auto md:max-w-none md:mx-0 md:aspect-auto md:h-[300px] lg:h-[360px] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={NIL_ATHLETE_BASKETBALL_IMG}
                  alt="Portrait of a college women's basketball player in a black number 22 jersey holding a basketball"
                  loading="lazy"
                  width={640}
                  height={960}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="aspect-[3/2] md:aspect-auto md:h-[300px] lg:h-[360px] w-full bg-surface-raised border border-line overflow-hidden">
                <img
                  src={NIL_ATHLETE_FOOTBALL_IMG}
                  alt="College football player in a navy number 7 jersey seated in a stadium tunnel at night beside a camera on a tripod"
                  loading="lazy"
                  width={960}
                  height={640}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={220}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
              {earnPrograms.map((program) => renderHairlineItem(program))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. DOOR 4 — TRUST (chalk)                                         */}
      {/* ================================================================= */}
      <section id="trust" data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4 max-w-3xl">
                <div className="eyebrow-label">{DOOR_META.trust.eyebrow}</div>
                <h2 className="display-h1">
                  The rules are part of the curriculum
                  <SignalDot />
                </h2>
                <p className="voice-md text-accent">
                  NIL reporting, FTC disclosure, and taxes, taught in every program.
                </p>
              </div>
              <a
                href="/trust"
                onClick={(e) => handleLinkClick(e, '/trust')}
                className="cc-btn-secondary shrink-0 self-start md:self-end"
              >
                <span>All Trust resources</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={150}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
              {trustPrograms.map((program) => renderHairlineItem(program))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. RESEARCH WIRE PREVIEW (ink)                                    */}
      {/* ================================================================= */}
      <section id="research-wire" data-theme="ink" className="cc-section">
        <div className="cc-container space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="eyebrow-label">Research Wire</div>
                <h2 className="display-h1">
                  Latest guides &amp; briefings
                  <SignalDot />
                </h2>
                <p className="body-copy text-ink-muted">
                  Plain-English walkthroughs on creator career tracks, student and parent NIL taxes, and Student-First brand partnerships.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="/intelligence"
                  onClick={(e) => handleLinkClick(e, '/intelligence')}
                  className="cc-btn-secondary"
                >
                  <span>Read all dispatches</span>
                  <ArrowRight size={15} />
                </a>
                <a
                  href="/intelligence/market-wire"
                  onClick={(e) => handleLinkClick(e, '/intelligence/market-wire')}
                  className="cc-btn-secondary"
                >
                  <span>Live Market Wire</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8">
              {latestArticles.map((article) => (
                <article
                  key={article.id}
                  className="border-t border-line pt-6 pb-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-ink-muted">
                      <span className="text-accent">{article.category}</span>
                      <span>{article.publishedAtFormatted}</span>
                    </div>
                    <h3 className="heading-card">
                      <a
                        href={`/intelligence#${article.id}`}
                        onClick={(e) => handleLinkClick(e, '/intelligence', article.id)}
                        className="hover:text-accent transition-colors"
                      >
                        {article.title}
                      </a>
                    </h3>
                    <p className="body-copy-sm text-ink-muted">{article.subtitle}</p>
                  </div>

                  <div>
                    <a
                      href={`/intelligence#${article.id}`}
                      onClick={(e) => handleLinkClick(e, '/intelligence', article.id)}
                      className="inline-flex items-center gap-2 min-h-[44px] text-[15px] font-bold text-ink hover:text-accent transition-colors"
                    >
                      <span>Read article</span>
                      <ArrowRight size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 10. INVITATION & NEWSLETTER SIGNUP (chalk)                        */}
      {/* ================================================================= */}
      <section id="newsletter" data-theme="chalk" className="cc-section">
        <div className="cc-container">
          <div className="cc-two-col items-start">
            <Reveal>
              <div className="space-y-5">
                <div className="eyebrow-label">The invitation</div>
                <h2 className="display-h1">
                  Help shape what college becomes
                  <SignalDot />
                </h2>
                <p className="voice-md text-accent max-w-lg">
                  We&rsquo;re looking for founding partners — institutions, brands, alumni, and students — to co-design the first pilot.
                </p>
                <p className="text-[16px] font-bold text-ink pt-2">
                  www.college.company
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <NewsletterSignup variant="card" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 11. SIGNATURE CLOSING MOMENT (ink)                                */}
      {/* ================================================================= */}
      <section data-theme="ink" className="cc-section">
        <div className="cc-container">
          <ClosingScatterSignature />
        </div>
      </section>
    </div>
  );
};

export default ConsumerPublicView;
