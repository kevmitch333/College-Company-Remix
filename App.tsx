import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Search,
  Menu,
  X,
  ArrowRight,
  BookOpen,
  Radio,
  Mail,
  Rss,
  MessageSquare,
} from 'lucide-react';
import { findRoute, isKnownRoute, normalizePath, RouteDefinition } from './src/routes';
import { findProgramByPath } from './src/data/programs';
import { ConsumerPublicView } from './components/ConsumerPublicView';
import { DoorLandingPage } from './components/public/DoorLandingPage';
import { ProgramPage } from './components/public/ProgramPage';
import { InstitutionsLandingPage, InvestorRelationsPage } from './components/public/InstitutionsPages';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './components/public/StaticPages';
import { SiteBreadcrumbs } from './components/public/SiteBreadcrumbs';
import { BlogEditorialSection } from './components/BlogEditorialSection';
import { MarketIntelligenceFeed } from './components/MarketIntelligenceFeed';
import { NewsletterSignup } from './components/NewsletterSignup';
import { CommandPalette } from './components/CommandPalette';
import { RssSubscriptionModal } from './components/RssSubscriptionModal';
import { PrivateAccessGateModal } from './components/PrivateAccessGateModal';
import {
  HeaderLockup,
  Wordmark,
  ScrollProgressBar,
  HeadlineText,
  type BrandTheme,
} from './components/brand/BrandPrimitives';
import {
  AccessProfile,
  AccessTier,
  DEMO_PRESET_PROFILES,
  getSavedProfile,
  saveProfile,
  saveMode,
} from './src/utils/accessTiers';

const NAV_ITEMS = [
  { label: 'Learn', path: '/learn' },
  { label: 'Compete', path: '/compete' },
  { label: 'Earn', path: '/earn' },
  { label: 'Trust', path: '/trust' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
  { label: 'For Institutions & Partners', path: '/institutions' },
];

function updateDocumentMeta(route: RouteDefinition, notFound: boolean) {
  if (typeof document === 'undefined') return;
  document.title = notFound ? 'Page Not Found | College.Company' : route.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      'content',
      notFound
        ? 'College Company — the alternative institution: micro-courses, beyond-varsity competitions, and compliant earning for the general collegiate population.'
        : route.description
    );
  }
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', `https://college.company${route.path === '/' ? '/' : route.path}`);
  }
}

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });
  const [currentHash, setCurrentHash] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return window.location.hash.replace(/^#/, '');
  });

  const [headerTheme, setHeaderTheme] = useState<BrandTheme>('ink');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isRssModalOpen, setIsRssModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<AccessProfile>(() => getSavedProfile());

  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const known = isKnownRoute(currentPath);
  const activeRoute = findRoute(currentPath);

  useEffect(() => {
    updateDocumentMeta(activeRoute, !known);
  }, [activeRoute, known]);

  // Keep sticky header synced to the [data-theme] section currently beneath it
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = 0;

    const syncHeaderTheme = () => {
      rafId = 0;
      const probeY = 72;
      const sections = document.querySelectorAll<HTMLElement>(
        'main section[data-theme], footer[data-theme]'
      );
      let nextTheme: BrandTheme = 'ink';

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const val = sec.getAttribute('data-theme');
          if (val === 'ink' || val === 'chalk' || val === 'cobalt') {
            nextTheme = val;
          }
          break;
        }
      }
      setHeaderTheme((prev) => (prev === nextTheme ? prev : nextTheme));
    };

    const scheduleSync = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncHeaderTheme);
    };

    // Initial check after route render settles
    const initTimer = window.setTimeout(syncHeaderTheme, 40);
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [currentPath, currentHash]);

  // Listen to browser back / forward & hashchange
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      setCurrentHash(window.location.hash.replace(/^#/, ''));
      setIsMobileNavOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for search + Escape for mobile nav
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isMobileNavOpen) {
        e.preventDefault();
        setIsMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isMobileNavOpen]);

  // Smoothly scroll to anchored hash targets after route render settles
  useEffect(() => {
    if (typeof window === 'undefined' || !currentHash) return;
    if (currentPath === '/intelligence' && !document.getElementById(currentHash)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const timer = window.setTimeout(() => {
      const target = document.getElementById(currentHash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [currentPath, currentHash]);

  const navigateToPath = useCallback((path: string, hash?: string) => {
    const [rawPath, embeddedHash] = path.split('#');
    const cleanPath = normalizePath(rawPath || '/');
    const cleanHash = (hash !== undefined ? hash : embeddedHash || '').replace(/^#/, '');
    const fullUrl = cleanHash ? `${cleanPath}#${cleanHash}` : cleanPath;

    if (typeof window !== 'undefined') {
      const currentFull = `${normalizePath(window.location.pathname)}${window.location.hash}`;
      if (currentFull !== fullUrl) {
        window.history.pushState({}, '', fullUrl);
      } else if (cleanHash) {
        const existingTarget = document.getElementById(cleanHash);
        if (existingTarget) {
          existingTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
      if (!cleanHash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    setCurrentPath(cleanPath);
    setCurrentHash(cleanHash);
    setIsMobileNavOpen(false);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateToPath(path, hash);
  };

  const handleSelectTier = (tier: AccessTier, customProfile?: Partial<AccessProfile>) => {
    const base = DEMO_PRESET_PROFILES[tier] || DEMO_PRESET_PROFILES[0];
    const updated: AccessProfile = {
      ...base,
      membershipStatus: tier > 0 ? 'approved' : 'unregistered',
      ...(customProfile || {}),
      tier,
    };
    setUserProfile(updated);
    saveProfile(updated);
  };

  const handleSwitchMode = (mode: 'consumer' | 'portal') => {
    saveMode(mode);
  };

  const renderMainContent = () => {
    if (!known) {
      return (
        <>
          <section data-theme="ink" className="cc-section-compact">
            <div className="cc-container">
              <div className="max-w-[820px] space-y-5">
                <div className="eyebrow-label">404 · Not found</div>
                <h1 className="display-h1">
                  <HeadlineText text="Page not found." />
                </h1>
                <p className="voice-md text-ink-muted">
                  The address you entered isn&rsquo;t on this campus.
                </p>
              </div>
            </div>
          </section>
          <section data-theme="chalk" className="cc-section-compact">
            <div className="cc-container">
              <div className="max-w-[820px] space-y-6">
                <p className="body-copy text-ink">
                  We couldn&rsquo;t find a page at{' '}
                  <code className="px-1.5 py-0.5 bg-surface-raised border border-line font-semibold">
                    {currentPath}
                  </code>
                  . Explore any of our four doors or return to the homepage.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/"
                    onClick={(e) => handleLinkClick(e, '/')}
                    className="cc-btn-primary"
                  >
                    <span>Back to home</span>
                    <ArrowRight size={16} />
                  </a>
                  <a
                    href="/learn"
                    onClick={(e) => handleLinkClick(e, '/learn')}
                    className="cc-btn-secondary"
                  >
                    <span>Explore Learn</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      );
    }

    switch (activeRoute.view) {
      case 'home':
        return <ConsumerPublicView onNavigate={navigateToPath} />;

      case 'door':
        return (
          <DoorLandingPage
            key={activeRoute.door || 'learn'}
            door={activeRoute.door || 'learn'}
            onNavigate={navigateToPath}
          />
        );

      case 'program': {
        const program = findProgramByPath(activeRoute.path);
        if (!program) return <ConsumerPublicView onNavigate={navigateToPath} />;
        return <ProgramPage key={program.id} program={program} onNavigate={navigateToPath} />;
      }

      case 'institutions':
        return <InstitutionsLandingPage onNavigate={navigateToPath} />;

      case 'investors':
        return <InvestorRelationsPage onNavigate={navigateToPath} />;

      case 'about':
        return <AboutPage onNavigate={navigateToPath} />;

      case 'contact':
        return <ContactPage onNavigate={navigateToPath} />;

      case 'privacy':
        return <PrivacyPage onNavigate={navigateToPath} />;

      case 'terms':
        return <TermsPage onNavigate={navigateToPath} />;

      case 'intelligence': {
        const subTab = activeRoute.intelligenceSubTab || 'editorial';
        const headingTitle =
          subTab === 'editorial'
            ? 'Research Wire.'
            : subTab === 'market_wire'
              ? 'Market Wire.'
              : 'Newsletter updates.';
        const headingVoice =
          subTab === 'editorial'
            ? 'Plain-English guides for students, parents, and campus partners.'
            : subTab === 'market_wire'
              ? 'Live reporting across our six core market sectors.'
              : 'Updates on pilot cohorts, open clubs, and tax literacy guides.';

        return (
          <>
            <section data-theme="ink" className="cc-section-compact">
              <div className="cc-container space-y-6">
                <SiteBreadcrumbs
                  items={
                    subTab === 'editorial'
                      ? [{ label: 'Research Wire' }]
                      : [
                          { label: 'Research Wire', href: '/intelligence' },
                          { label: subTab === 'market_wire' ? 'Market Wire' : 'Newsletter' },
                        ]
                  }
                  onNavigate={navigateToPath}
                />

                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <div className="eyebrow-label">Guides · Briefings · RSS Feed</div>
                    <h1 className="display-h1">
                      <HeadlineText text={headingTitle} />
                    </h1>
                    <p className="voice-md text-ink-muted">{headingVoice}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="/intelligence"
                      onClick={(e) => handleLinkClick(e, '/intelligence')}
                      aria-current={subTab === 'editorial' ? 'page' : undefined}
                      className={`cc-chip ${subTab === 'editorial' ? 'is-selected' : ''}`}
                    >
                      <BookOpen size={14} />
                      <span>Articles</span>
                    </a>

                    <a
                      href="/intelligence/market-wire"
                      onClick={(e) => handleLinkClick(e, '/intelligence/market-wire')}
                      aria-current={subTab === 'market_wire' ? 'page' : undefined}
                      className={`cc-chip ${subTab === 'market_wire' ? 'is-selected' : ''}`}
                    >
                      <Radio size={14} />
                      <span>Market Wire</span>
                    </a>

                    <a
                      href="/intelligence/newsletter"
                      onClick={(e) => handleLinkClick(e, '/intelligence/newsletter')}
                      aria-current={subTab === 'newsletter' ? 'page' : undefined}
                      className={`cc-chip ${subTab === 'newsletter' ? 'is-selected' : ''}`}
                    >
                      <Mail size={14} />
                      <span>Newsletter</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setIsRssModalOpen(true)}
                      className="cc-btn-secondary"
                    >
                      <Rss size={14} />
                      <span>RSS</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section data-theme="chalk" className="cc-section-compact">
              <div className="cc-container">
                {subTab === 'editorial' && (
                  <BlogEditorialSection
                    initialArticleId={currentHash || undefined}
                    onSelectArticleId={(id) => setCurrentHash(id || '')}
                    onNavigate={navigateToPath}
                  />
                )}
                {subTab === 'market_wire' && (
                  <MarketIntelligenceFeed initialWireId={currentHash || undefined} />
                )}
                {subTab === 'newsletter' && (
                  <div className="max-w-3xl">
                    <NewsletterSignup variant="card" headingLevel="h2" />
                  </div>
                )}
              </div>
            </section>
          </>
        );
      }

      case 'login':
        return (
          <>
            <section data-theme="ink" className="cc-section-compact">
              <div className="cc-container">
                <div className="max-w-[780px] space-y-5">
                  <SiteBreadcrumbs items={[{ label: 'Member Sign In' }]} onNavigate={navigateToPath} />
                  <div className="eyebrow-label">Partner &amp; coordinator workspace</div>
                  <h1 className="display-h1">
                    <HeadlineText text="Member sign in." />
                  </h1>
                </div>
              </div>
            </section>
            <section data-theme="chalk" className="cc-section-compact">
              <div className="cc-container">
                <div className="max-w-[780px] space-y-6">
                  <p className="body-copy text-ink">
                    All public guides, courses, programs, and contact forms on College Company are open without an account. Sign in here only if you have an authorized partner or coordinator workspace credential.
                  </p>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setIsLoginModalOpen(true)}
                      className="cc-btn-primary"
                    >
                      <span>Open sign-in dialog</span>
                      <ArrowRight size={16} />
                    </button>
                    <a
                      href="/"
                      onClick={(e) => handleLinkClick(e, '/')}
                      className="cc-btn-secondary"
                    >
                      Return to public site
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        );

      default:
        return <ConsumerPublicView onNavigate={navigateToPath} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-ink text-brand-chalk font-sans flex flex-col antialiased">
      {/* 3px fixed tangerine scroll progress bar */}
      <ScrollProgressBar />

      {/* Skip to Main Content Link for Keyboard Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] cc-btn-primary"
      >
        Skip to main content
      </a>

      {/* =================================================================== */}
      {/* PERSISTENT HEADER — tracks current section's data-theme             */}
      {/* =================================================================== */}
      <header
        data-theme={headerTheme}
        className="sticky top-[3px] z-40 border-b border-line transition-colors duration-200 ease-brand"
      >
        <div style={{ paddingInline: 'clamp(20px, 6vw, 96px)' }}>
          <div className="cc-container h-[68px] flex items-center justify-between gap-4">
          {/* Lockup top-left with dot-diameter clear space */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center min-h-[44px] py-1 pr-2 text-[15px] sm:text-[16px] shrink-0"
            aria-label="College.Company Home"
          >
            <HeaderLockup />
          </a>

          {/* Desktop Navigation — Inter 600 14px */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(`${item.path}/`));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center min-h-[44px] text-[14px] font-semibold whitespace-nowrap transition-opacity ${
                    isActive
                      ? 'text-ink underline underline-offset-[8px] decoration-2 decoration-rule opacity-100'
                      : 'text-ink opacity-75 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Search pill + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search programs and pages"
              className="cc-btn-secondary !min-h-[40px] !px-3.5 text-[14px]"
            >
              <Search size={15} />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              aria-expanded={isMobileNavOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileNavOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden cc-btn-secondary !min-w-[44px] !min-h-[44px] !px-0"
            >
              {isMobileNavOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        </div>

        {/* Mobile Navigation Drawer — exact same items and order as desktop */}
        {isMobileNavOpen && (
          <nav
            id="mobile-navigation-drawer"
            ref={mobileMenuRef}
            aria-label="Mobile navigation"
            className="lg:hidden bg-surface border-t border-line py-4 flex flex-col max-h-[80vh] overflow-y-auto"
            style={{ paddingInline: 'clamp(20px, 6vw, 96px)' }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path !== '/' && currentPath.startsWith(`${item.path}/`));
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[48px] py-2.5 text-[16px] font-semibold border-b border-line last:border-b-0 ${
                    isActive ? 'text-accent' : 'text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={16} className="opacity-60" />
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* =================================================================== */}
      {/* MAIN CONTENT                                                        */}
      {/* =================================================================== */}
      <main id="main-content" className="flex-grow overflow-x-hidden">
        {renderMainContent()}
      </main>

      {/* =================================================================== */}
      {/* PERSISTENT FOOTER (ink theme)                                       */}
      {/* =================================================================== */}
      <footer
        data-theme="ink"
        className="border-t border-line"
        style={{
          paddingBlock: 'clamp(48px, 6vw, 88px)',
          paddingInline: 'clamp(20px, 6vw, 96px)',
        }}
      >
        <div className="cc-container space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
            {/* Brand & Location */}
            <div className="md:col-span-5 space-y-5">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center min-h-[44px] text-[28px] leading-none"
                aria-label="College.Company Home"
              >
                <Wordmark />
              </a>
              <p className="body-copy-sm text-ink-muted">
                The alternative institution for the general collegiate population — micro-courses for jobs and entrepreneurship, competitions beyond varsity, and compliant ways to earn while you learn.
              </p>
              <p className="text-[14px] text-ink leading-relaxed max-w-[52ch]">
                College Company is a brand of College Esports Brands, a Massachusetts business founded by Kevin Mitchell.
              </p>
              <div className="text-[14px] text-ink-muted space-y-1 pt-1">
                <div>Boston area, Massachusetts</div>
                <div>
                  <a
                    href="mailto:info@college.company"
                    className="cc-link font-medium"
                  >
                    info@college.company
                  </a>
                </div>
              </div>
            </div>

            {/* Four Doors */}
            <div className="md:col-span-2 space-y-3">
              <div className="eyebrow-label">Programs</div>
              <ul className="space-y-0.5">
                {[
                  { label: 'Learn', path: '/learn' },
                  { label: 'Compete', path: '/compete' },
                  { label: 'Earn', path: '/earn' },
                  { label: 'Trust', path: '/trust' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleLinkClick(e, link.path)}
                      className="inline-flex items-center min-h-[40px] text-[15px] text-ink-muted hover:text-ink transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Info & Legal */}
            <div className="md:col-span-3 space-y-3">
              <div className="eyebrow-label">Organization</div>
              <ul className="space-y-0.5">
                {[
                  { label: 'About', path: '/about' },
                  { label: 'Contact', path: '/contact' },
                  { label: 'For Institutions & Partners', path: '/institutions' },
                  { label: 'Investor Relations', path: '/institutions/investors' },
                  { label: 'Privacy', path: '/privacy' },
                  { label: 'Terms', path: '/terms' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleLinkClick(e, link.path)}
                      className="inline-flex items-center min-h-[40px] text-[15px] text-ink-muted hover:text-ink transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Wire & Feedback */}
            <div className="md:col-span-2 space-y-3">
              <div className="eyebrow-label">Updates</div>
              <ul className="space-y-0.5">
                <li>
                  <a
                    href="/intelligence"
                    onClick={(e) => handleLinkClick(e, '/intelligence')}
                    className="inline-flex items-center min-h-[40px] text-[15px] text-ink-muted hover:text-ink transition-colors"
                  >
                    Research Wire
                  </a>
                </li>
                <li>
                  <a
                    href="/intelligence/market-wire"
                    onClick={(e) => handleLinkClick(e, '/intelligence/market-wire')}
                    className="inline-flex items-center min-h-[40px] text-[15px] text-ink-muted hover:text-ink transition-colors"
                  >
                    Market Wire
                  </a>
                </li>
                <li>
                  <a
                    href="/rss.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-[15px] text-ink-muted hover:text-ink transition-colors"
                  >
                    <Rss size={14} className="text-accent" />
                    <span>RSS</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@college.company?subject=Feedback%20on%20College%20Company%20Site"
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-[15px] text-ink hover:text-accent transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>Was this page helpful?</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Mandatory Development Preview Notice & Copyright */}
          <div className="space-y-2">
            <p className="small-copy !text-ink">
              Development preview — programs, data, and commercial terms are illustrative and subject to verification.
            </p>
            <p className="small-copy">
              © 2026 College Esports Brands. College Company is a brand of College Esports Brands.
            </p>
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* ACCESSIBLE SEARCH & MODALS                                          */}
      {/* =================================================================== */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigatePath={navigateToPath}
      />

      <RssSubscriptionModal
        isOpen={isRssModalOpen}
        onClose={() => setIsRssModalOpen(false)}
      />

      <PrivateAccessGateModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        currentProfile={userProfile}
        onSelectTier={handleSelectTier}
        onSwitchMode={handleSwitchMode}
      />
    </div>
  );
};

export default App;
