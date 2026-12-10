import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  Search,
  ExternalLink,
  ShieldCheck,
  Rss,
  X,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Globe,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { RESEARCH_WIRE_ITEMS, ResearchDispatchItem } from '../src/rssData';
import {
  RSS_SECTORS,
  getSectorMeta,
  isSafeHttpUrl,
  type LiveRssItem,
  type LiveFeedSourceStatus,
  type LiveRssResponse,
} from '../src/rssSectors';
import { NewsletterSignup } from './NewsletterSignup';
import { RssSubscriptionModal } from './RssSubscriptionModal';
import { HeadlineText } from './brand/BrandPrimitives';

const PAGE_SIZE = 12;

function formatRelativeDate(timestamp: number, fallbackIso: string): string {
  if (!Number.isFinite(timestamp) || timestamp <= 0) return fallbackIso;
  const diffMs = Date.now() - timestamp;
  if (diffMs < 0) {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }
  const diffMin = Math.floor(diffMs / 60_000);
  if (diffMin < 2) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatSyncTime(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export interface MarketIntelligenceFeedProps {
  initialWireId?: string;
}

export const MarketIntelligenceFeed: React.FC<MarketIntelligenceFeedProps> = ({ initialWireId }) => {
  const canonicalWireItems: ResearchDispatchItem[] = useMemo(
    () => RESEARCH_WIRE_ITEMS.filter((item) => item.kind === 'wire'),
    []
  );

  const [liveItems, setLiveItems] = useState<LiveRssItem[]>([]);
  const [sources, setSources] = useState<LiveFeedSourceStatus[]>([]);
  const [sectorCounts, setSectorCounts] = useState<Record<string, number>>({});
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshNote, setRefreshNote] = useState<string | null>(null);

  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [showSources, setShowSources] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(initialWireId || null);
  const [isRssModalOpen, setIsRssModalOpen] = useState(false);

  const loadLiveFeeds = useCallback(async (forceRefresh = false, signal?: AbortSignal) => {
    if (forceRefresh) {
      setIsRefreshing(true);
      setRefreshNote(null);
    } else {
      setIsLoading(true);
    }
    setLoadError(null);

    try {
      const endpoint = forceRefresh ? '/api/rss/live?refresh=1&limit=96' : '/api/rss/live?limit=96';
      const response = await fetch(endpoint, {
        signal,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`Unable to reach live RSS service (HTTP ${response.status}).`);
      }

      const data: LiveRssResponse = await response.json();
      if (!data.success || !Array.isArray(data.items)) {
        throw new Error('Unexpected response from RSS feed endpoint.');
      }

      setLiveItems(data.items);
      setSources(Array.isArray(data.sources) ? data.sources : []);
      setSectorCounts(data.sectorCounts || {});
      setFetchedAt(data.fetchedAt || new Date().toISOString());

      if (forceRefresh) {
        setRefreshNote(
          data.cached
            ? 'Showing current feed snapshot (auto-refreshes every 15 minutes; manual refresh opens once per minute).'
            : 'Feed refreshed with the latest headlines.'
        );
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setLoadError(
        'Live external RSS feeds could not be reached right now. Our curated reference briefs remain available below.'
      );
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadLiveFeeds(false, controller.signal);
    return () => controller.abort();
  }, [loadLiveFeeds]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedSector, searchQuery]);

  useEffect(() => {
    const highlightTarget = (candidate: string) => {
      if (candidate && canonicalWireItems.some((item) => item.id === candidate)) {
        setHighlightedId(candidate);
        const el = document.getElementById(candidate);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    const targetFromPropOrHash = initialWireId || (typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '');
    if (targetFromPropOrHash) {
      highlightTarget(targetFromPropOrHash);
    }

    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      highlightTarget(hash);
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [canonicalWireItems, initialWireId]);

  const filteredLiveItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return liveItems.filter((item) => {
      const matchesSector = selectedSector === 'all' || item.sectorId === selectedSector;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.sourceName.toLowerCase().includes(q) ||
        item.sectorLabel.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [liveItems, selectedSector, searchQuery]);

  const visibleLiveItems = useMemo(
    () => filteredLiveItems.slice(0, visibleCount),
    [filteredLiveItems, visibleCount]
  );

  const activeSources = useMemo(() => sources.filter((s) => s.active), [sources]);

  const filteredReferenceBriefs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return canonicalWireItems;
    return canonicalWireItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.sourceName && item.sourceName.toLowerCase().includes(q))
    );
  }, [canonicalWireItems, searchQuery]);

  const activeSectorMeta = selectedSector !== 'all' ? getSectorMeta(selectedSector) : undefined;

  return (
    <div className="space-y-16">
      {/* ================================================================= */}
      {/* 1. LIVE SECTOR RSS FEED */}
      {/* ================================================================= */}
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-line-strong pb-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-accent">
                <Rss size={14} aria-hidden="true" />
                <span>Market Wire · Active RSS 2.0 Feed</span>
              </span>
              {fetchedAt && (
                <span className="inline-flex items-center gap-1 font-normal text-ink-muted tabular-nums">
                  <Clock size={12} aria-hidden="true" />
                  <span>Updated {formatSyncTime(fetchedAt)}</span>
                </span>
              )}
            </div>
            <h2 className="heading-h2">
              <HeadlineText text="Live Market Sector Insights" />
            </h2>
            <p className="body-copy-sm text-ink-muted">
              Recent public reporting syndicated across our six core sectors — Creator Economy, NIL &amp; College Sports, Esports, Drones &amp; Sim Racing, Immersive Tech, and Compliance, Tax &amp; Higher Ed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => loadLiveFeeds(true)}
              disabled={isLoading || isRefreshing}
              className="cc-btn-secondary"
            >
              <RefreshCw size={14} aria-hidden="true" className={isRefreshing ? 'animate-spin' : ''} />
              <span>{isRefreshing ? 'Refreshing…' : 'Refresh'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSources((prev) => !prev)}
              aria-expanded={showSources}
              className="cc-btn-secondary"
            >
              <Globe size={14} aria-hidden="true" />
              <span className="tabular-nums">
                Sources{activeSources.length > 0 ? ` (${activeSources.length})` : ''}
              </span>
              {showSources ? (
                <ChevronUp size={14} aria-hidden="true" />
              ) : (
                <ChevronDown size={14} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsRssModalOpen(true)}
              className="cc-btn-secondary"
            >
              <Rss size={14} aria-hidden="true" />
              <span>Subscribe via RSS</span>
            </button>
          </div>
        </div>

        {refreshNote && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-3 px-5 py-3 bg-surface-raised border-l-[3px] border-rule text-[14px] text-ink"
          >
            <span>{refreshNote}</span>
            <button
              type="button"
              aria-label="Dismiss notice"
              onClick={() => setRefreshNote(null)}
              className="p-1.5 text-ink-muted hover:text-ink cursor-pointer"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Active Sources Directory (Expandable, square, hairline-divided) */}
        {showSources && sources.length > 0 && (
          <div className="p-6 bg-surface-raised border border-line-strong space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-line pb-3">
              <h3 className="text-[14px] font-bold text-ink">Curated Public RSS Publishers</h3>
              <span className="small-copy tabular-nums">
                {activeSources.length} of {sources.length} feeds returning recent items
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
              {RSS_SECTORS.map((sector) => {
                const sectorSources = sources.filter((s) => s.sectorId === sector.id);
                if (sectorSources.length === 0) return null;
                return (
                  <div key={sector.id} className="space-y-2.5 border-t border-line pt-3">
                    <div className="text-[12px] font-bold text-accent">{sector.label}</div>
                    <ul className="divide-y divide-line text-[14px]">
                      {sectorSources.map((src) => (
                        <li key={src.id} className="py-1.5 flex items-center justify-between gap-2">
                          {isSafeHttpUrl(src.homeUrl) ? (
                            <a
                              href={src.homeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-ink hover:text-accent inline-flex items-center gap-1 truncate font-medium"
                            >
                              <span className="truncate">{src.name}</span>
                              <ExternalLink size={11} aria-hidden="true" className="shrink-0 opacity-70" />
                            </a>
                          ) : (
                            <span className="text-ink truncate">{src.name}</span>
                          )}
                          <span className="text-[12px] text-ink-muted shrink-0 tabular-nums">
                            {src.active ? `${src.itemCount} items` : 'unavailable'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Sector Filter Bar & Search */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Market sector filters">
            <button
              type="button"
              role="tab"
              aria-selected={selectedSector === 'all'}
              onClick={() => setSelectedSector('all')}
              className="cc-chip tabular-nums"
            >
              All Sectors{typeof sectorCounts.all === 'number' ? ` (${sectorCounts.all})` : ''}
            </button>

            {RSS_SECTORS.map((sector) => {
              const count = sectorCounts[sector.id];
              const isSelected = selectedSector === sector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSector(sector.id)}
                  className="cc-chip tabular-nums"
                >
                  {sector.shortLabel}
                  {typeof count === 'number' ? ` (${count})` : ''}
                </button>
              );
            })}
          </div>

          <div className="relative shrink-0">
            <Search
              size={16}
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none"
            />
            <label htmlFor="market-wire-filter" className="sr-only">
              Filter Market Wire entries
            </label>
            <input
              id="market-wire-filter"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter headlines or sources..."
              className="cc-input xl:w-64 pl-10 pr-9"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear filter"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {activeSectorMeta && (
          <p className="border-l-[3px] border-rule pl-4 font-serif italic text-[18px] leading-snug text-ink max-w-3xl">
            {activeSectorMeta.description}
          </p>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10" aria-busy="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="border-t-2 border-line pt-5 space-y-4 animate-pulse">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-3 w-28 bg-surface-raised" />
                  <div className="h-3 w-14 bg-surface-raised" />
                </div>
                <div className="space-y-2">
                  <div className="h-5 w-full bg-surface-raised" />
                  <div className="h-5 w-4/5 bg-surface-raised" />
                </div>
                <div className="space-y-2 pt-2">
                  <div className="h-3.5 w-full bg-surface-raised" />
                  <div className="h-3.5 w-11/12 bg-surface-raised" />
                  <div className="h-3.5 w-2/3 bg-surface-raised" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!isLoading && loadError && liveItems.length === 0 && (
          <div
            role="alert"
            className="border-l-[3px] border-brand-tangerine bg-surface-raised p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle size={20} aria-hidden="true" className="text-dot shrink-0 mt-0.5" />
              <p className="body-copy-sm text-ink">{loadError}</p>
            </div>
            <button
              type="button"
              onClick={() => loadLiveFeeds(true)}
              className="cc-btn-secondary shrink-0"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Live RSS Items Grid (hairline-divided, semantic high-contrast accent) */}
        {!isLoading && visibleLiveItems.length > 0 && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {visibleLiveItems.map((item) => {
                const sector = getSectorMeta(item.sectorId);
                const safeLink = isSafeHttpUrl(item.link) ? item.link : null;
                return (
                  <article
                    key={item.id}
                    className="border-t-2 border-line-strong pt-5 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span className="font-bold text-accent truncate">
                          {sector?.shortLabel || item.sectorLabel}
                        </span>
                        <time
                          dateTime={item.publishedIso}
                          className="text-ink-muted shrink-0 tabular-nums"
                          title={item.pubDate}
                        >
                          {formatRelativeDate(item.publishedTimestamp, item.publishedIso)}
                        </time>
                      </div>

                      <h3 className="text-[19px] font-extrabold text-ink leading-[1.2] tracking-[-0.01em]">
                        {safeLink ? (
                          <a
                            href={safeLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent transition-colors"
                          >
                            {item.title}
                          </a>
                        ) : (
                          item.title
                        )}
                      </h3>

                      <p className="text-[15px] text-ink-muted leading-relaxed line-clamp-3">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-line flex items-center justify-between gap-2 text-[13px]">
                      <span className="text-ink-muted truncate">{item.sourceName}</span>
                      {safeLink && (
                        <a
                          href={safeLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cc-link inline-flex items-center gap-1 min-h-[40px] font-semibold shrink-0"
                        >
                          <span>Read article</span>
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-line">
              <p className="small-copy tabular-nums">
                Showing {visibleLiveItems.length} of {filteredLiveItems.length} headlines. External articles are syndicated from public publisher RSS feeds and link directly to each original source.
              </p>

              {visibleLiveItems.length < filteredLiveItems.length && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="cc-btn-secondary shrink-0 tabular-nums"
                >
                  Load more ({filteredLiveItems.length - visibleLiveItems.length} remaining)
                </button>
              )}
            </div>
          </div>
        )}

        {/* Empty Filter State */}
        {!isLoading && !loadError && filteredLiveItems.length === 0 && (
          <div className="border-t border-b border-line py-12 text-center space-y-4">
            <p className="body-copy-sm text-ink mx-auto">
              No live headlines match your current sector or keyword filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSector('all');
                setSearchQuery('');
              }}
              className="cc-btn-secondary"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* ================================================================= */}
      {/* 2. COLLEGE COMPANY CURATED REFERENCE BRIEFS */}
      {/* ================================================================= */}
      <div className="border-t-2 border-line-strong pt-12 space-y-8">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[13px] font-bold text-accent">
            <ShieldCheck size={15} aria-hidden="true" />
            <span>Pinned Reference Briefs</span>
          </div>
          <h2 className="heading-h2">
            <HeadlineText text="Rules, Taxes & Campus Program Baselines" />
          </h2>
          <p className="body-copy-sm text-ink-muted">
            Foundational reference briefs on FTC disclosure rules, IRS self-employment thresholds, and open collegiate club programming — also included in our outbound RSS feed.
          </p>
        </div>

        {filteredReferenceBriefs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
            {filteredReferenceBriefs.map((item) => {
              const isHighlighted = highlightedId === item.id;
              const safeSource = isSafeHttpUrl(item.sourceUrl) ? item.sourceUrl : null;
              return (
                <article
                  id={item.id}
                  key={item.id}
                  className={`flex flex-col justify-between gap-5 pt-5 transition-colors ${
                    isHighlighted
                      ? 'border-t-[3px] border-brand-tangerine bg-surface-raised p-5'
                      : 'border-t border-line-strong'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="text-accent font-bold">{item.category}</span>
                      <span className="text-ink-muted">{item.publishedAtFormatted}</span>
                    </div>

                    <h3 className="heading-card">{item.title}</h3>

                    <p className="font-serif italic text-[17px] leading-snug text-ink-muted">
                      {item.subtitle}
                    </p>
                    <p className="text-[15px] text-ink leading-relaxed pt-3 border-t border-line">
                      {item.content}
                    </p>

                    {item.keyTakeaways.length > 0 && (
                      <ul className="space-y-1.5 text-[14px] text-ink-muted pt-1">
                        {item.keyTakeaways.map((kt, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-dot font-extrabold">
                              ·
                            </span>
                            <span>{kt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-3 border-t border-line flex items-center justify-between gap-2 text-[13px]">
                    <span className="text-ink-muted truncate">{item.author}</span>
                    {safeSource && (
                      <a
                        href={safeSource}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cc-link inline-flex items-center gap-1 min-h-[40px] font-semibold shrink-0"
                      >
                        <span>{item.sourceName || 'Source'}</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="body-copy-sm text-ink-muted">
            No pinned reference briefs match &ldquo;{searchQuery}&rdquo;.
          </p>
        )}
      </div>

      <NewsletterSignup variant="card" headingLevel="h2" />

      <RssSubscriptionModal
        isOpen={isRssModalOpen}
        onClose={() => setIsRssModalOpen(false)}
        initialSector={selectedSector !== 'all' ? selectedSector : undefined}
        liveItems={liveItems}
      />
    </div>
  );
};

export default MarketIntelligenceFeed;
