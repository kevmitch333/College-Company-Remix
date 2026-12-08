import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Rss,
  Copy,
  Check,
  ExternalLink,
  X,
  Download,
  FileCode,
  Radio,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { RSS_ITEMS } from '../src/rssData';
import { RSS_SECTORS, isSafeHttpUrl, type LiveRssItem, type LiveRssResponse } from '../src/rssSectors';
import { useModalA11y } from './public/useModalA11y';

export interface RssSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSector?: string;
  liveItems?: LiveRssItem[];
}

export const RssSubscriptionModal: React.FC<RssSubscriptionModalProps> = ({
  isOpen,
  onClose,
  initialSector,
  liveItems: providedLiveItems,
}) => {
  const [copied, setCopied] = useState(false);
  const [feedFilter, setFeedFilter] = useState<string>(initialSector || 'all');
  const [fetchedLiveItems, setFetchedLiveItems] = useState<LiveRssItem[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useModalA11y(isOpen, onClose, dialogRef, closeBtnRef);

  useEffect(() => {
    if (isOpen) {
      setFeedFilter(initialSector || 'all');
    }
  }, [isOpen, initialSector]);

  useEffect(() => {
    if (!isOpen || (providedLiveItems && providedLiveItems.length > 0)) return;
    const controller = new AbortController();
    fetch('/api/rss/live?limit=24', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LiveRssResponse | null) => {
        if (data?.success && Array.isArray(data.items)) {
          setFetchedLiveItems(data.items);
        }
      })
      .catch(() => {
        // Fallback smoothly to canonical RSS_ITEMS
      });
    return () => controller.abort();
  }, [isOpen, providedLiveItems]);

  const activeLiveItems =
    providedLiveItems && providedLiveItems.length > 0 ? providedLiveItems : fetchedLiveItems;

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://college.company';
  const relativeFeedPath = useMemo(() => {
    if (feedFilter === 'editorial') return '/rss.xml?scope=editorial';
    if (feedFilter === 'live') return '/rss.xml?scope=live';
    if (feedFilter !== 'all') return `/rss.xml?sector=${encodeURIComponent(feedFilter)}`;
    return '/rss.xml';
  }, [feedFilter]);

  const feedUrl = `${origin}${relativeFeedPath}`;
  const feedUrlWithoutProtocol = feedUrl.replace(/^https?:\/\//, '');

  const downloadFilename =
    feedFilter === 'all'
      ? 'college-company-feed.xml'
      : `college-company-${feedFilter.replace(/[^a-z0-9-]/gi, '')}.xml`;

  const previewItems = useMemo(() => {
    if (feedFilter === 'editorial') {
      return RSS_ITEMS.map((item) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        pubDate: item.pubDate,
        link: item.link,
        sourceName: item.sourceName || 'College Company',
      }));
    }

    const liveMapped = activeLiveItems
      .filter((item) => feedFilter === 'all' || feedFilter === 'live' || item.sectorId === feedFilter)
      .slice(0, 15)
      .map((item) => ({
        id: item.id,
        title: item.title,
        category: item.sectorLabel,
        pubDate: new Date(item.publishedTimestamp).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        link: item.link,
        sourceName: item.sourceName,
      }));

    if (liveMapped.length > 0) return liveMapped;

    return RSS_ITEMS.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      pubDate: item.pubDate,
      link: item.link,
      sourceName: item.sourceName || 'College Company',
    }));
  }, [feedFilter, activeLiveItems]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts; URL remains selectable
    }
  };

  const readers = [
    {
      name: 'Feedly',
      description: 'Add to Feedly feed reader',
      url: `https://feedly.com/i/subscription/feed/${encodeURIComponent(feedUrl)}`,
    },
    {
      name: 'Inoreader',
      description: 'Subscribe in Inoreader',
      url: `https://www.inoreader.com/?add_feed=${encodeURIComponent(feedUrl)}`,
    },
    {
      name: 'NetNewsWire / Native Client',
      description: 'Open via feed:// protocol',
      url: `feed://${feedUrlWithoutProtocol}`,
    },
    {
      name: 'NewsBlur',
      description: 'Open in NewsBlur web reader',
      url: `https://www.newsblur.com/?url=${encodeURIComponent(feedUrl)}`,
    },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090A0C]/80 font-sans"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="rss-modal-title"
    >
      <div
        ref={dialogRef}
        data-theme="ink"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="cc-popover w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="p-6 border-b border-line flex items-start justify-between gap-4 bg-surface-raised">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[13px] font-bold text-accent">
              <Rss size={14} aria-hidden="true" />
              <span>Live RSS 2.0 Feed</span>
            </div>
            <h2 id="rss-modal-title" className="heading-card">
              Subscribe via News Reader<span className="text-dot">.</span>
            </h2>
            <p className="text-[14px] text-ink-muted leading-relaxed">
              Follow College Company guides and live market sector insights in any RSS reader. Subscribe to the full combined stream or pick a specific sector.
            </p>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-line hover:border-line-strong text-ink-muted hover:text-ink transition-colors cursor-pointer shrink-0"
            aria-label="Close RSS dialog"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Feed Channel Selector */}
          <div className="space-y-2">
            <label htmlFor="rss-channel-select" className="block text-[13px] font-bold text-ink">
              Choose Feed Channel
            </label>
            <select
              id="rss-channel-select"
              value={feedFilter}
              onChange={(e) => {
                setFeedFilter(e.target.value);
                setCopied(false);
              }}
              className="cc-input"
            >
              <option value="all">All Market Sectors + College Company Guides</option>
              <option value="live">Live Market Sectors Only</option>
              <option value="editorial">College Company Guides Only</option>
              {RSS_SECTORS.map((sector) => (
                <option key={sector.id} value={sector.id}>
                  Sector: {sector.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="text-[13px] font-bold text-ink inline-flex items-center gap-1.5">
              <FileCode size={14} aria-hidden="true" className="text-accent" />
              <span>Direct RSS XML URL</span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-surface-raised border border-line-strong p-2.5">
              <div className="flex-1 text-[14px] text-ink truncate px-2 select-all">
                {feedUrl}
              </div>

              <button type="button" onClick={copyToClipboard} className="cc-btn-primary shrink-0">
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy URL'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={relativeFeedPath}
              target="_blank"
              rel="noopener noreferrer"
              className="cc-btn-secondary"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>Open Raw XML</span>
            </a>

            <a
              href={relativeFeedPath}
              download={downloadFilename}
              className="cc-btn-secondary"
            >
              <Download size={14} aria-hidden="true" />
              <span>Download (.xml)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {readers.map((reader) => (
              <a
                key={reader.name}
                href={reader.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[56px] p-3.5 bg-surface-raised border border-line hover:border-line-strong transition-colors flex items-center justify-between gap-3 group"
              >
                <div>
                  <div className="text-[14px] font-bold text-ink group-hover:text-accent transition-colors">
                    {reader.name}
                  </div>
                  <div className="text-[12px] text-ink-muted">{reader.description}</div>
                </div>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="text-accent shrink-0 transition-transform group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-line">
            <div className="text-[13px] font-bold text-ink inline-flex items-center gap-1.5 tabular-nums">
              <Radio size={13} aria-hidden="true" className="text-accent" />
              <span>Latest Items in Selected Feed ({previewItems.length})</span>
            </div>

            <div className="divide-y divide-line border-t border-b border-line max-h-52 overflow-y-auto pr-1">
              {previewItems.map((item) => {
                const safeHref = isSafeHttpUrl(item.link) ? item.link : null;
                return (
                  <div key={item.id} className="py-3 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="text-accent font-bold truncate">
                        {item.category} · {item.sourceName}
                      </span>
                      <span className="text-ink-muted inline-flex items-center gap-1 shrink-0 tabular-nums">
                        <Calendar size={11} aria-hidden="true" />
                        <span>{item.pubDate}</span>
                      </span>
                    </div>
                    {safeHref ? (
                      <a
                        href={safeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] text-ink hover:text-accent font-semibold block leading-snug transition-colors"
                      >
                        {item.title}
                      </a>
                    ) : (
                      <div className="text-[14px] text-ink font-semibold leading-snug">{item.title}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-line bg-surface-raised flex items-center justify-end">
          <button type="button" onClick={onClose} className="cc-btn-secondary">
            Close [Esc]
          </button>
        </div>
      </div>
    </div>
  );
};
