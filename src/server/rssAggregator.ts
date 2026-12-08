import crypto from 'crypto';
import {
  RSS_SECTORS,
  VALID_SECTOR_IDS,
  getSectorMeta,
  type RssSectorId,
  type LiveRssItem,
  type LiveFeedSourceStatus,
  type LiveRssResponse,
} from '../rssSectors.ts';
import { RSS_ITEMS, type RssItem } from '../rssData.ts';

interface SectorFeedDefinition {
  id: string;
  name: string;
  sectorId: RssSectorId;
  feedUrl: string;
  homeUrl: string;
  maxItems: number;
}

/**
 * Strictly hardcoded HTTPS allowlist of public RSS/Atom feeds covering
 * College Company's key market sectors. Never fetches user-supplied URLs.
 */
export const SECTOR_FEEDS: readonly SectorFeedDefinition[] = [
  // Creator Economy & Media
  {
    id: 'tubefilter',
    name: 'Tubefilter',
    sectorId: 'creator-economy',
    feedUrl: 'https://www.tubefilter.com/feed/',
    homeUrl: 'https://www.tubefilter.com',
    maxItems: 6,
  },
  {
    id: 'digiday',
    name: 'Digiday',
    sectorId: 'creator-economy',
    feedUrl: 'https://digiday.com/feed/',
    homeUrl: 'https://digiday.com',
    maxItems: 6,
  },
  {
    id: 'social-media-today',
    name: 'Social Media Today',
    sectorId: 'creator-economy',
    feedUrl: 'https://www.socialmediatoday.com/feeds/news/',
    homeUrl: 'https://www.socialmediatoday.com',
    maxItems: 6,
  },
  // NIL & College Sports
  {
    id: 'on3-nil',
    name: 'On3 NIL',
    sectorId: 'nil-sports',
    feedUrl: 'https://www.on3.com/nil/feed/',
    homeUrl: 'https://www.on3.com/nil',
    maxItems: 8,
  },
  {
    id: 'sportico',
    name: 'Sportico',
    sectorId: 'nil-sports',
    feedUrl: 'https://www.sportico.com/feed/',
    homeUrl: 'https://www.sportico.com',
    maxItems: 6,
  },
  {
    id: 'front-office-sports',
    name: 'Front Office Sports',
    sectorId: 'nil-sports',
    feedUrl: 'https://frontofficesports.com/feed/',
    homeUrl: 'https://frontofficesports.com',
    maxItems: 6,
  },
  // Esports & Gaming
  {
    id: 'esports-insider',
    name: 'Esports Insider',
    sectorId: 'esports-gaming',
    feedUrl: 'https://esportsinsider.com/feed',
    homeUrl: 'https://esportsinsider.com',
    maxItems: 7,
  },
  {
    id: 'gamesindustry',
    name: 'GamesIndustry.biz',
    sectorId: 'esports-gaming',
    feedUrl: 'https://www.gamesindustry.biz/feed',
    homeUrl: 'https://www.gamesindustry.biz',
    maxItems: 6,
  },
  // Drones & Sim Racing
  {
    id: 'dronedj',
    name: 'DroneDJ',
    sectorId: 'drones-sim',
    feedUrl: 'https://dronedj.com/feed/',
    homeUrl: 'https://dronedj.com',
    maxItems: 6,
  },
  {
    id: 'dronelife',
    name: 'DRONELIFE',
    sectorId: 'drones-sim',
    feedUrl: 'https://dronelife.com/feed/',
    homeUrl: 'https://dronelife.com',
    maxItems: 6,
  },
  {
    id: 'traxion',
    name: 'Traxion.gg',
    sectorId: 'drones-sim',
    feedUrl: 'https://traxion.gg/feed/',
    homeUrl: 'https://traxion.gg',
    maxItems: 6,
  },
  // Immersive Tech & XR
  {
    id: 'road-to-vr',
    name: 'Road to VR',
    sectorId: 'immersive-tech',
    feedUrl: 'https://www.roadtovr.com/feed/',
    homeUrl: 'https://www.roadtovr.com',
    maxItems: 7,
  },
  // Compliance, Tax & Higher Ed
  {
    id: 'ftc-business-blog',
    name: 'FTC Business Blog',
    sectorId: 'compliance-tax-ed',
    feedUrl: 'https://www.ftc.gov/feeds/blog-business.xml',
    homeUrl: 'https://www.ftc.gov/business-guidance/blog',
    maxItems: 6,
  },
  {
    id: 'ftc-consumer',
    name: 'FTC Consumer Protection',
    sectorId: 'compliance-tax-ed',
    feedUrl: 'https://www.ftc.gov/feeds/press-release-consumer-protection.xml',
    homeUrl: 'https://www.ftc.gov',
    maxItems: 6,
  },
  {
    id: 'tax-foundation',
    name: 'Tax Foundation',
    sectorId: 'compliance-tax-ed',
    feedUrl: 'https://taxfoundation.org/feed/',
    homeUrl: 'https://taxfoundation.org',
    maxItems: 5,
  },
  {
    id: 'higher-ed-dive',
    name: 'Higher Ed Dive',
    sectorId: 'compliance-tax-ed',
    feedUrl: 'https://www.highereddive.com/feeds/news/',
    homeUrl: 'https://www.highereddive.com',
    maxItems: 6,
  },
] as const;

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const MANUAL_REFRESH_COOLDOWN_MS = 60 * 1000; // 60 seconds minimum between upstream refetches
const FETCH_TIMEOUT_MS = 6000;
const MAX_FEED_BYTES = 1_500_000; // 1.5 MB cap per upstream feed

interface CachedFeedSlice {
  items: LiveRssItem[];
  lastUpdated: string;
}

interface AggregatorCache {
  fetchedAtMs: number;
  items: LiveRssItem[];
  sources: LiveFeedSourceStatus[];
}

const perSourceCache = new Map<string, CachedFeedSlice>();
let globalCache: AggregatorCache | null = null;
let inflightPromise: Promise<AggregatorCache> | null = null;

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  mdash: '—',
  ndash: '–',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  hellip: '…',
  copy: '©',
  reg: '®',
  trade: '™',
  bull: '•',
  middot: '·',
  euro: '€',
  pound: '£',
  deg: '°',
  times: '×',
};

function decodeEntities(input: string): string {
  // Decode up to two passes for feeds that double-encode RSS descriptions (e.g. &amp;rsquo;)
  let result = input;
  for (let pass = 0; pass < 2; pass++) {
    const next = result.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (full, body: string) => {
      if (body.startsWith('#x') || body.startsWith('#X')) {
        const code = Number.parseInt(body.slice(2), 16);
        if (Number.isFinite(code) && code >= 0x20 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)) {
          return String.fromCodePoint(code);
        }
        return ' ';
      }
      if (body.startsWith('#')) {
        const code = Number.parseInt(body.slice(1), 10);
        if (Number.isFinite(code) && code >= 0x20 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)) {
          return String.fromCodePoint(code);
        }
        return ' ';
      }
      const lower = body.toLowerCase();
      return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, lower) ? NAMED_ENTITIES[lower] : full;
    });
    if (next === result) break;
    result = next;
  }
  return result;
}

function unwrapCdata(raw: string): string {
  return raw.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
}

function toPlainText(raw: string, maxLen = 240): string {
  if (!raw) return '';
  const unwrapped = unwrapCdata(raw);
  // Strip script/style blocks first, then any HTML tags, then decode entities and re-strip in case of encoded tags
  const withoutScripts = unwrapped
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  const decodedOnce = decodeEntities(withoutScripts.replace(/<[^>]+>/g, ' '));
  const clean = decodedOnce
    .replace(/<[^>]+>/g, ' ')
    .replace(/\bThe post\b[\s\S]*?\bappeared first on\b[\s\S]*$/i, '')
    .replace(/\bContinue reading\b\.{0,3}$/i, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > maxLen * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,;:\-–—]+$/, '').trim()}…`;
}

function isPrivateOrLocalHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    return true;
  }
  if (host === '::1' || host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:')) {
    return true;
  }
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }
  return false;
}

function sanitizeExternalUrl(raw: string, baseHomeUrl?: string): string | null {
  const cleaned = decodeEntities(unwrapCdata(raw)).trim();
  if (!cleaned) return null;
  try {
    const parsed = baseHomeUrl ? new URL(cleaned, baseHomeUrl) : new URL(cleaned);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (isPrivateOrLocalHost(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function extractTagContent(block: string, tagNames: string[]): string {
  for (const tag of tagNames) {
    const escaped = tag.replace(/[:.]/g, '\\$&');
    const regex = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i');
    const match = block.match(regex);
    if (match && match[1] && match[1].trim()) {
      return match[1].trim();
    }
  }
  return '';
}

function extractAtomLink(block: string): string {
  const alternate = block.match(/<link\b[^>]*\brel=["']alternate["'][^>]*\bhref=["']([^"']+)["'][^>]*\/?>/i);
  if (alternate?.[1]) return alternate[1];
  const alternateRev = block.match(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*\brel=["']alternate["'][^>]*\/?>/i);
  if (alternateRev?.[1]) return alternateRev[1];
  const anyHref = block.match(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*\/?>/i);
  if (anyHref?.[1]) return anyHref[1];
  return extractTagContent(block, ['link', 'guid', 'id']);
}

function parseTimestamp(dateStr: string): number {
  if (!dateStr) return 0;
  const cleaned = unwrapCdata(dateStr).trim();
  const parsed = Date.parse(cleaned);
  if (Number.isFinite(parsed)) return parsed;
  return 0;
}

function parseFeedXml(xml: string, feed: SectorFeedDefinition): LiveRssItem[] {
  const sectorMeta = getSectorMeta(feed.sectorId);
  const sectorLabel = sectorMeta?.label || feed.sectorId;
  const items: LiveRssItem[] = [];

  const isAtom = /<feed[\s>]/i.test(xml.slice(0, 1200)) && !/<item[\s>]/i.test(xml);
  const blockRegex = isAtom ? /<entry\b[^>]*>([\s\S]*?)<\/entry>/gi : /<item\b[^>]*>([\s\S]*?)<\/item>/gi;

  let match: RegExpExecArray | null;
  while ((match = blockRegex.exec(xml)) !== null) {
    const block = match[1];
    const rawTitle = extractTagContent(block, ['title']);
    const title = toPlainText(rawTitle, 180);
    if (!title || title.length < 4) continue;

    const rawLink = isAtom ? extractAtomLink(block) : extractTagContent(block, ['link']) || extractAtomLink(block);
    const link = sanitizeExternalUrl(rawLink, feed.homeUrl);
    if (!link) continue;

    const rawSummary = extractTagContent(block, [
      'description',
      'summary',
      'content:encoded',
      'content',
      'media:description',
    ]);
    const summary = toPlainText(rawSummary, 230) || `Latest ${sectorLabel.toLowerCase()} dispatch from ${feed.name}.`;

    const rawDate = extractTagContent(block, ['pubDate', 'published', 'updated', 'dc:date', 'date']);
    const ts = parseTimestamp(rawDate);
    const effectiveTs = ts > 0 ? ts : Date.now() - items.length * 60_000;
    const dateObj = new Date(effectiveTs);

    const rawAuthorBlock = extractTagContent(block, ['dc:creator', 'author']);
    const nestedAuthorName = rawAuthorBlock ? extractTagContent(rawAuthorBlock, ['name']) : '';
    const author = toPlainText(nestedAuthorName || rawAuthorBlock, 80) || undefined;

    const hash = crypto.createHash('sha1').update(`${feed.id}:${link}`).digest('hex').slice(0, 12);

    items.push({
      id: `rss-${feed.id}-${hash}`,
      title,
      summary,
      link,
      pubDate: dateObj.toUTCString(),
      publishedIso: dateObj.toISOString(),
      publishedTimestamp: effectiveTs,
      sectorId: feed.sectorId,
      sectorLabel,
      sourceId: feed.id,
      sourceName: feed.name,
      sourceHomeUrl: feed.homeUrl,
      author,
    });

    if (items.length >= feed.maxItems) break;
  }

  return items;
}

async function readLimitedText(response: Response, maxBytes: number): Promise<string> {
  if (!response.body) {
    const txt = await response.text();
    return txt.slice(0, maxBytes);
  }
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      if (total + value.byteLength > maxBytes) {
        chunks.push(value.subarray(0, Math.max(0, maxBytes - total)));
        total = maxBytes;
        break;
      }
      chunks.push(value);
      total += value.byteLength;
    }
  } finally {
    reader.cancel().catch(() => {});
  }
  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder('utf-8', { fatal: false }).decode(combined);
}

async function fetchSingleFeed(feed: SectorFeedDefinition): Promise<{
  items: LiveRssItem[];
  status: LiveFeedSourceStatus;
}> {
  const sectorLabel = getSectorMeta(feed.sectorId)?.label || feed.sectorId;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(feed.feedUrl, {
      method: 'GET',
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'CollegeCompanyRSS/1.0 (+https://college.company/rss.xml)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.1',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    // Verify final redirected URL stayed on safe public HTTP(S)
    if (response.url && !sanitizeExternalUrl(response.url)) {
      throw new Error('Blocked unsafe redirect target');
    }

    const xml = await readLimitedText(response, MAX_FEED_BYTES);
    const parsedItems = parseFeedXml(xml, feed);

    if (parsedItems.length === 0) {
      throw new Error('No parseable items returned');
    }

    const nowIso = new Date().toISOString();
    perSourceCache.set(feed.id, { items: parsedItems, lastUpdated: nowIso });

    return {
      items: parsedItems,
      status: {
        id: feed.id,
        name: feed.name,
        sectorId: feed.sectorId,
        sectorLabel,
        homeUrl: feed.homeUrl,
        active: true,
        itemCount: parsedItems.length,
        lastUpdated: nowIso,
      },
    };
  } catch {
    const fallback = perSourceCache.get(feed.id);
    if (fallback && fallback.items.length > 0) {
      return {
        items: fallback.items,
        status: {
          id: feed.id,
          name: feed.name,
          sectorId: feed.sectorId,
          sectorLabel,
          homeUrl: feed.homeUrl,
          active: true,
          itemCount: fallback.items.length,
          lastUpdated: fallback.lastUpdated,
        },
      };
    }
    return {
      items: [],
      status: {
        id: feed.id,
        name: feed.name,
        sectorId: feed.sectorId,
        sectorLabel,
        homeUrl: feed.homeUrl,
        active: false,
        itemCount: 0,
        lastUpdated: null,
      },
    };
  } finally {
    clearTimeout(timer);
  }
}

function deduplicateAndSort(items: LiveRssItem[]): LiveRssItem[] {
  const seenLinks = new Set<string>();
  const seenTitles = new Set<string>();
  const deduped: LiveRssItem[] = [];

  const sorted = [...items].sort((a, b) => b.publishedTimestamp - a.publishedTimestamp);
  for (const item of sorted) {
    const normLink = item.link.replace(/[#?].*$/, '').replace(/\/+$/, '').toLowerCase();
    const normTitle = item.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (seenLinks.has(normLink) || seenTitles.has(normTitle)) continue;
    seenLinks.add(normLink);
    seenTitles.add(normTitle);
    deduped.push(item);
  }
  return deduped;
}

async function refreshAllFeeds(): Promise<AggregatorCache> {
  if (inflightPromise) return inflightPromise;

  inflightPromise = (async () => {
    const results = await Promise.all(SECTOR_FEEDS.map((feed) => fetchSingleFeed(feed)));
    const allItems = deduplicateAndSort(results.flatMap((r) => r.items));
    const sources = results.map((r) => r.status);

    const snapshot: AggregatorCache = {
      fetchedAtMs: Date.now(),
      items: allItems,
      sources,
    };
    globalCache = snapshot;
    return snapshot;
  })();

  try {
    return await inflightPromise;
  } finally {
    inflightPromise = null;
  }
}

export async function getLiveRssFeed(options?: {
  sector?: string;
  forceRefresh?: boolean;
  limit?: number;
}): Promise<LiveRssResponse> {
  const now = Date.now();
  const hasCache = globalCache !== null;
  const cacheAge = globalCache ? now - globalCache.fetchedAtMs : Number.POSITIVE_INFINITY;
  const wantsRefresh = options?.forceRefresh === true;
  const canForceRefresh = !hasCache || cacheAge >= MANUAL_REFRESH_COOLDOWN_MS;

  let usedCache = true;
  let snapshot: AggregatorCache;

  if (!hasCache || cacheAge >= CACHE_TTL_MS || (wantsRefresh && canForceRefresh)) {
    usedCache = false;
    snapshot = await refreshAllFeeds();
  } else {
    snapshot = globalCache!;
  }

  const sectorCounts: Record<string, number> = { all: snapshot.items.length };
  for (const s of RSS_SECTORS) {
    sectorCounts[s.id] = 0;
  }
  for (const item of snapshot.items) {
    sectorCounts[item.sectorId] = (sectorCounts[item.sectorId] || 0) + 1;
  }

  const requestedSector = options?.sector && VALID_SECTOR_IDS.has(options.sector) ? options.sector : null;
  const filteredItems = requestedSector
    ? snapshot.items.filter((item) => item.sectorId === requestedSector)
    : snapshot.items;

  const limit =
    typeof options?.limit === 'number' && Number.isFinite(options.limit)
      ? Math.max(1, Math.min(120, Math.floor(options.limit)))
      : 96;

  return {
    success: true,
    fetchedAt: new Date(snapshot.fetchedAtMs).toISOString(),
    cached: usedCache,
    nextRefreshAllowedAt: new Date(snapshot.fetchedAtMs + MANUAL_REFRESH_COOLDOWN_MS).toISOString(),
    totalItems: filteredItems.length,
    activeSourceCount: snapshot.sources.filter((s) => s.active).length,
    totalSourceCount: snapshot.sources.length,
    sectorCounts,
    sources: snapshot.sources,
    items: filteredItems.slice(0, limit),
  };
}

export function warmRssCache(): void {
  if (!globalCache && !inflightPromise) {
    refreshAllFeeds().catch((err) => {
      console.warn('[RSS] Initial cache warm skipped:', err instanceof Error ? err.message : 'unknown error');
    });
  }
}

function escapeXml(unsafe: string): string {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeCdata(value: string): string {
  // Prevent premature CDATA termination sequence injection
  return String(value).replace(/\]\]>/g, ']]]]><![CDATA[>');
}

export async function buildSyndicatedRssXml(options?: {
  siteUrl?: string;
  sector?: string;
  scope?: 'all' | 'editorial' | 'live';
}): Promise<string> {
  const siteUrl = (options?.siteUrl || 'https://college.company').replace(/\/+$/, '');
  const scope = options?.scope === 'editorial' || options?.scope === 'live' ? options.scope : 'all';
  const sector = options?.sector && VALID_SECTOR_IDS.has(options.sector) ? options.sector : undefined;
  const sectorMeta = sector ? getSectorMeta(sector) : undefined;

  const queryParams = new URLSearchParams();
  if (sector) queryParams.set('sector', sector);
  if (scope !== 'all') queryParams.set('scope', scope);
  const qs = queryParams.toString();
  const selfUrl = `${siteUrl}/rss.xml${qs ? `?${qs}` : ''}`;

  const combined: Array<{
    id: string;
    title: string;
    link: string;
    description: string;
    category: string;
    author: string;
    pubDate: string;
    timestamp: number;
    sourceName?: string;
    sourceUrl?: string;
  }> = [];

  if (scope !== 'live' && !sector) {
    RSS_ITEMS.forEach((item: RssItem) => {
      const ts = parseTimestamp(item.pubDate);
      combined.push({
        id: item.id,
        title: item.title,
        link: item.link.startsWith('http') ? item.link : `${siteUrl}${item.link}`,
        description: item.description,
        category: item.category,
        author: `info@college.company (${item.author})`,
        pubDate: item.pubDate,
        timestamp: ts,
        sourceName: item.sourceName || 'College Company',
        sourceUrl: item.sourceUrl || `${siteUrl}/intelligence`,
      });
    });
  }

  if (scope !== 'editorial') {
    const live = await getLiveRssFeed({ sector, limit: sector ? 30 : 45 });
    live.items.forEach((item) => {
      combined.push({
        id: item.id,
        title: item.title,
        link: item.link,
        description: item.summary,
        category: item.sectorLabel,
        author: `info@college.company (${item.author ? `${item.author} via ${item.sourceName}` : item.sourceName})`,
        pubDate: item.pubDate,
        timestamp: item.publishedTimestamp,
        sourceName: item.sourceName,
        sourceUrl: item.sourceHomeUrl,
      });
    });
  }

  combined.sort((a, b) => b.timestamp - a.timestamp);

  const buildDate = new Date().toUTCString();
  const channelTitle = sectorMeta
    ? `College Company | ${sectorMeta.label} RSS Feed`
    : scope === 'editorial'
      ? 'College Company | Research Wire & Guides'
      : 'College Company | Market Sector Insights & Research Wire';

  const channelDescription = sectorMeta
    ? `Live curated RSS insights for ${sectorMeta.label}: ${sectorMeta.description}`
    : 'Live curated market sector insights across Creator Economy, NIL & College Sports, Esports, Drones & Sim Racing, Immersive Tech, and Compliance, Tax & Higher Ed — plus College Company Research Wire briefings.';

  const itemsXml = combined
    .map((item) => {
      const sourceTag =
        item.sourceName && item.sourceUrl
          ? `\n      <source url="${escapeXml(item.sourceUrl)}">${escapeXml(item.sourceName)}</source>`
          : '';
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="false">${escapeXml(item.id)}</guid>
      <pubDate>${escapeXml(item.pubDate)}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <author>${escapeXml(item.author)}</author>
      <description><![CDATA[${safeCdata(item.description)}]]></description>${sourceTag}
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
     xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(channelTitle)}</title>
    <link>${escapeXml(`${siteUrl}/intelligence/market-wire`)}</link>
    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(channelDescription)}</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXml(buildDate)}</lastBuildDate>
    <pubDate>${escapeXml(combined[0]?.pubDate || buildDate)}</pubDate>
    <copyright>© 2026 College Esports Brands. College Company is a brand of College Esports Brands.</copyright>
    <managingEditor>info@college.company (Kevin Mitchell)</managingEditor>
    <webMaster>info@college.company (Kevin Mitchell)</webMaster>
    <ttl>15</ttl>
    <docs>https://www.rssboard.org/rss-specification</docs>
${itemsXml}
  </channel>
</rss>`;
}
