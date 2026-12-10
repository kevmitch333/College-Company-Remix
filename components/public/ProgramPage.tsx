import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Loader2,
  BookOpen,
  DollarSign,
  Info,
} from 'lucide-react';
import { DOOR_META, ProgramItem, getProgramsByDoor } from '../../src/data/programs';
import { SiteBreadcrumbs, ProgramStatusBadge } from './SiteBreadcrumbs';
import { BrandTheme, HeadlineText, Reveal } from '../brand/BrandPrimitives';
const CREATOR_ON_FIELD_IMG = '/assets/aistudio/creator-on-field_23c68e56.jpg';

interface ProgramPageProps {
  program: ProgramItem;
  onNavigate: (path: string) => void;
}

export const ProgramPage: React.FC<ProgramPageProps> = ({ program, onNavigate }) => {
  const doorMeta = DOOR_META[program.door];
  const siblingPrograms = getProgramsByDoor(program.door).filter((p) => p.id !== program.id);

  // Brand Inquiry state (specifically for /earn/nil-brand-match)
  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [campaignGoal, setCampaignGoal] = useState('');
  const [budgetNote, setBudgetNote] = useState('');
  const [brandSubmitting, setBrandSubmitting] = useState(false);
  const [brandError, setBrandError] = useState<string | null>(null);
  const [brandSuccess, setBrandSuccess] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  const handleBrandInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBrandError(null);

    if (brandName.trim().length < 2 || contactName.trim().length < 2 || !contactEmail.trim()) {
      setBrandError('Please complete your brand name, contact name, email address, and campaign summary.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setBrandError('Please enter a valid work email address (for example, name@company.com).');
      return;
    }
    if (campaignGoal.trim().length < 10) {
      setBrandError('Please describe your campaign goals and timing (at least 10 characters).');
      return;
    }

    setBrandSubmitting(true);
    try {
      const response = await fetch('/api/brand-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName: brandName.trim(),
          contactName: contactName.trim(),
          email: contactEmail.trim(),
          campaignGoal: campaignGoal.trim(),
          budgetNote: budgetNote.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setBrandError(
          data.error || 'Could not submit inquiry right now. Please try again or email info@college.company.'
        );
      } else {
        setBrandSuccess(true);
      }
    } catch {
      setBrandError(
        'Network issue while sending your inquiry. Please try again or write directly to info@college.company.'
      );
    } finally {
      setBrandSubmitting(false);
    }
  };

  // Determine strictly alternating section themes so no two adjacent bands match
  // and the final band directly above the ink footer is always chalk or cobalt.
  const hasTracks = Boolean(program.tracks && program.tracks.length > 0);
  const isCCA = program.id === 'college-creator-academy';
  const hasExtras = Boolean((program.extraSections && program.extraSections.length > 0) || program.disclaimer);
  const isBrandMatch = program.id === 'nil-brand-match';
  const hasSiblings = siblingPrograms.length > 0;

  let prevTheme: BrandTheme = 'chalk'; // Hero is 'ink', Questions is 'chalk'
  const tracksTheme: BrandTheme = hasTracks ? (prevTheme = 'ink') : prevTheme;
  const pilotTheme: BrandTheme = isCCA ? (prevTheme = 'cobalt') : prevTheme;

  let extrasTheme: BrandTheme = prevTheme;
  if (hasExtras) {
    const isLastBand = !isBrandMatch && !hasSiblings;
    if (prevTheme === 'chalk') {
      extrasTheme = isLastBand ? 'cobalt' : 'ink';
    } else {
      extrasTheme = 'chalk';
    }
    prevTheme = extrasTheme;
  }

  let brandFormTheme: BrandTheme = prevTheme;
  if (isBrandMatch) {
    brandFormTheme = prevTheme === 'chalk' ? 'cobalt' : 'chalk';
    prevTheme = brandFormTheme;
  }

  const siblingsTheme: BrandTheme = hasSiblings
    ? prevTheme === 'chalk'
      ? 'cobalt'
      : 'chalk'
    : prevTheme;

  return (
    <div>
      {/* 1. Hero Band (ink) */}
      <section data-theme="ink" className="cc-section-compact border-b border-line">
        <div className="cc-container space-y-8">
          <SiteBreadcrumbs
            items={[
              { label: doorMeta.label, href: doorMeta.path },
              { label: program.name },
            ]}
            onNavigate={onNavigate}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
            <div className="lg:col-span-7 min-w-0 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow-label">
                  {program.doorLabel}
                  {program.badge ? ` · ${program.badge}` : ''}
                  {program.flagship ? ' · Flagship Program' : ''}
                </span>
                <ProgramStatusBadge status={program.status} />
              </div>

              <h1
                className={`display-h1 [overflow-wrap:anywhere] ${
                  program.name.split(/\s+/).some((word) => word.length >= 18)
                    ? '!text-[clamp(21px,2.7vw,44px)] !leading-[1.06]'
                    : program.name.split(/\s+/).some((word) => word.length >= 14)
                      ? '!text-[clamp(24px,3.2vw,52px)] !leading-[1.04]'
                      : '!text-[clamp(34px,4.4vw,68px)]'
                }`}
              >
                <HeadlineText text={program.name} />
              </h1>

              <p className="body-copy text-ink-muted">{program.oneLine}</p>

              {/* Strictly 1 primary CTA in this section */}
              <div className="pt-3 flex flex-wrap items-center gap-5">
                {program.outboundUrl ? (
                  <a
                    href={program.outboundUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cc-btn-primary"
                  >
                    <span>{program.outboundLabel || `Visit ${program.name}`}</span>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ) : program.id === 'nil-brand-match' ? (
                  <a href="#brand-inquiry-form" className="cc-btn-primary">
                    <span>Submit a Brand Inquiry</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href="/contact"
                    onClick={(e) => handleLinkClick(e, '/contact')}
                    className="cc-btn-primary"
                  >
                    <span>Join Updates / Ask a Question</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                )}

                {program.domain && (
                  <span className="text-[14px] text-ink-muted">
                    Domain: <strong className="font-bold text-ink">{program.domain}</strong>
                  </span>
                )}
              </div>

              {program.outboundNote && <p className="small-copy">{program.outboundNote}</p>}
            </div>

            <div className="lg:col-span-5 min-w-0">
              <div className="border border-line aspect-[16/10] bg-surface-raised overflow-hidden">
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  width={640}
                  height={400}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Five Mandatory Customer Questions Band (chalk) */}
      <section data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-12">
          {/* Special 1-Click Parent Resource Panel (/learn/for-parents) */}
          {program.id === 'for-parents' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-line-strong">
              <div className="border-t-2 border-rule pt-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                  <BookOpen size={16} aria-hidden="true" />
                  <span>Tax &amp; Financial Aid Guide</span>
                </div>
                <h2 className="heading-card">NIL Money 101</h2>
                <p className="body-copy-sm text-ink-muted">
                  Covers the $400 IRS filing trigger, NIL Go $600 reporting, W-9 / 1099 forms season, quarterly estimated taxes, scholarships/FAFSA, and multi-state rules.
                </p>
                <a
                  href="/learn/nil-money-101"
                  onClick={(e) => handleLinkClick(e, '/learn/nil-money-101')}
                  className="cc-btn-secondary mt-2"
                >
                  <span>Open NIL Money 101</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="border-t-2 border-rule pt-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>Family &amp; Contract Protection</span>
                </div>
                <h2 className="heading-card">PlayerNIL.org</h2>
                <p className="body-copy-sm text-ink-muted">
                  Free plain-language protection checklists helping students and families spot contract red flags and confirm disclosure obligations before signing.
                </p>
                <a
                  href="/trust/player-nil"
                  onClick={(e) => handleLinkClick(e, '/trust/player-nil')}
                  className="cc-btn-secondary mt-2"
                >
                  <span>Open PlayerNIL.org</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          )}

          {/* Hairline-divided 2-column Q&A ledger */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            <Reveal>
              <div className="border-t border-line-strong pt-6 space-y-3">
                <h2 className="heading-card">What is it?</h2>
                <p className="body-copy-sm text-ink">{program.whatIsIt}</p>
              </div>
            </Reveal>

            <Reveal delayMs={60}>
              <div className="border-t border-line-strong pt-6 space-y-3">
                <h2 className="heading-card">Who is it for?</h2>
                <p className="body-copy-sm text-ink">{program.whoIsItFor}</p>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="border-t border-line-strong pt-6 space-y-4">
                <h2 className="heading-card">What do I get?</h2>
                <ul className="divide-y divide-line border-t border-line">
                  {program.whatDoIGet.map((item, idx) => (
                    <li key={idx} className="py-3 flex items-start gap-3 text-[16px] leading-relaxed text-ink">
                      <CheckCircle2 size={18} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delayMs={180}>
              <div className="space-y-10">
                <div className="border-t border-line-strong pt-6 space-y-3">
                  <h2 className="heading-card">How do I start?</h2>
                  <p className="body-copy-sm text-ink">{program.howDoIStart}</p>
                </div>

                <div className="border-l-[3px] border-rule pl-5 py-1 space-y-2">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                    <DollarSign size={15} aria-hidden="true" />
                    <span>What does it cost?</span>
                  </div>
                  <p className="body-copy-sm text-ink">{program.cost}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. College Creator Academy 5-Track Course List (ink) */}
      {hasTracks && program.tracks && (
        <section data-theme={tracksTheme} className="cc-section">
          <div className="cc-container space-y-12">
            <header className="max-w-3xl space-y-4">
              <div className="eyebrow-label">Curriculum · Five Tracks</div>
              <h2 className="heading-h2">
                <HeadlineText text="5-Track Course Curriculum" />
              </h2>
              <p className="body-copy text-ink-muted">
                From content and storytelling foundations through live production, business skills, compliance, and workforce launch.
              </p>
              {isCCA && (
                <p className="cc-pull-quote mt-4">
                  The Academy curriculum is built: 14 courses across 5 tracks, 70 lessons and 84 assignments, ready for pilot delivery.
                </p>
              )}
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
              {program.tracks.map((track, idx) => (
                <Reveal key={track.trackNumber} delayMs={Math.min(idx * 60, 240)}>
                  <div className="h-full border-t-2 border-line-strong pt-6 space-y-3">
                    <div className="text-[13px] font-bold text-accent tabular-nums">
                      Track 0{track.trackNumber}
                    </div>
                    <h3 className="heading-card">{track.title}</h3>
                    <p className="body-copy-sm text-ink-muted">{track.summary}</p>
                    <ul className="divide-y divide-line border-t border-line pt-1 text-[15px] text-ink">
                      {track.courses.map((course, cIdx) => (
                        <li key={cIdx} className="py-2.5 flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-dot font-extrabold">
                            ·
                          </span>
                          <span>{course}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}

              {/* Sixth balancing showcase panel for College Creator Academy */}
              {isCCA && (
                <Reveal delayMs={300}>
                  <div className="h-full border border-line-strong bg-surface-raised grid grid-cols-1 sm:grid-cols-12">
                    <div className="sm:col-span-6 aspect-[16/9] sm:aspect-auto sm:h-full border-b sm:border-b-0 sm:border-r border-line overflow-hidden">
                      <img
                        src={CREATOR_ON_FIELD_IMG}
                        alt="Student videographer filming a night college football game from the sideline with a camera on a handheld gimbal"
                        loading="lazy"
                        width={640}
                        height={427}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="sm:col-span-6 p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="text-[13px] font-bold text-accent">
                          Capstone &amp; Next Steps
                        </div>
                        <h3 className="heading-card">Portfolio to Real Opportunity</h3>
                        <p className="text-[15px] text-ink-muted leading-relaxed">
                          Every track builds toward a finished media reel, clear rate card, and compliance-ready deliverables connecting directly to Creator Lab and Earn.
                        </p>
                      </div>
                      <div className="pt-4 border-t border-line flex flex-col gap-2 text-[14px] font-semibold">
                        <a
                          href="/learn/college-creator-lab"
                          onClick={(e) => handleLinkClick(e, '/learn/college-creator-lab')}
                          className="inline-flex items-center justify-between min-h-[40px] text-ink hover:text-accent transition-colors"
                        >
                          <span>College Creator Lab</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                        <a
                          href="/earn/nil-brand-match"
                          onClick={(e) => handleLinkClick(e, '/earn/nil-brand-match')}
                          className="inline-flex items-center justify-between min-h-[40px] text-ink hover:text-accent transition-colors border-t border-line pt-2"
                        >
                          <span>Placement Desk</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. The College Creator Academy Pilot (cobalt) — exact verbatim title & body */}
      {isCCA && (
        <section data-theme={pilotTheme} className="cc-section">
          <div className="cc-container">
            <Reveal>
              <div className="max-w-3xl space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="eyebrow-label">2027 Pilot Cohort</span>
                  <span className="cc-tag">Proposed</span>
                </div>
                <h2 className="display-h1">The College Creator Academy Pilot</h2>
                <p className="body-copy text-ink">
                  College Creator Academy is preparing its first pilot cohort for 2027. The pilot will take a first group of college students, student athletes and student creators through the Academy's five tracks, from content basics to contracts, taxes and paid brand work, and will measure completion and student outcomes so the program can expand on evidence. The core Academy is free to students, and students keep their own accounts, content and intellectual property. Students, programs and clubs interested in the pilot can join the updates list below.
                </p>
                <div className="pt-2">
                  <a
                    href="/#newsletter"
                    onClick={(e) => handleLinkClick(e, '/#newsletter')}
                    className="cc-btn-primary"
                  >
                    <span>Join the Updates List</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 5. Extra Detailed Modules & Disclaimer */}
      {hasExtras && (
        <section data-theme={extrasTheme} className="cc-section">
          <div className="cc-container space-y-12">
            {program.extraSections &&
              program.extraSections.map((sec, sIdx) => (
                <Reveal key={sIdx} delayMs={Math.min(sIdx * 70, 210)}>
                  <div className="border-t-2 border-line-strong pt-8 space-y-5 max-w-4xl">
                    <h2 className="heading-h2">
                      <HeadlineText text={sec.title} />
                    </h2>
                    <p className="body-copy text-ink-muted">{sec.body}</p>
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="divide-y divide-line border-t border-line pt-2">
                        {sec.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="py-3.5 flex items-start gap-3 text-[16px] leading-relaxed text-ink"
                          >
                            <CheckCircle2 size={18} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {program.door === 'earn' && (
                      <div className="pt-4">
                        <a
                          href="/trust"
                          onClick={(e) => handleLinkClick(e, '/trust')}
                          className="cc-btn-secondary"
                        >
                          <ShieldCheck size={16} aria-hidden="true" />
                          <span>Trust is the product: Review NIL Reporting, FTC Disclosure &amp; Taxes</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}

            {program.disclaimer && (
              <div className="border-l-[3px] border-rule pl-5 py-2 flex items-start gap-3 max-w-4xl">
                <Info size={19} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                <p className="body-copy-sm text-ink-muted">{program.disclaimer}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. Brand Inquiry POST Form on /earn/nil-brand-match */}
      {isBrandMatch && (
        <section id="brand-inquiry-form" data-theme={brandFormTheme} className="cc-section">
          <div className="cc-container">
            <div className="max-w-4xl space-y-8">
            <header className="space-y-4">
              <div className="eyebrow-label">Placement Desk · Brand Campaign Inquiry</div>
              <h2 className="heading-h2">
                <HeadlineText text="Request Student-First Placement Details" />
              </h2>
              <p className="body-copy text-ink-muted">
                Tell us what your brand wants to build with college creators or student teams. We reply with transparent disclosed-fee options — zero student commission.
              </p>
            </header>

            <div className="border-t-2 border-line-strong pt-8">
              {brandSuccess ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border-l-[3px] border-rule pl-6 py-3 space-y-4"
                >
                  <div className="flex items-center gap-2.5 heading-card">
                    <CheckCircle2 size={22} aria-hidden="true" className="text-accent" />
                    <span>Brand inquiry received</span>
                  </div>
                  <p className="body-copy-sm text-ink">
                    Thank you, {contactName}. Your campaign brief from <strong>{brandName}</strong> has been logged, and confirmation has been routed for <strong className="text-accent">{contactEmail}</strong>. Kevin Mitchell will respond directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBrandSuccess(false);
                      setBrandName('');
                      setContactName('');
                      setContactEmail('');
                      setCampaignGoal('');
                      setBudgetNote('');
                    }}
                    className="cc-btn-secondary"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBrandInquirySubmit} noValidate className="space-y-6">
                  {brandError && (
                    <div
                      role="alert"
                      className="border-l-[3px] border-brand-tangerine bg-surface-raised p-4 text-[15px] text-ink flex items-start gap-3"
                    >
                      <AlertCircle size={18} aria-hidden="true" className="shrink-0 mt-0.5 text-dot" />
                      <span>{brandError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="brand-org-input" className="block text-[14px] font-bold text-ink mb-2">
                        Brand or Company Name *
                      </label>
                      <input
                        id="brand-org-input"
                        name="organization"
                        type="text"
                        required
                        autoComplete="organization"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        placeholder="e.g. Acme Hardware"
                        className="cc-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="brand-contact-input" className="block text-[14px] font-bold text-ink mb-2">
                        Your Full Name *
                      </label>
                      <input
                        id="brand-contact-input"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="cc-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="brand-email-input" className="block text-[14px] font-bold text-ink mb-2">
                        Work Email *
                      </label>
                      <input
                        id="brand-email-input"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="cc-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="brand-scope-input" className="block text-[14px] font-bold text-ink mb-2">
                        Timeline or Campaign Scope (Optional)
                      </label>
                      <input
                        id="brand-scope-input"
                        name="scope"
                        type="text"
                        value={budgetNote}
                        onChange={(e) => setBudgetNote(e.target.value)}
                        placeholder="e.g. Fall semester student creator pilot"
                        className="cc-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="brand-goal-input" className="block text-[14px] font-bold text-ink mb-2">
                      What would you like to run? *
                    </label>
                    <textarea
                      id="brand-goal-input"
                      name="campaignGoal"
                      required
                      rows={4}
                      value={campaignGoal}
                      onChange={(e) => setCampaignGoal(e.target.value)}
                      placeholder="Describe your target student audience, deliverables, and compliance questions..."
                      className="cc-input"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button type="submit" disabled={brandSubmitting} className="cc-btn-primary">
                      {brandSubmitting ? (
                        <>
                          <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Brand Inquiry</span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <a
                      href="/trust"
                      onClick={(e) => handleLinkClick(e, '/trust')}
                      className="cc-link inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-semibold"
                    >
                      <ShieldCheck size={15} aria-hidden="true" />
                      <span>Review Trust &amp; Disclosure Standards</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
          </div>
        </section>
      )}

      {/* 7. Sibling Programs in Same Door */}
      {hasSiblings && (
        <section data-theme={siblingsTheme} className="cc-section-compact">
          <div className="cc-container space-y-8">
            <h2 className="heading-h2">
              <HeadlineText text={`More in ${doorMeta.label}`} />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
              {siblingPrograms.map((sib) => (
                <a
                  key={sib.id}
                  href={sib.path}
                  onClick={(e) => handleLinkClick(e, sib.path)}
                  className="border-t border-line-strong pt-5 pb-2 flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-accent">
                        {sib.badge || sib.doorLabel}
                      </span>
                      <ProgramStatusBadge status={sib.status} />
                    </div>
                    <div className="heading-card group-hover:text-accent transition-colors">
                      {sib.name}
                    </div>
                    <p className="text-[15px] text-ink-muted line-clamp-2 leading-relaxed">
                      {sib.oneLine}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-ink group-hover:text-accent transition-colors">
                    <span>Read page</span>
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
