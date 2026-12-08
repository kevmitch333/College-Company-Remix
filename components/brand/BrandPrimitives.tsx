import React, { useEffect, useRef, useState } from 'react';

export type BrandTheme = 'ink' | 'chalk' | 'cobalt';

/**
 * Exact approved College.Company open-ring mark SVG.
 * Never closed, rotated, outlined, or redrawn.
 * Minimum 16px; always inherits currentColor for the ring and var(--dot) for the dot.
 */
export const BrandMark: React.FC<{
  size?: number | string;
  decorative?: boolean;
  className?: string;
  dotColor?: string;
}> = ({ size = 32, decorative = true, className = '', dotColor }) => (
  <svg
    viewBox="6.5 6.5 87.5 87"
    width={size}
    height={size}
    aria-hidden={decorative ? true : undefined}
    role={decorative ? undefined : 'img'}
    aria-label={decorative ? undefined : 'College.Company'}
    className={`shrink-0 block ${className}`}
  >
    <path
      d="M74 26A34 34 0 1 0 74 74"
      fill="none"
      stroke="currentColor"
      strokeWidth="11"
      strokeLinecap="round"
    />
    <circle cx="82" cy="50" r="8" fill={dotColor || 'var(--dot, #FF5A2C)'} />
  </svg>
);

/**
 * Header lockup: mark at 1.6em, 0.5em gap, then "College.Company" in Inter 700, all in var(--text).
 * Clear space maintained by surrounding anchor padding (>= dot diameter on every side).
 */
export const HeaderLockup: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`inline-flex items-center gap-[0.5em] font-sans font-bold text-ink select-none whitespace-nowrap leading-none tracking-[-0.02em] ${className}`}
  >
    <BrandMark size="1.6em" decorative />
    <span>College.Company</span>
  </span>
);

/**
 * Live-text wordmark for hero, closing section, and footer.
 * Always pairs Tinos italic "College" + var(--dot) "." + Inter 800 "Company".
 */
export const Wordmark: React.FC<{ className?: string; dotColor?: string }> = ({
  className = '',
  dotColor,
}) => (
  <span className={`wordmark text-ink ${className}`}>
    <i className="wordmark-italic">College</i>
    <span className={dotColor ? undefined : 'text-dot'} style={dotColor ? { color: dotColor } : undefined}>
      .
    </span>
    Company
  </span>
);

/**
 * Signal full stop at the end of headlines: tangerine on ink & chalk, ink on cobalt.
 */
export const SignalDot: React.FC<{ char?: string }> = ({ char = '.' }) => (
  <span className="text-dot">{char}</span>
);

/**
 * Renders text ensuring a single trailing period uses var(--dot).
 */
export const HeadlineText: React.FC<{ text: string }> = ({ text }) => {
  const trimmed = text.trim();
  if (trimmed.endsWith('.')) {
    return (
      <>
        {trimmed.slice(0, -1)}
        <SignalDot />
      </>
    );
  }
  if (trimmed.endsWith('?')) {
    return (
      <>
        {trimmed.slice(0, -1)}
        <SignalDot char="?" />
      </>
    );
  }
  return (
    <>
      {trimmed}
      <SignalDot />
    </>
  );
};

/**
 * Fixed 3px tangerine scroll progress bar along the very top of the viewport.
 */
export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / scrollable));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-brand-tangerine origin-left will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

/**
 * Lightweight IntersectionObserver hook honoring prefers-reduced-motion.
 */
export function useInViewOnce(threshold = 0.14): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    // Safety fallback so content is never permanently hidden in tall/headless viewports
    const fallbackTimer = window.setTimeout(() => setVisible(true), 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [threshold, visible]);

  return [ref, visible];
}

/**
 * Scroll-reveal container: rises 24px and fades in over 1s with cubic-bezier(.2,.7,.1,1).
 */
export const Reveal: React.FC<{
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}> = ({ children, delayMs = 0, className = '' }) => {
  const [ref, visible] = useInViewOnce(0.08);
  return (
    <div
      ref={ref}
      className={`cc-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delayMs}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
};

/**
 * Constituent list in Tinos italic, separated by " · " with var(--dot) dots.
 */
const CONSTITUENTS = [
  'Students',
  'Universities',
  'Alumni',
  'Educators',
  'Brands',
  'Industry',
] as const;

export const ConstituentList: React.FC<{ className?: string }> = ({ className = '' }) => (
  <p
    aria-label={CONSTITUENTS.join(', ')}
    className={`font-serif italic text-[clamp(18px,2.1vw,28px)] leading-[1.35] text-ink flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}
  >
    {CONSTITUENTS.map((label, idx) => (
      <React.Fragment key={label}>
        <span>{label}</span>
        {idx < CONSTITUENTS.length - 1 && (
          <span aria-hidden="true" className="text-dot font-sans not-italic font-extrabold">
            ·
          </span>
        )}
      </React.Fragment>
    ))}
  </p>
);

/**
 * Slide 7 Strike List: three "Not a ___." lines at 40% opacity struck through
 * by a 5px var(--rule) line drawing left-to-right over 0.7s, followed by positive statement.
 */
export const StrikeList: React.FC<{
  lines?: string[];
  statement?: string;
}> = ({
  lines = ['Not a league.', 'Not a course.', 'Not an agency.'],
  statement = 'The connective layer.',
}) => {
  const [ref, visible] = useInViewOnce(0.2);

  return (
    <div ref={ref} className={`space-y-6 ${visible ? 'is-visible' : ''}`}>
      <div className="space-y-1 sm:space-y-2">
        {lines.map((line, idx) => (
          <div key={line} className="block">
            <span className="relative inline-block font-sans font-extrabold text-[clamp(38px,6.8vw,96px)] leading-[0.98] tracking-[-0.04em] text-ink/40 select-none">
              {line}
              <span
                aria-hidden="true"
                className="cc-strike-line absolute left-[-0.04em] right-[-0.04em] top-[53%] h-[5px] bg-rule -translate-y-1/2"
                style={{ '--strike-delay': `${idx * 180}ms` } as React.CSSProperties}
              />
            </span>
          </div>
        ))}
      </div>

      <h2 className="display-hero pt-2">
        <HeadlineText text={statement} />
      </h2>
    </div>
  );
};

/**
 * Minimal geometric line drawings matching Slides 9–13 of the approved brand deck.
 * Each draws in over ~2s via stroke-dashoffset with exactly one tangerine element.
 */
export const PillarGeometricGraphic: React.FC<{
  kind: 'create' | 'compete' | 'fly' | 'think' | 'build';
  className?: string;
}> = ({ kind, className = '' }) => {
  const [ref, visible] = useInViewOnce(0.18);

  if (kind === 'create') {
    const barHeights = [68, 52, 74, 44, 62, 48, 56, 78, 52, 40, 62, 70];
    return (
      <div ref={ref} className={`${visible ? 'is-visible' : ''} ${className}`}>
        <svg viewBox="0 0 420 96" className="w-full max-w-[460px] h-auto" aria-hidden="true">
          {barHeights.map((h, i) => (
            <line
              key={i}
              x1={8 + i * 16}
              y1={88}
              x2={8 + i * 16}
              y2={88 - h}
              stroke="currentColor"
              strokeWidth="8"
              className="cc-draw-path"
              style={
                {
                  '--path-len': 90,
                  '--draw-delay': `${i * 75}ms`,
                } as React.CSSProperties
              }
            />
          ))}
          <rect
            x="216"
            y="14"
            width="58"
            height="74"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="cc-draw-path"
            style={{ '--path-len': 280, '--draw-delay': '300ms' } as React.CSSProperties}
          />
          <rect
            x="286"
            y="14"
            width="58"
            height="74"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="cc-draw-path"
            style={{ '--path-len': 280, '--draw-delay': '450ms' } as React.CSSProperties}
          />
          <rect
            x="356"
            y="14"
            width="58"
            height="74"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="cc-draw-path"
            style={{ '--path-len': 280, '--draw-delay': '600ms' } as React.CSSProperties}
          />
          <circle cx="385" cy="51" r="10" fill="#FF5A2C" />
        </svg>
      </div>
    );
  }

  if (kind === 'compete') {
    return (
      <div ref={ref} className={`${visible ? 'is-visible' : ''} ${className}`}>
        <svg viewBox="0 0 420 132" className="w-full max-w-[460px] h-auto" aria-hidden="true">
          <path
            d="M4 16 H66 V82 H4 M4 72 H66 M66 49 H178 V88 H242 V49 H354 M416 16 H354 V82 H416"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="cc-draw-path"
            style={{ '--path-len': 920 } as React.CSSProperties}
          />
          <circle cx="210" cy="88" r="10" fill="#FF5A2C" />
          <text
            x="4"
            y="120"
            fill="currentColor"
            fontSize="14"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            Students
          </text>
          <text
            x="210"
            y="120"
            textAnchor="middle"
            fill="currentColor"
            fontSize="15"
            fontStyle="italic"
            fontFamily="Tinos, serif"
          >
            one final
          </text>
          <text
            x="416"
            y="120"
            textAnchor="end"
            fill="var(--accent)"
            fontSize="14"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            Alumni
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'fly') {
    return (
      <div ref={ref} className={`${visible ? 'is-visible' : ''} ${className}`}>
        <svg viewBox="0 0 420 148" className="w-full max-w-[460px] h-auto" aria-hidden="true">
          <rect
            x="32"
            y="50"
            width="62"
            height="62"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            opacity="0.9"
          />
          <rect
            x="154"
            y="24"
            width="48"
            height="48"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.65"
          />
          <rect
            x="252"
            y="76"
            width="38"
            height="38"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            opacity="0.5"
          />
          <rect
            x="338"
            y="38"
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <path
            d="M4 134 C 34 138, 42 92, 64 81 C 110 64, 152 40, 178 46 C 216 54, 240 96, 272 95 C 314 94, 336 60, 416 14"
            fill="none"
            stroke="#FF5A2C"
            strokeWidth="3"
            strokeLinecap="round"
            className="cc-draw-path"
            style={{ '--path-len': 560 } as React.CSSProperties}
          />
        </svg>
      </div>
    );
  }

  if (kind === 'think') {
    const cols = 8;
    const rows = 4;
    const nodes: Array<{ x: number; y: number; key: string; isHub?: boolean }> = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = 20 + c * 52 + (r % 2 === 1 ? 26 : 0);
        const y = 16 + r * 36;
        nodes.push({ x, y, key: `${r}-${c}`, isHub: r === 2 && c === 3 });
      }
    }
    return (
      <div ref={ref} className={`${visible ? 'is-visible' : ''} ${className}`}>
        <svg viewBox="0 0 436 142" className="w-full max-w-[460px] h-auto" aria-hidden="true">
          {nodes.map((n, i) =>
            nodes.slice(i + 1).map((m) => {
              const d = Math.hypot(n.x - m.x, n.y - m.y);
              if (d > 58) return null;
              return (
                <line
                  key={`${n.key}-${m.key}`}
                  x1={n.x}
                  y1={n.y}
                  x2={m.x}
                  y2={m.y}
                  stroke="currentColor"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                />
              );
            })
          )}
          {nodes.map((n) => (
            <circle
              key={n.key}
              cx={n.x}
              cy={n.y}
              r={n.isHub ? 8 : 3.5}
              fill={n.isHub ? '#FF5A2C' : 'currentColor'}
            />
          ))}
        </svg>
      </div>
    );
  }

  // 'build'
  return (
    <div ref={ref} className={`${visible ? 'is-visible' : ''} ${className}`}>
      <svg viewBox="0 0 420 116" className="w-full max-w-[460px] h-auto" aria-hidden="true">
        <defs>
          <pattern id="cc-build-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="84" fill="url(#cc-build-grid)" />
        <rect x="12" y="20" width="104" height="44" fill="var(--surface)" stroke="currentColor" strokeWidth="2" />
        <text x="64" y="47" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
          Brief
        </text>
        <line
          x1="118"
          y1="42"
          x2="156"
          y2="42"
          stroke="#FF5A2C"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        <rect x="158" y="20" width="104" height="44" fill="var(--surface)" stroke="var(--accent)" strokeWidth="2" />
        <text x="210" y="47" textAnchor="middle" fill="var(--accent)" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
          Team
        </text>
        <line
          x1="264"
          y1="42"
          x2="302"
          y2="42"
          stroke="#FF5A2C"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        <rect x="304" y="20" width="104" height="44" fill="currentColor" />
        <text x="356" y="47" textAnchor="middle" fill="var(--surface)" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">
          Outcome
        </text>
        <text x="12" y="108" fill="var(--text-muted)" fontSize="13" fontStyle="italic" fontFamily="Tinos, serif">
          industry problem → student cohort → result the partner can see
        </text>
      </svg>
    </div>
  );
};

/**
 * Slide 19 Signature Moment: the tangerine dot leaves the open ring and scatters
 * into a small network of chalk (and accent tangerine) dots.
 */
const SCATTER_DOTS: Array<{
  cx: number;
  cy: number;
  r: number;
  tangerine?: boolean;
  delay: number;
}> = [
  { cx: 192, cy: 76, r: 3.6, delay: 120 },
  { cx: 204, cy: 102, r: 2.5, delay: 180 },
  { cx: 196, cy: 118, r: 2.8, tangerine: true, delay: 220 },
  { cx: 214, cy: 62, r: 2.6, delay: 200 },
  { cx: 224, cy: 84, r: 3.8, delay: 260 },
  { cx: 218, cy: 132, r: 2.2, delay: 300 },
  { cx: 236, cy: 112, r: 4.5, delay: 340 },
  { cx: 242, cy: 72, r: 2.4, tangerine: true, delay: 290 },
  { cx: 252, cy: 96, r: 3.2, delay: 370 },
  { cx: 248, cy: 128, r: 4.2, tangerine: true, delay: 420 },
  { cx: 262, cy: 52, r: 2.1, delay: 360 },
  { cx: 268, cy: 108, r: 2.6, delay: 440 },
  { cx: 274, cy: 80, r: 4.0, tangerine: true, delay: 490 },
  { cx: 282, cy: 124, r: 3.1, delay: 520 },
  { cx: 288, cy: 64, r: 2.4, delay: 460 },
  { cx: 296, cy: 96, r: 4.1, delay: 550 },
  { cx: 308, cy: 108, r: 2.6, tangerine: true, delay: 600 },
  { cx: 304, cy: 142, r: 2.5, delay: 630 },
  { cx: 232, cy: 156, r: 3.0, delay: 500 },
  { cx: 258, cy: 168, r: 2.8, delay: 580 },
  { cx: 276, cy: 150, r: 2.1, tangerine: true, delay: 560 },
  { cx: 208, cy: 148, r: 2.5, delay: 410 },
  { cx: 272, cy: 36, r: 1.9, delay: 480 },
  { cx: 292, cy: 44, r: 2.2, delay: 530 },
  { cx: 318, cy: 76, r: 2.2, delay: 640 },
];

export const ClosingScatterSignature: React.FC = () => {
  const [ref, visible] = useInViewOnce(0.2);

  return (
    <div ref={ref} className={`flex flex-col items-center text-center gap-8 ${visible ? 'is-visible' : ''}`}>
      <svg
        viewBox="0 0 340 200"
        className="w-[260px] sm:w-[320px] h-auto text-ink"
        aria-hidden="true"
      >
        <g transform="translate(26 24) scale(1.52)">
          <path
            d="M74 26A34 34 0 1 0 74 74"
            fill="none"
            stroke="currentColor"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="82" cy="50" r="8" fill="#FF5A2C" />
        </g>

        {SCATTER_DOTS.map((d, idx) => (
          <circle
            key={idx}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            fill={d.tangerine ? '#FF5A2C' : '#F3EFE6'}
            className="cc-scatter-dot"
            style={
              {
                '--dx-start': `${150 - d.cx}px`,
                '--dy-start': `${100 - d.cy}px`,
                '--dot-delay': `${d.delay}ms`,
              } as React.CSSProperties
            }
          />
        ))}
      </svg>

      <div className="space-y-3">
        <p className="voice-md text-ink">College is more than a campus.</p>
        <div className="text-[clamp(36px,6vw,72px)] leading-none">
          <Wordmark />
        </div>
      </div>

      <p className="small-copy max-w-lg text-center">
        Development preview — programs, data, and commercial terms are illustrative and subject to verification. All unlaunched initiatives are proposed and pending validation.
      </p>
    </div>
  );
};
