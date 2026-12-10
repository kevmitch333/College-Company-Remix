import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  Check,
  Share2,
  Rss,
  BookOpen,
} from 'lucide-react';
import { RESEARCH_WIRE_ITEMS, ResearchDispatchItem } from '../src/rssData';
import { MarkdownContent } from '../src/utils/markdown';
import { RssSubscriptionModal } from './RssSubscriptionModal';
import { HeadlineText } from './brand/BrandPrimitives';
import nilMoneyWorkshopImg from '../src/assets/images/nil_money_workshop_1796234230360.jpg';

const DEFAULT_ARTICLE_IMG = '/assets/aistudio/hero_97af4581.jpg';

const ARTICLE_IMAGES: Record<string, { src: string; alt: string }> = {
  'art-09-college-is-more-than-a-campus': {
    src: '/assets/aistudio/hero_97af4581.jpg',
    alt: 'College students creating media, competing on teams, and collaborating across an open campus environment',
  },
  'art-08-2026-tax-gap-1099-nec-and-nil-go': {
    src: '/assets/aistudio/nil-athlete-football_1a7f3fda.jpg',
    alt: 'College football player seated in a stadium tunnel at night beside a camera on a tripod',
  },
  'art-07-beyond-varsity-open-campus-competition': {
    src: '/assets/aistudio/esports-team_1057aa01.jpg',
    alt: 'College esports teammates in black-and-orange jerseys wearing headsets and competing at arena monitors',
  },
  'art-06-fpv-drone-racing-campus-to-career': {
    src: '/assets/aistudio/drone-racing_1c8926f6.jpg',
    alt: 'College FPV drone pilots wearing goggles with handheld controllers racing quadcopters through lit orange indoor gates',
  },
  'art-05-parent-guide-contract-red-flags': {
    src: '/assets/aistudio/parents-guardians_a0730d45.jpg',
    alt: 'Parent and college student reviewing guides and agreements together on a laptop at a kitchen table',
  },
  'art-04-anatomy-of-a-campus-pilot': {
    src: '/assets/aistudio/creator-on-field_23c68e56.jpg',
    alt: 'Student videographer filming a night college football game from the sideline with a camera on a gimbal',
  },
  'art-01-creator-workforce-curriculum': {
    src: '/assets/aistudio/learn-academy_42ead1ef.jpg',
    alt: 'College student creator filming a video lesson at a dorm desk with a camera, ring light, notebook planner, and laptop',
  },
  'art-02-nil-money-and-family-taxes': {
    src: nilMoneyWorkshopImg,
    alt: 'College student-athlete, parent, and advisor reviewing tax planning checklists',
  },
  'art-03-student-first-charter-brand-match': {
    src: '/assets/aistudio/earn-nil-signing_fcc4ec4f.jpg',
    alt: 'College student-athlete signing a partnership agreement at a desk while a student camera and audio crew films behind him',
  },
};

export const BlogEditorialSection: React.FC<{
  initialArticleId?: string;
  onSelectArticleId?: (id: string | null) => void;
  onNavigate?: (path: string) => void;
}> = ({ initialArticleId, onSelectArticleId, onNavigate }) => {
  const articles: ResearchDispatchItem[] = useMemo(
    () => RESEARCH_WIRE_ITEMS.filter((item) => item.kind === 'article'),
    []
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(
    initialArticleId || null
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const [isRssModalOpen, setIsRssModalOpen] = useState(false);

  // Sync with URL hash if updated externally via browser navigation
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash && articles.some((a) => a.id === hash)) {
        setSelectedArticleId(hash);
      } else {
        setSelectedArticleId(null);
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [articles]);

  useEffect(() => {
    if (initialArticleId && articles.some((a) => a.id === initialArticleId)) {
      setSelectedArticleId(initialArticleId);
    } else if (!initialArticleId) {
      setSelectedArticleId(null);
    }
  }, [initialArticleId, articles]);

  const selectedArticle = useMemo(
    () => articles.find((a) => a.id === selectedArticleId) || null,
    [articles, selectedArticleId]
  );

  const openArticle = (id: string) => {
    setSelectedArticleId(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/intelligence#${id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    onSelectArticleId?.(id);
  };

  const closeArticle = () => {
    setSelectedArticleId(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '/intelligence');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    onSelectArticleId?.(null);
  };

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.subtitle.toLowerCase().includes(q) ||
        art.content.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  // Show featured banner only on unfiltered view, and NEVER duplicate the featured article in the grid below
  const showFeaturedBanner = selectedCategory === 'All' && !searchQuery.trim() && articles.length > 0;
  const featuredArticle = showFeaturedBanner ? articles[0] : null;
  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.id !== featuredArticle.id)
    : filteredArticles;

  const handleCopyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="space-y-10">
      {selectedArticle ? (
        <article className="max-w-3xl mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <button
              type="button"
              onClick={closeArticle}
              className="cc-btn-secondary"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>All Research Wire Articles</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRssModalOpen(true)}
                className="cc-btn-secondary"
              >
                <Rss size={14} aria-hidden="true" />
                <span>RSS Feed</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                className="cc-btn-secondary"
              >
                {copiedLink ? (
                  <Check size={14} aria-hidden="true" className="text-accent" />
                ) : (
                  <Share2 size={14} aria-hidden="true" />
                )}
                <span>{copiedLink ? 'Copied' : 'Share'}</span>
              </button>
            </div>
          </div>

          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-[13px] text-ink-muted">
              <span className="cc-tag cc-tag-accent">{selectedArticle.category}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                <span>{selectedArticle.publishedAtFormatted}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                <span>{selectedArticle.readTime}</span>
              </span>
            </div>

            <h2 className="display-h1">
              <HeadlineText text={selectedArticle.title} />
            </h2>

            <p className="voice-quote text-ink-muted">{selectedArticle.subtitle}</p>

            <div className="text-[14px] text-ink-muted pt-3 border-t border-line">
              By <strong className="font-bold text-ink">{selectedArticle.author}</strong> ·{' '}
              {selectedArticle.authorRole}
            </div>
          </header>

          {ARTICLE_IMAGES[selectedArticle.id] && (
            <div className="overflow-hidden border border-line aspect-[16/9] bg-surface-raised">
              <img
                src={ARTICLE_IMAGES[selectedArticle.id].src}
                alt={ARTICLE_IMAGES[selectedArticle.id].alt}
                width={800}
                height={450}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {selectedArticle.keyTakeaways.length > 0 && (
            <div className="border-l-[3px] border-rule pl-6 py-2 space-y-3 bg-surface-raised/60 pr-5">
              <div className="text-[13px] font-bold text-accent">Key Takeaways</div>
              <ul className="space-y-2 text-[16px] text-ink leading-relaxed">
                {selectedArticle.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-dot font-extrabold">
                      ·
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Clean HTML Markdown Render */}
          <MarkdownContent
            content={selectedArticle.content}
            className="pt-2"
            onNavigate={(path) => {
              if (path.startsWith('/intelligence#')) {
                const targetId = path.slice('/intelligence#'.length);
                if (articles.some((a) => a.id === targetId)) {
                  openArticle(targetId);
                  return;
                }
              }
              onNavigate?.(path);
            }}
          />

          {/* Continue Reading — 2 next/related dispatches */}
          {(() => {
            const currentIdx = articles.findIndex((a) => a.id === selectedArticle.id);
            const otherArticles = articles.filter((a) => a.id !== selectedArticle.id);
            const nextPair = [
              otherArticles[currentIdx % otherArticles.length],
              otherArticles[(currentIdx + 1) % otherArticles.length],
            ].filter(Boolean);
            if (nextPair.length === 0) return null;
            return (
              <div className="pt-10 mt-10 border-t-2 border-line-strong space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="heading-card">Continue Reading</h3>
                  <button
                    type="button"
                    onClick={closeArticle}
                    className="cc-link text-[14px] font-semibold"
                  >
                    View all {articles.length} articles
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {nextPair.map((rel) => (
                    <a
                      key={rel.id}
                      href={`/intelligence#${rel.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(rel.id);
                      }}
                      className="border-t border-line pt-4 flex flex-col justify-between gap-3 group"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="font-bold text-accent">{rel.category}</span>
                          <span className="text-ink-muted">{rel.publishedAtFormatted}</span>
                        </div>
                        <div className="text-[18px] font-extrabold leading-snug text-ink group-hover:text-accent transition-colors">
                          {rel.title}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-ink group-hover:text-accent transition-colors">
                        <span>Read article</span>
                        <ArrowRight size={14} aria-hidden="true" className="text-accent" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })()}
        </article>
      ) : (
        <div className="space-y-12">
          {/* Search & Category Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-line pb-6">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Article categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="cc-chip"
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex-1 sm:flex-none">
                <Search
                  size={16}
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
                />
                <label htmlFor="research-wire-search" className="sr-only">
                  Search articles
                </label>
                <input
                  id="research-wire-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dispatches..."
                  className="cc-input sm:w-64 pl-10"
                />
              </div>
              <button
                type="button"
                onClick={() => setIsRssModalOpen(true)}
                className="cc-btn-secondary shrink-0"
              >
                <Rss size={15} aria-hidden="true" />
                <span>RSS</span>
              </button>
            </div>
          </div>

          {/* Featured Banner (only when unfiltered; excluded from lower grid so zero duplication) */}
          {featuredArticle && (
            <article className="border-t-2 border-line-strong pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-5 aspect-[16/10] bg-surface-raised border border-line overflow-hidden">
                <img
                  src={ARTICLE_IMAGES[featuredArticle.id]?.src || DEFAULT_ARTICLE_IMG}
                  alt={ARTICLE_IMAGES[featuredArticle.id]?.alt || featuredArticle.title}
                  width={640}
                  height={400}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
                    <span className="font-bold text-accent">{featuredArticle.category}</span>
                    <span aria-hidden="true" className="text-ink-muted">
                      ·
                    </span>
                    <span className="text-ink-muted">{featuredArticle.publishedAtFormatted}</span>
                    <span aria-hidden="true" className="text-ink-muted">
                      ·
                    </span>
                    <span className="text-ink-muted">{featuredArticle.readTime}</span>
                  </div>
                  <h2 className="heading-h2">
                    <a
                      href={`/intelligence#${featuredArticle.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(featuredArticle.id);
                      }}
                      className="hover:text-accent transition-colors"
                    >
                      {featuredArticle.title}
                    </a>
                  </h2>
                  <p className="body-copy-sm text-ink-muted">{featuredArticle.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-line">
                  <span className="text-[14px] text-ink-muted">By {featuredArticle.author}</span>
                  <a
                    href={`/intelligence#${featuredArticle.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openArticle(featuredArticle.id);
                    }}
                    className="cc-btn-primary"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          )}

          {/* Remaining Articles Grid */}
          {gridArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
              {gridArticles.map((art) => (
                <article
                  key={art.id}
                  className="border-t-2 border-line-strong pt-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="aspect-[16/9] bg-surface-raised border border-line overflow-hidden">
                      <img
                        src={ARTICLE_IMAGES[art.id]?.src || DEFAULT_ARTICLE_IMG}
                        alt={ARTICLE_IMAGES[art.id]?.alt || art.title}
                        loading="lazy"
                        width={640}
                        height={360}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[13px] pt-1">
                      <span className="font-bold text-accent">{art.category}</span>
                      <span className="text-ink-muted">{art.publishedAtFormatted}</span>
                    </div>
                    {featuredArticle ? (
                      <h3 className="heading-card">
                        <a
                          href={`/intelligence#${art.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            openArticle(art.id);
                          }}
                          className="hover:text-accent transition-colors"
                        >
                          {art.title}
                        </a>
                      </h3>
                    ) : (
                      <h2 className="heading-card">
                        <a
                          href={`/intelligence#${art.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            openArticle(art.id);
                          }}
                          className="hover:text-accent transition-colors"
                        >
                          {art.title}
                        </a>
                      </h2>
                    )}
                    <p className="body-copy-sm text-ink-muted">{art.subtitle}</p>
                  </div>

                  <div className="pt-4 border-t border-line flex items-center justify-between gap-3">
                    <span className="text-[13px] text-ink-muted">{art.readTime}</span>
                    <a
                      href={`/intelligence#${art.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticle(art.id);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-[15px] font-bold text-ink hover:text-accent transition-colors group"
                    >
                      <span>Read Article</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="text-accent transition-transform group-hover:translate-x-1"
                      />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            !featuredArticle && (
              <div className="border-t border-b border-line py-14 text-center space-y-4">
                <BookOpen size={26} aria-hidden="true" className="text-ink-muted mx-auto" />
                <p className="body-copy-sm text-ink mx-auto">
                  No articles matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="cc-btn-secondary"
                >
                  Reset Filters
                </button>
              </div>
            )
          )}
        </div>
      )}

      <RssSubscriptionModal isOpen={isRssModalOpen} onClose={() => setIsRssModalOpen(false)} />
    </div>
  );
};

export default BlogEditorialSection;
