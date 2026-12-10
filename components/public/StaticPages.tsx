import React, { useState } from 'react';
import {
  ArrowRight,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  User,
} from 'lucide-react';
import { SiteBreadcrumbs } from './SiteBreadcrumbs';
import { DOOR_META, DoorKey } from '../../src/data/programs';
import { HeadlineText, Reveal } from '../brand/BrandPrimitives';

interface StaticPageProps {
  onNavigate: (path: string) => void;
}

const GAP_ROWS = [
  { institutional: 'Departments', student: 'Projects' },
  { institutional: 'Semesters', student: 'Feeds that never pause' },
  { institutional: 'Varsity seasons', student: 'Competition all year' },
  { institutional: 'Graduation', student: 'Networks that never graduate' },
] as const;

export const AboutPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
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
          <SiteBreadcrumbs items={[{ label: 'About' }]} onNavigate={onNavigate} />

          <header className="space-y-5 max-w-4xl">
            <div className="eyebrow-label">About College Company</div>
            <h1 className="display-h1">
              <HeadlineText text="The alternative institution for the general collegiate population." />
            </h1>
            <p className="body-copy text-ink-muted">
              College Company is building specialized micro-courses for job readiness and entrepreneurship, competitions beyond varsity sports, and compliant ways for college students to earn while they learn.
            </p>
          </header>
        </div>
      </section>

      {/* 2. The Gap + Four-Door Model Overview (chalk) */}
      <section data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-20">
          {/* Slide 3 — The Gap (US spelling) */}
          <div className="space-y-10">
            <Reveal>
              <div className="space-y-2 max-w-4xl">
                <div className="eyebrow-label">The gap</div>
                <h2 className="display-h1">
                  Institutions are organized one way<span className="text-dot">.</span>
                </h2>
                <p className="voice-lg text-accent">Students live another.</p>
              </div>
            </Reveal>

            <div className="border-t-2 border-line-strong divide-y divide-line">
              {GAP_ROWS.map((row) => (
                <div
                  key={row.institutional}
                  className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-10 items-baseline"
                >
                  <div className="text-[20px] sm:text-[24px] font-bold text-ink-muted">
                    {row.institutional}
                  </div>
                  <div className="voice-md text-ink">{row.student}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Four-Door Model Overview */}
          <div className="space-y-8">
            <h2 className="heading-h2">
              <HeadlineText text="How Our Four Doors Work Together" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {(['learn', 'compete', 'earn', 'trust'] as DoorKey[]).map((key, idx) => {
                const door = DOOR_META[key];
                return (
                  <Reveal key={key} delayMs={idx * 60}>
                    <a
                      href={door.path}
                      onClick={(e) => handleLinkClick(e, door.path)}
                      className="block h-full border-t-2 border-line-strong pt-6 space-y-3 group"
                    >
                      <div className="text-[13px] font-bold text-accent">{door.eyebrow}</div>
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="heading-card group-hover:text-accent transition-colors">
                          {door.label}
                        </h3>
                        <ArrowRight
                          size={18}
                          aria-hidden="true"
                          className="text-accent transition-transform group-hover:translate-x-1 shrink-0"
                        />
                      </div>
                      <p className="body-copy-sm text-ink-muted">{door.description}</p>
                    </a>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Leadership & Location (cobalt, directly above ink footer) */}
      <section data-theme="cobalt" className="cc-section">
        <div className="cc-container">
          <Reveal>
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 eyebrow-label">
                <User size={16} aria-hidden="true" />
                <span>Leadership &amp; Location</span>
              </div>
              <h2 className="display-h1">
                <HeadlineText text="Founded and led by Kevin Mitchell" />
              </h2>
              <p className="body-copy text-ink font-medium">
                College Company is a brand of College Esports Brands, a Massachusetts business founded by Kevin Mitchell.
              </p>
              <p className="body-copy text-ink">
                Kevin Mitchell is a media and entertainment executive and educator specializing in immersive experiences, based in the Boston area, Massachusetts. Through College Company, he is uniting practical creator workforce training, open club competitions, and transparent NIL &amp; FTC education so everyday students and their families have clear tools to grow safely.
              </p>
              <p className="body-copy-sm text-ink-muted">
                College Company currently holds a portfolio of college-focused properties and domains in development, including College Creator Academy, NIL Money 101, College Esports Expo (CEX), College Drone Racing League (CDRL), College Racing League (CRL), NIL Brand Match, NIL Compliance Pro, and PlayerNIL.org.
              </p>
              <div className="pt-3">
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="cc-btn-primary"
                >
                  <span>Contact Kevin Mitchell</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export const ContactPage: React.FC<StaticPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [audience, setAudience] = useState('Student or Parent');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2 || !email.trim()) {
      setErrorMsg('Please fill out your full name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please provide a valid email address (for example, name@school.edu).');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please include a short message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          audience,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrorMsg(
          data.error || 'Unable to send your message right now. Please email info@college.company directly.'
        );
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg('Network error sending your message. You can always write directly to info@college.company.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header Band (ink) */}
      <section data-theme="ink" className="cc-section-compact border-b border-line">
        <div className="cc-container space-y-8">
          <SiteBreadcrumbs items={[{ label: 'Contact' }]} onNavigate={onNavigate} />

          <header className="space-y-4 max-w-3xl">
            <div className="eyebrow-label">Direct Contact</div>
            <h1 className="display-h1">
              <HeadlineText text="Contact College Company" />
            </h1>
            <p className="body-copy text-ink-muted">
              Questions from students, parents, campus clubs, educators, or brand sponsors are always welcome — no account required.
            </p>
          </header>
        </div>
      </section>

      {/* Contact Details + Form Band (chalk, directly above ink footer) */}
      <section data-theme="chalk" className="cc-section">
        <div className="cc-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Direct Contact Details */}
            <aside className="lg:col-span-4 border-t-2 border-line-strong divide-y divide-line">
              <div className="py-5 flex items-start gap-3">
                <Mail size={19} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                <div>
                  <div className="text-[13px] font-bold text-ink-muted">Email</div>
                  <a
                    href="mailto:info@college.company"
                    className="cc-link text-[17px] font-bold break-all"
                  >
                    info@college.company
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3">
                <MapPin size={19} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                <div>
                  <div className="text-[13px] font-bold text-ink-muted">Location</div>
                  <div className="text-[17px] font-semibold text-ink">Boston, Massachusetts</div>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3">
                <User size={19} aria-hidden="true" className="text-accent shrink-0 mt-1" />
                <div>
                  <div className="text-[13px] font-bold text-ink-muted">Founder</div>
                  <div className="text-[17px] font-semibold text-ink">Kevin Mitchell</div>
                </div>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="lg:col-span-8 border-t-2 border-line-strong pt-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border-l-[3px] border-rule pl-6 py-4 space-y-4"
                >
                  <div className="flex items-center gap-2.5 heading-card">
                    <CheckCircle2 size={22} aria-hidden="true" className="text-accent" />
                    <span>Message sent</span>
                  </div>
                  <p className="body-copy-sm text-ink">
                    Thank you, {name}. Your message has been received and a confirmation receipt is directed to{' '}
                    <strong className="text-accent">{email}</strong>. Kevin Mitchell will reply to your inquiry.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="cc-btn-secondary"
                  >
                    Send another message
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-[14px] font-bold text-ink mb-2">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="cc-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[14px] font-bold text-ink mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="cc-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-audience" className="block text-[14px] font-bold text-ink mb-2">
                        I am a...
                      </label>
                      <select
                        id="contact-audience"
                        name="audience"
                        value={audience}
                        onChange={(e) => setAudience(e.target.value)}
                        className="cc-input"
                      >
                        <option value="Student or Parent">Student or Parent / Guardian</option>
                        <option value="School or Campus Organization">School, Club, or Educator</option>
                        <option value="Brand or Sponsor">Brand or Local Sponsor</option>
                        <option value="Partner or Advisor">Partner or Advisor</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-[14px] font-bold text-ink mb-2">
                        Subject (Optional)
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. College Creator Academy cohort"
                        className="cc-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[14px] font-bold text-ink mb-2">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help?"
                      className="cc-input"
                    />
                  </div>

                  <button type="submit" disabled={submitting} className="cc-btn-primary">
                    {submitting ? (
                      <>
                        <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const PrivacyPage: React.FC<StaticPageProps> = ({ onNavigate }) => (
  <div>
    <section data-theme="ink" className="cc-section-compact border-b border-line">
      <div className="cc-container">
        <div className="max-w-4xl space-y-6">
          <SiteBreadcrumbs items={[{ label: 'Privacy Policy' }]} onNavigate={onNavigate} />
          <div className="space-y-3">
            <div className="eyebrow-label">Legal · Privacy</div>
            <h1 className="display-h1">
              <HeadlineText text="Privacy Policy" />
            </h1>
            <p className="small-copy">
              Last updated: October 2026 · College Company (Boston, Massachusetts)
            </p>
          </div>
        </div>
      </div>
    </section>

    <section data-theme="chalk" className="cc-section">
      <div className="cc-container">
        <div className="max-w-[62ch] divide-y divide-line border-t-2 border-line-strong">
          <div className="py-7 space-y-3">
            <h2 className="heading-card">1. Information You Choose to Share</h2>
            <p className="body-copy-sm text-ink">
              You do not need an account to read any public page, guide, or program description on college.company. When you submit a newsletter signup, contact message, brand inquiry, or information request, we collect only the name, email address, organization, and message details you provide.
            </p>
          </div>

          <div className="py-7 space-y-3">
            <h2 className="heading-card">2. How We Use Submitted Information</h2>
            <p className="body-copy-sm text-ink">
              We use submitted contact details solely to reply to your questions, share requested program updates, or coordinate campus and brand pilot discussions. We do not sell student, parent, or partner email addresses to third-party data brokers.
            </p>
          </div>

          <div className="py-7 space-y-3">
            <h2 className="heading-card">3. Your Choices &amp; Contact</h2>
            <p className="body-copy-sm text-ink">
              You can ask to review, update, or delete any inquiry or newsletter preference you submitted at any time by writing to{' '}
              <a href="mailto:info@college.company" className="cc-link font-semibold">
                info@college.company
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export const TermsPage: React.FC<StaticPageProps> = ({ onNavigate }) => (
  <div>
    <section data-theme="ink" className="cc-section-compact border-b border-line">
      <div className="cc-container">
        <div className="max-w-4xl space-y-6">
          <SiteBreadcrumbs items={[{ label: 'Terms of Use' }]} onNavigate={onNavigate} />
          <div className="space-y-3">
            <div className="eyebrow-label">Legal · Terms</div>
            <h1 className="display-h1">
              <HeadlineText text="Terms of Use" />
            </h1>
            <p className="small-copy">
              Last updated: October 2026 · College Company (Boston, Massachusetts)
            </p>
          </div>
        </div>
      </div>
    </section>

    <section data-theme="chalk" className="cc-section">
      <div className="cc-container">
        <div className="max-w-4xl space-y-10">
          <div className="border-l-[3px] border-rule pl-5 py-2 flex items-start gap-3 max-w-[62ch]">
            <ShieldCheck size={20} aria-hidden="true" className="text-accent shrink-0 mt-0.5" />
            <p className="body-copy-sm text-ink">
              <strong>Development preview:</strong> Development preview — programs, data, and commercial terms are illustrative and subject to verification.
            </p>
          </div>

          <div className="max-w-[62ch] divide-y divide-line border-t-2 border-line-strong">
            <div className="py-7 space-y-3">
              <h2 className="heading-card">1. Educational Content — Not Legal, Tax, or Financial Advice</h2>
              <p className="body-copy-sm text-ink">
                Materials on NIL Money 101, NIL Compliance Pro, PlayerNIL.org, and the Research Wire are provided strictly for educational and informational purposes. They do not constitute personalized tax, legal, immigration, or financial aid advice. Always verify individual obligations with a qualified CPA, licensed attorney, your campus compliance or financial aid office, or a designated school official (DSO).
              </p>
            </div>

            <div className="py-7 space-y-3">
              <h2 className="heading-card">2. No Securities Offering</h2>
              <p className="body-copy-sm text-ink">
                Nothing on college.company, including the Investor Relations information-request form, constitutes an offer to sell or a solicitation of an offer to buy any securities in any jurisdiction.
              </p>
            </div>

            <div className="py-7 space-y-3">
              <h2 className="heading-card">3. Contact</h2>
              <p className="body-copy-sm text-ink">
                Questions about these terms may be sent to Kevin Mitchell at{' '}
                <a href="mailto:info@college.company" className="cc-link font-semibold">
                  info@college.company
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);
