import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ProgramStatus } from '../../src/data/programs';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const SiteBreadcrumbs: React.FC<{
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}> = ({ items, onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <nav aria-label="Breadcrumb" className="text-[14px] font-medium text-ink-muted mb-6">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center min-h-[40px] px-1 text-ink-muted hover:text-ink underline-offset-4 hover:underline transition-colors"
          >
            Home
          </a>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              <li aria-hidden="true" className="text-ink-muted opacity-60">
                <ChevronRight size={14} />
              </li>
              <li>
                {item.href && !isLast ? (
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href!)}
                    className="inline-flex items-center min-h-[40px] px-1 text-ink-muted hover:text-ink underline-offset-4 hover:underline transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className="inline-flex items-center min-h-[40px] px-1 text-ink font-semibold"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

/**
 * Approved Tag primitive: pill outline 1.5px currentColor, Inter 700 12px.
 * Uses "Proposed" on any program not yet operating.
 */
export const ProgramStatusBadge: React.FC<{ status: ProgramStatus }> = ({ status }) => {
  const label = status === 'Live' ? 'Live' : `Proposed · ${status}`;
  return <span className="cc-tag">{label}</span>;
};
