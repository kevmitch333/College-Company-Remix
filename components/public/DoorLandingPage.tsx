import React from 'react';
import { ArrowRight, ShieldCheck, Users } from 'lucide-react';
import { DOOR_META, DoorKey, getProgramsByDoor } from '../../src/data/programs';
import { SiteBreadcrumbs, ProgramStatusBadge } from './SiteBreadcrumbs';
import { BrandTheme, HeadlineText, Reveal } from '../brand/BrandPrimitives';

interface DoorLandingPageProps {
  door: DoorKey;
  onNavigate: (path: string) => void;
}

export const DoorLandingPage: React.FC<DoorLandingPageProps> = ({ door, onNavigate }) => {
  const meta = DOOR_META[door];
  const programs = getProgramsByDoor(door);
  const heroTheme: BrandTheme = door === 'learn' || door === 'earn' ? 'cobalt' : 'ink';

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  const primaryCta =
    door === 'learn'
      ? { label: 'Explore College Creator Academy', href: '/learn/college-creator-academy' }
      : door === 'compete'
      ? { label: 'Explore College Esports Expo (CEX)', href: '/compete/college-esports-expo' }
      : door === 'earn'
      ? { label: 'Open Placement Desk & Brand Inquiry', href: '/earn/nil-brand-match' }
      : { label: 'Explore PlayerNIL.org Guides', href: '/trust/player-nil' };

  return (
    <div>
      {/* Door Header Band */}
      <section data-theme={heroTheme} className="cc-section-compact border-b border-line">
        <div className="cc-container space-y-8">
          <SiteBreadcrumbs items={[{ label: meta.label }]} onNavigate={onNavigate} />

          <header className="max-w-4xl space-y-5">
            <div className="eyebrow-label">{meta.eyebrow}</div>
            <h1 className="display-h1">
              <HeadlineText text={meta.headline} />
            </h1>
            <p className="body-copy text-ink-muted">{meta.description}</p>

            <div className="pt-3">
              <a
                href={primaryCta.href}
                onClick={(e) => handleLinkClick(e, primaryCta.href)}
                className="cc-btn-primary"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </header>
        </div>
      </section>

      {/* Programs & Callouts Band (always chalk above the ink footer) */}
      <section data-theme="chalk" className="cc-section">
        <div className="cc-container space-y-14">
          {/* Special Visible Callouts per Door */}
          {door === 'learn' && (
            <Reveal>
              <div className="border-t border-b border-line-strong py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl border-l-[3px] border-rule pl-5">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                    <Users size={16} aria-hidden="true" />
                    <span>For Parents &amp; Guardians</span>
                  </div>
                  <p className="body-copy-sm text-ink">
                    Evaluating creator or NIL opportunities with your student? Read our plain-English tax and safety guides directly — no account required.
                  </p>
                </div>
                <div className="shrink-0">
                  <a
                    href="/learn/for-parents"
                    onClick={(e) => handleLinkClick(e, '/learn/for-parents')}
                    className="cc-btn-secondary"
                  >
                    <span>Open Parent Guide</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          )}

          {door === 'earn' && (
            <Reveal>
              <div className="border-t border-b border-line-strong py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl border-l-[3px] border-rule pl-5">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span>Student-First Charter &amp; Trust</span>
                  </div>
                  <p className="body-copy-sm text-ink">
                    Brands pay a clearly disclosed fee; students and learners pay zero commission. Every campaign pairs directly with our compliance and tax rules.
                  </p>
                </div>
                <div className="shrink-0">
                  <a
                    href="/trust"
                    onClick={(e) => handleLinkClick(e, '/trust')}
                    className="cc-btn-secondary"
                  >
                    <span>Read Trust &amp; Compliance Rules</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          )}

          {/* Hairline-Divided Program Grid (square images, zero shadows) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {programs.map((program, idx) => (
              <Reveal key={program.id} delayMs={Math.min(idx * 70, 280)}>
                <article className="h-full border-t-2 border-line-strong pt-6 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="aspect-[16/9] w-full bg-surface-raised overflow-hidden border border-line">
                      <img
                        src={program.image}
                        alt={program.imageAlt}
                        loading="lazy"
                        width={640}
                        height={360}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-[13px] font-bold text-accent">
                        {program.doorLabel}
                        {program.badge ? ` · ${program.badge}` : ''}
                        {program.flagship ? ' · Flagship' : ''}
                      </span>
                      <ProgramStatusBadge status={program.status} />
                    </div>

                    <h2 className="heading-card">{program.name}</h2>

                    <p className="body-copy-sm text-ink-muted">{program.oneLine}</p>
                  </div>

                  <div className="pt-4 border-t border-line">
                    <a
                      href={program.path}
                      onClick={(e) => handleLinkClick(e, program.path)}
                      className="inline-flex items-center justify-between w-full min-h-[44px] font-semibold text-[15px] text-ink hover:text-accent transition-colors group"
                    >
                      <span>View Program Details</span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="text-accent transition-transform group-hover:translate-x-1"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Cross-Door Next Step */}
          <div className="pt-10 border-t border-line-strong flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="voice-quote text-ink">
                Have a question for a school cohort, campus club, parent, or brand campaign?
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="cc-btn-secondary shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
