export type RssSectorId =
  | 'creator-economy'
  | 'nil-sports'
  | 'esports-gaming'
  | 'drones-sim'
  | 'immersive-tech'
  | 'compliance-tax-ed';

export interface RssSectorMeta {
  id: RssSectorId;
  label: string;
  shortLabel: string;
  description: string;
  accentColor: string;
}

export const RSS_SECTORS: readonly RssSectorMeta[] = [
  {
    id: 'creator-economy',
    label: 'Creator Economy & Media',
    shortLabel: 'Creator Economy',
    description: 'Digital storytelling platforms, creator monetization, agencies, and media business models.',
    accentColor: '#E8C98B',
  },
  {
    id: 'nil-sports',
    label: 'NIL & College Sports',
    shortLabel: 'NIL & Sports',
    description: 'Name, image, and likeness policy, college athletics economics, and campus sponsorships.',
    accentColor: '#68D391',
  },
  {
    id: 'esports-gaming',
    label: 'Esports & Gaming',
    shortLabel: 'Esports & Gaming',
    description: 'Collegiate and global esports leagues, gaming industry shifts, and broadcast partnerships.',
    accentColor: '#38BDF8',
  },
  {
    id: 'drones-sim',
    label: 'Drones & Sim Racing',
    shortLabel: 'Drones & Sim',
    description: 'FPV drone racing, FAA updates, commercial UAV tech, and virtual motorsport leagues.',
    accentColor: '#F59E0B',
  },
  {
    id: 'immersive-tech',
    label: 'Immersive Tech & XR',
    shortLabel: 'Immersive Tech',
    description: 'Virtual reality, spatial media, live production innovations, and interactive experiences.',
    accentColor: '#A78BFA',
  },
  {
    id: 'compliance-tax-ed',
    label: 'Compliance, Tax & Higher Ed',
    shortLabel: 'Compliance & Ed',
    description: 'FTC endorsement guidance, tax policy developments, and higher education institutional trends.',
    accentColor: '#34D399',
  },
] as const;

export const VALID_SECTOR_IDS = new Set<string>(RSS_SECTORS.map((s) => s.id));

export function getSectorMeta(sectorId: string): RssSectorMeta | undefined {
  return RSS_SECTORS.find((s) => s.id === sectorId);
}

export interface LiveRssItem {
  id: string;
  title: string;
  summary: string;
  link: string;
  pubDate: string;
  publishedIso: string;
  publishedTimestamp: number;
  sectorId: RssSectorId;
  sectorLabel: string;
  sourceId: string;
  sourceName: string;
  sourceHomeUrl: string;
  author?: string;
}

export interface LiveFeedSourceStatus {
  id: string;
  name: string;
  sectorId: RssSectorId;
  sectorLabel: string;
  homeUrl: string;
  active: boolean;
  itemCount: number;
  lastUpdated: string | null;
}

export interface LiveRssResponse {
  success: boolean;
  fetchedAt: string;
  cached: boolean;
  nextRefreshAllowedAt: string;
  totalItems: number;
  activeSourceCount: number;
  totalSourceCount: number;
  sectorCounts: Record<string, number>;
  sources: LiveFeedSourceStatus[];
  items: LiveRssItem[];
}

export function isSafeHttpUrl(raw: string | undefined | null): boolean {
  if (!raw || typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
