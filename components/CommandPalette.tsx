import React, { useState, useMemo, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
  BookOpen,
  Trophy,
  DollarSign,
  ShieldCheck,
  Compass,
  Radio,
} from 'lucide-react';
import { PROGRAMS, DOOR_META, DoorKey, ProgramStatus } from '../src/data/programs';
import { RESEARCH_WIRE_ITEMS } from '../src/rssData';
import { useModalA11y } from './public/useModalA11y';
import { ProgramStatusBadge } from './public/SiteBreadcrumbs';

export interface SearchIndexItem {
  id: string;
  title: string;
  doorOrSection: 'Learn' | 'Compete' | 'Earn' | 'Trust' | 'About & Info' | 'Research Wire';
  description: string;
  status?: ProgramStatus;
  path: string;
  hash?: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigatePath: (path: string, hash?: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigatePath,
}) => {
  const [query, setQuery] = useState('');
  const [selectedDoor, setSelectedDoor] = useState<string>('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useModalA11y(isOpen, onClose, dialogRef, inputRef);

  React.useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedDoor('All');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const allItems: SearchIndexItem[] = useMemo(() => {
    const list: SearchIndexItem[] = [];

    // 1. The 4 Doors
    (['learn', 'compete', 'earn', 'trust'] as DoorKey[]).forEach((key) => {
      const door = DOOR_META[key];
      list.push({
        id: `door-${key}`,
        title: `${door.label} Door Overview`,
        doorOrSection: door.label,
        description: door.headline,
        path: door.path,
      });
    });

    // 2. All 14 Real Program Pages
    PROGRAMS.forEach((p) => {
      list.push({
        id: `prog-${p.id}`,
        title: p.name,
        doorOrSection: p.doorLabel,
        description: p.oneLine,
        status: p.status,
        path: p.path,
      });
    });

    // 3. Key Site Pages
    list.push(
      {
        id: 'page-institutions',
        title: 'For Institutions & Partners',
        doorOrSection: 'About & Info',
        description: 'Micro-course cohorts, open club competitions, and campus pilot options.',
        path: '/institutions',
      },
      {
        id: 'page-investors',
        title: 'Investor Relations — Request Information',
        doorOrSection: 'About & Info',
        description: 'Secondary path for background information inquiries.',
        path: '/institutions/investors',
      },
      {
        id: 'page-about',
        title: 'About College Company',
        doorOrSection: 'About & Info',
        description: 'Founded and led by Kevin Mitchell in the Boston area, Massachusetts.',
        path: '/about',
      },
      {
        id: 'page-contact',
        title: 'Contact Us',
        doorOrSection: 'About & Info',
        description: 'Email info@college.company or send a message without an account.',
        path: '/contact',
      },
      {
        id: 'page-research-wire',
        title: 'Research Wire — Articles & Guides',
        doorOrSection: 'Research Wire',
        description: 'Plain-English guides on creator careers, NIL taxes, and Student-First sponsorships.',
        path: '/intelligence',
      },
      {
        id: 'page-market-wire',
        title: 'Market Wire — Policy & Program Updates',
        doorOrSection: 'Research Wire',
        description: 'Reference briefs on FTC disclosure rules, IRS thresholds, and campus clubs.',
        path: '/intelligence/market-wire',
      },
      {
        id: 'page-privacy',
        title: 'Privacy Policy',
        doorOrSection: 'About & Info',
        description: 'How College Company handles contact and update requests.',
        path: '/privacy',
      },
      {
        id: 'page-terms',
        title: 'Terms of Use',
        doorOrSection: 'About & Info',
        description: 'Educational disclaimers and development-preview terms.',
        path: '/terms',
      }
    );

    // 4. Individual Research Wire Items
    RESEARCH_WIRE_ITEMS.forEach((item) => {
      const targetPath = item.kind === 'article' ? '/intelligence' : '/intelligence/market-wire';
      list.push({
        id: `wire-${item.id}`,
        title: item.title,
        doorOrSection: 'Research Wire',
        description: item.subtitle,
        path: targetPath,
        hash: item.id,
      });
    });

    return list;
  }, []);

  const categories = ['All', 'Learn', 'Compete', 'Earn', 'Trust', 'About & Info', 'Research Wire'];

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesDoor = selectedDoor === 'All' || item.doorOrSection === selectedDoor;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.doorOrSection.toLowerCase().includes(q) ||
        (item.status && item.status.toLowerCase().includes(q));
      return matchesDoor && matchesQuery;
    });
  }, [allItems, query, selectedDoor]);

  const selectResult = (item: SearchIndexItem) => {
    onClose();
    onNavigatePath(item.path, item.hash);
  };

  React.useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeRow = listRef.current.children[selectedIndex] as HTMLElement | undefined;
    if (activeRow && typeof activeRow.scrollIntoView === 'function') {
      activeRow.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, selectedIndex]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length === 0 ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
      );
    } else if (e.key === 'Enter') {
      const activeEl = document.activeElement;
      if (activeEl === inputRef.current && filteredItems[selectedIndex]) {
        e.preventDefault();
        selectResult(filteredItems[selectedIndex]);
      }
    }
  };

  const getSectionIcon = (section: SearchIndexItem['doorOrSection']) => {
    switch (section) {
      case 'Learn':
        return <BookOpen size={16} aria-hidden="true" className="text-accent" />;
      case 'Compete':
        return <Trophy size={16} aria-hidden="true" className="text-accent" />;
      case 'Earn':
        return <DollarSign size={16} aria-hidden="true" className="text-accent" />;
      case 'Trust':
        return <ShieldCheck size={16} aria-hidden="true" className="text-accent" />;
      case 'Research Wire':
        return <Radio size={16} aria-hidden="true" className="text-accent" />;
      default:
        return <Compass size={16} aria-hidden="true" className="text-ink-muted" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4 bg-[#090A0C]/80"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search College.Company"
    >
      <div
        ref={dialogRef}
        data-theme="ink"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleListKeyDown}
        className="cc-popover w-full max-w-2xl overflow-hidden flex flex-col max-h-[84vh]"
      >
        {/* Search Input Bar */}
        <div className="px-5 py-3.5 border-b border-line flex items-center gap-3 bg-surface-raised">
          <Search size={18} aria-hidden="true" className="text-accent shrink-0" />
          <label htmlFor="site-search-input" className="sr-only">
            Search programs, courses, leagues, and guides
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search Learn, Compete, Earn, Trust, or pages..."
            className="w-full min-h-[44px] bg-transparent text-ink text-[16px] placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-line hover:border-line-strong text-ink-muted hover:text-ink transition-colors cursor-pointer shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Category Tabs */}
        <div
          className="px-5 py-3 border-b border-line bg-surface flex items-center gap-2 overflow-x-auto"
          role="group"
          aria-label="Filter results by section"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedDoor === cat}
              onClick={() => {
                setSelectedDoor(cat);
                setSelectedIndex(0);
              }}
              className="cc-chip !min-h-[34px] !px-3.5 !text-[13px]"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Results */}
        <div ref={listRef} className="overflow-y-auto divide-y divide-line">
          {filteredItems.length === 0 ? (
            <div className="py-12 px-5 text-center text-ink-muted text-[16px]">
              No programs or pages matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <a
                  key={item.id}
                  href={item.hash ? `${item.path}#${item.hash}` : item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    selectResult(item);
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-5 py-4 flex items-center justify-between gap-4 transition-colors ${
                    isSelected ? 'bg-surface-raised' : 'hover:bg-surface-raised/60'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="p-2 border border-line bg-surface shrink-0 mt-0.5">
                      {getSectionIcon(item.doorOrSection)}
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-ink text-[16px] leading-snug">
                          {item.title}
                        </span>
                        <span className="text-[12px] font-bold text-accent">
                          {item.doorOrSection}
                        </span>
                        {item.status && <ProgramStatusBadge status={item.status} />}
                      </div>
                      <p className="text-[14px] text-ink-muted line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform ${
                      isSelected ? 'text-accent translate-x-0.5' : 'text-ink-muted'
                    }`}
                  />
                </a>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-5 py-3 bg-surface-raised border-t border-line flex items-center justify-between text-[12px] text-ink-muted tabular-nums">
          <span>Use ↑↓ and Enter to navigate · Esc to close</span>
          <span>{filteredItems.length} pages &amp; programs</span>
        </div>
      </div>
    </div>
  );
};
