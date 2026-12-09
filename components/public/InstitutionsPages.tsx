import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  BookOpen,
  Trophy,
  Users,
  ShieldCheck,
} from 'lucide-react';
import { SiteBreadcrumbs } from './SiteBreadcrumbs';
import { HeadlineText, PillarGeometricGraphic, Reveal } from '../brand/BrandPrimitives';

interface InstitutionsProps {
  onNavigate: (path: string) => void;
}

const PILOT_PHASES = [
  {
    code: 'Phase 0',
    title: 'Design',
    active: true,
    summary: 'Align scope, faculty or club sponsors, student protections, and baseline success measures with founding partners.',
    gate: 'Signed pilot charter and clear outcome definitions.',
  },
  {
    code: 'Phase 1',
    title: 'Pilot',
    active: false,
    summary: 'Run a bounded cohort across curriculum tracks or open club competition with direct operational support.',
    gate: 'Completed cohort cycle with verified student output.',
  },
  {
    code: 'Phase 2',
    title: 'Prove',
    active: false,
    summary: 'Publish evidence on completion, return participation, sponsor experience, and compliance reliability.',
    gate: 'Measured renewal demand from students and partners.',
  },
  {
    code: 'Phase 3',
    title: 'Network',
    active: false,
    summary: 'Connect participating campuses, alumni divisions, and regional employers on shared infrastructure.',
    gate: 'Repeatable unit economics validated before scaling.',
  },
] as const;

const PROPOSED_VALUE_MODELS = [
  {
    model: 'Corporate sponsorship',
    description: 'Brand-funded campaigns, event underwriting, and project briefs with transparent, disclosed fees and zero student commission.',
  },
  {
    model: 'University licensing',
    description: 'Optional institutional access to structured curriculum modules, club playbooks, and compliance toolkits.',
  },
  {
    model: 'Educational programming',
    description: 'Workshops, cohort facilitation, and specialized micro-courses supporting campus career and media services.',
  },
  {
    model: 'Alumni participation',
    description: 'Post-graduation league divisions, mentorship programs, and ongoing network events bridging students and alumni.',
  },
  {
    model: 'Events & competitions',
    description: 'Regional showcases, College Esports Expo (CEX), drone racing, and sim racing campus tournaments.',
  },
  {
    model: 'Media & content',
    description: 'Student-produced broadcasts, editorial coverage, and original creator showcase formats where students keep their IP.',
  },
  {
    model: 'Workforce development',
    description: 'Employer-backed project sprints connecting trained student cohorts with entry-level creative and technical roles.',
  },
] as const;

const PROOF_SIGNALS = [
  {
    title: 'Completion',
    detail: 'Share of enrolled students finishing assigned lessons, projects, and track milestones.',
  },
  {
    title: 'Portfolio output',
    detail: 'Finished media reels, rate cards, live broadcasts, and deliverables students own outright.',
  },
  {
    title: 'Return participation',
    detail: 'Students coming back for a second track, season, or competition cycle voluntarily.',
  },
  {
    title: 'Institutional renewal',
    detail: 'Campus clubs, departments, or advisors choosing to host an additional term after review.',
  },
  {
    title: 'Sponsor renewal',
    detail: 'Brand and industry partners returning after evaluating quality and compliance clarity.',
  },
  {
    title: 'Alumni re-engagement',
    detail: 'Graduates participating as mentors, judges, or competitors alongside current students.',
  },
  {
    title: 'Career signals',
    detail: 'Documented internships, freelance engagements, placements, and portfolio referrals.',
  },
  {
    title: 'Trust',
    detail: 'Zero hidden fees, clear FTC and NIL disclosure adherence, and parent/advisor confidence.',
  },
] as const;

export const InstitutionsLandingPage: React.FC<InstitutionsProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div>
      {/* 1. Header Band (ink) */}
      <section data-theme="ink" className="cc-section-compact border-b border-line">
        <div className="cc-container space-y-8">
          <SiteBreadcrumbs items={[{ label: 'For Institutions & Partners' }]} onNavigate={onNavigate} />

          <header className="max-w-4xl space-y-5">
            <div className="eyebrow-label">Schools, Campuses &amp; Partners</div>
            <h1 className="display-h1">
              <HeadlineText text="For Institutions & Partners" />
            </h1>
            <p className="body-copy text-ink-muted">
              Partner with College Company to offer workforce micro-courses, open campus club competitions, and compliant earning literacy to your general collegiate student body.
            </p>

            <div className="pt-3">
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className="cc-btn-primary"
              >
                <span>Discuss a Campus Pilot</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </header>
        </div>
      </section>

      {/* 2. Build. Spotlight + 3 Offerings + Pilot Terms (chalk) */}
      <section data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-16">
          <div className="cc-two-col items-center">
            <Reveal>
              <div className="space-y-4">
                <div className="eyebrow-label">Institutions · Industry</div>
                <h2 className="display-verb">
                  Build<span className="text-dot">.</span>
                </h2>
                <p className="voice-md text-accent">
                  Real briefs, student teams, visible outcomes.
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={100}>
              <PillarGeometricGraphic kind="build" />
            </Reveal>
          </div>

          {/* Three Clear Offerings for Schools */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10">
            <Reveal>
              <div className="border-t-2 border-line-strong pt-6 space-y-3">
                <BookOpen size={22} aria-hidden="true" className="text-accent" />
                <h3 className="heading-card">Micro-Course Cohorts</h3>
                <p className="body-copy-sm text-ink-muted">
                  Structured career and entrepreneurship tracks via College Creator Academy and NIL Money 101 that complement campus career services and media departments.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="border-t-2 border-line-strong pt-6 space-y-3">
                <Trophy size={22} aria-hidden="true" className="text-accent" />
                <h3 className="heading-card">Club Competitions</h3>
                <p className="body-copy-sm text-ink-muted">
                  Open competition formats across CEX, CDRL (drone racing), and CRL (sim racing) built for general campus clubs, robotics teams, and student organizations.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="border-t-2 border-line-strong pt-6 space-y-3">
                <Users size={22} aria-hidden="true" className="text-accent" />
                <h3 className="heading-card">Team-Building &amp; Trust</h3>
                <p className="body-copy-sm text-ink-muted">
                  Every cohort weaves FTC disclosure rules, NIL reporting awareness, and plain-English financial literacy into student activities from day one.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Pilot Terms & Cost Clarity */}
          <Reveal>
            <div className="border-t border-line-strong pt-10 max-w-4xl space-y-5">
              <h2 className="heading-h2">
                <HeadlineText text="How Campus Pilots Work & What They Cost" />
              </h2>
              <p className="body-copy text-ink">
                <strong>Pilot terms on request.</strong> Because institutions vary by student enrollment, club structure, and semester calendar, we scope cohort pilots directly with campus leaders, advisors, or student affairs teams.
              </p>
              <ul className="divide-y divide-line border-t border-line">
                <li className="py-3.5 flex items-start gap-3 text-[16px] text-ink">
                  <CheckCircle2 size={18} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                  <span>Designed for the general collegiate population — no varsity sports department required.</span>
                </li>
                <li className="py-3.5 flex items-start gap-3 text-[16px] text-ink">
                  <CheckCircle2 size={18} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                  <span>
                    Direct coordination with founder Kevin Mitchell (
                    <a href="mailto:info@college.company" className="cc-link font-semibold">
                      info@college.company
                    </a>
                    ).
                  </span>
                </li>
                <li className="py-3.5 flex items-start gap-3 text-[16px] text-ink">
                  <CheckCircle2 size={18} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                  <span>Honest scope: programs are currently in development and welcoming early campus pilot conversations.</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Phase Timeline (ink — Slide 16) */}
      <section data-theme="ink" className="cc-section">
        <div className="cc-container space-y-12">
          <header className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow-label">Sequence · Evidence-Gated</span>
              <span className="cc-tag">Proposed</span>
            </div>
            <h2 className="display-h1">
              Start small. Measure everything. Then widen<span className="text-dot">.</span>
            </h2>
          </header>

          <div className="relative">
            {/* Horizontal 2px connector line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[11px] left-0 right-0 h-[2px] bg-line"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {PILOT_PHASES.map((phase, idx) => (
                <Reveal key={phase.code} delayMs={idx * 80}>
                  <div className="space-y-4 relative">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`inline-block w-6 h-6 rounded-full border-2 shrink-0 ${
                          phase.active
                            ? 'bg-brand-tangerine border-brand-tangerine'
                            : 'bg-surface border-line-strong'
                        }`}
                      />
                      <span className="text-[13px] font-bold text-ink-muted lg:sr-only">
                        {phase.code}
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="text-[13px] font-bold text-ink-muted">{phase.code}</div>
                      <h3 className="heading-card">{phase.title}</h3>
                    </div>

                    <p className="text-[15px] leading-relaxed text-ink-muted">{phase.summary}</p>

                    <div className="pt-4 border-t border-dashed border-line space-y-1">
                      <div className="text-[12px] font-bold text-accent">Move on when</div>
                      <p className="text-[14px] leading-relaxed text-ink">{phase.gate}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <p className="small-copy max-w-2xl">
            Illustrative sequence. Timing, scale and partners to be set together; no institution has committed.
          </p>
        </div>
      </section>

      {/* 4. Proposed Value-Flow Ledger Table (chalk — Slide 15) */}
      <section data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-10">
          <header className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow-label">Commercial Model</span>
              <span className="cc-tag cc-tag-accent">No revenue verified · all models proposed</span>
            </div>
            <h2 className="display-h1">
              <HeadlineText text="Seven ways value could flow." />
            </h2>
          </header>

          <div className="overflow-x-auto border-t-2 border-line-strong">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Seven proposed value-flow models, all unverified and pending pilot validation
              </caption>
              <thead>
                <tr className="border-b border-line-strong text-[13px] font-bold text-ink-muted">
                  <th scope="col" className="py-3.5 pr-6 w-12 tabular-nums">
                    #
                  </th>
                  <th scope="col" className="py-3.5 pr-6 min-w-[200px]">
                    Model
                  </th>
                  <th scope="col" className="py-3.5 pr-6">
                    Proposed mechanism
                  </th>
                  <th scope="col" className="py-3.5 text-right whitespace-nowrap">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PROPOSED_VALUE_MODELS.map((row, idx) => (
                  <tr key={row.model} className="align-top">
                    <td className="py-4 pr-6 text-[14px] font-bold text-ink-muted tabular-nums">
                      0{idx + 1}
                    </td>
                    <th scope="row" className="py-4 pr-6 text-[17px] font-extrabold text-ink whitespace-nowrap">
                      {row.model}
                    </th>
                    <td className="py-4 pr-6 text-[15px] leading-relaxed text-ink-muted max-w-[54ch]">
                      {row.description}
                    </td>
                    <td className="py-4 text-right whitespace-nowrap">
                      <span className="text-[13px] font-bold text-accent">Proposed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <blockquote className="cc-pull-quote">
            “Seven proposed models, none verified. The pilot exists to find out which ones hold.”
          </blockquote>
        </div>
      </section>

      {/* 5. Proof Grid (cobalt — Slide 17) */}
      <section data-theme="cobalt" className="cc-section">
        <div className="cc-container space-y-12">
          <header className="max-w-3xl space-y-4">
            <div className="eyebrow-label">Measurement · Pilot Evidence</div>
            <h2 className="display-h1">
              <HeadlineText text="What would prove it." />
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {PROOF_SIGNALS.map((signal, idx) => (
              <Reveal key={signal.title} delayMs={Math.min(idx * 45, 220)}>
                <div className="border-t-2 border-line-strong pt-5 space-y-2">
                  <h3 className="heading-card">{signal.title}</h3>
                  <p className="body-copy-sm text-ink-muted">{signal.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="small-copy max-w-2xl">
            Targets are set with pilot partners before launch. None are assumed here.
          </p>
        </div>
      </section>

      {/* 6. Secondary Path: Investor Relations (chalk, directly above ink footer) */}
      <section data-theme="chalk" className="cc-section-compact">
        <div className="cc-container">
          <div className="border-t border-b border-line-strong py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[13px] font-bold text-accent">
                <Building2 size={15} aria-hidden="true" />
                <span>Secondary Path</span>
              </div>
              <h2 className="heading-card">Investor Relations &amp; Information Requests</h2>
              <p className="body-copy-sm text-ink-muted">
                Looking for background documentation on College Company’s development roadmap and portfolio?
              </p>
            </div>
            <a
              href="/institutions/investors"
              onClick={(e) => handleLinkClick(e, '/institutions/investors')}
              className="cc-btn-secondary shrink-0"
            >
              <span>Investor Relations</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export const InvestorRelationsPage: React.FC<InstitutionsProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [roleType, setRoleType] = useState('Institutional Partner / Advisor');
  const [notes, setNotes] = useState('');
  const [privacyAgreed, setPrivacyAgreed] = useState(false); // Never pre-checked!
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !organization.trim() || !email.trim()) {
      setErrorMsg('Please enter your name, organization, and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address (for example, name@organization.com).');
      return;
    }
    if (!privacyAgreed) {
      setErrorMsg('Please confirm the acknowledgment box before submitting your request.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/request-information', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          organization: organization.trim(),
          email: email.trim(),
          roleType,
          notes: notes.trim(),
          acknowledged: privacyAgreed,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrorMsg(data.error || 'Could not process your request right now. Please try again.');
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg('Network issue submitting request. Please try again or email info@college.company.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header Band (ink) */}
      <section data-theme="ink" className="cc-section-compact border-b border-line">
        <div className="cc-container">
          <div className="max-w-4xl space-y-8">
            <SiteBreadcrumbs
              items={[
                { label: 'For Institutions & Partners', href: '/institutions' },
                { label: 'Investor Relations' },
              ]}
              onNavigate={onNavigate}
            />

            <header className="space-y-4">
              <div className="eyebrow-label">Investor Relations</div>
              <h1 className="display-h1">
                <HeadlineText text="Request Information" />
              </h1>
              <p className="body-copy text-ink-muted">
                College Company maintains a portfolio of college-focused properties and domains in development. Use the form below to request an overview conversation with founder Kevin Mitchell. Submitting this form is an informational inquiry only and does not constitute an offer to sell or a solicitation of an offer to buy any securities.
              </p>
            </header>
          </div>
        </div>
      </section>

      {/* Form Band (chalk, directly above ink footer) */}
      <section data-theme="chalk" className="cc-section">
        <div className="cc-container">
          <div className="max-w-4xl space-y-10">
          <div className="border-t-2 border-line-strong pt-8">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border-l-[3px] border-rule pl-6 py-4 space-y-4"
              >
                <div className="flex items-center gap-2.5 heading-card">
                  <CheckCircle2 size={22} aria-hidden="true" className="text-accent" />
                  <span>Information request received</span>
                </div>
                <p className="body-copy-sm text-ink">
                  Thank you, {name}. Your request from <strong>{organization}</strong> has been received, and a confirmation email note has been queued for <strong className="text-accent">{email}</strong>. Kevin Mitchell will follow up directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setOrganization('');
                    setEmail('');
                    setNotes('');
                    setPrivacyAgreed(false);
                  }}
                  className="cc-btn-secondary"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {errorMsg && (
                  <div
                    role="alert"
                    className="border-l-[3px] border-brand-tangerine bg-surface-raised p-4 text-[15px] text-ink flex items-start gap-3"
                  >
                    <AlertCircle size={18} aria-hidden="true" className="shrink-0 mt-0.5 text-dot" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="req-info-name" className="block text-[14px] font-bold text-ink mb-2">
                    Full Name *
                  </label>
                  <input
                    id="req-info-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="cc-input"
                  />
                </div>

                <div>
                  <label htmlFor="req-info-org" className="block text-[14px] font-bold text-ink mb-2">
                    Organization or Firm *
                  </label>
                  <input
                    id="req-info-org"
                    name="organization"
                    type="text"
                    required
                    autoComplete="organization"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization, school, or family office"
                    className="cc-input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="req-info-email" className="block text-[14px] font-bold text-ink mb-2">
                      Email Address *
                    </label>
                    <input
                      id="req-info-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organization.com"
                      className="cc-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="req-info-role" className="block text-[14px] font-bold text-ink mb-2">
                      Inquiry Context
                    </label>
                    <select
                      id="req-info-role"
                      name="roleType"
                      value={roleType}
                      onChange={(e) => setRoleType(e.target.value)}
                      className="cc-input"
                    >
                      <option value="Institutional Partner / Advisor">Institutional Partner / Advisor</option>
                      <option value="Strategic Corporate Partner">Strategic Corporate Partner</option>
                      <option value="University / Campus Leadership">University / Campus Leadership</option>
                      <option value="General Background Request">General Background Request</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="req-info-notes" className="block text-[14px] font-bold text-ink mb-2">
                    Questions or Topics of Interest (Optional)
                  </label>
                  <textarea
                    id="req-info-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share which programs or partnership questions you would like to discuss..."
                    className="cc-input"
                  />
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-3 cursor-pointer text-[15px] text-ink">
                    <input
                      id="req-info-ack"
                      type="checkbox"
                      checked={privacyAgreed}
                      onChange={(e) => setPrivacyAgreed(e.target.checked)}
                      className="mt-1 h-5 w-5 accent-[#FF5A2C] shrink-0 rounded-none"
                    />
                    <span className="leading-relaxed">
                      I understand this is an informational inquiry only (not a securities offering) and consent to College Company contacting me at the email provided.
                    </span>
                  </label>
                </div>

                <button type="submit" disabled={isSubmitting} className="cc-btn-primary">
                  {isSubmitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                      <span>Sending Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Request Information</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="border-t border-line pt-6 flex items-center gap-3 text-[15px] text-ink-muted">
            <ShieldCheck size={17} aria-hidden="true" className="text-accent shrink-0" />
            <span>
              Direct inquiries can also be emailed to{' '}
              <a href="mailto:info@college.company" className="cc-link font-semibold">
                info@college.company
              </a>
              .
            </span>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};
