import React from 'react';

/**
 * Clean, zero-dependency Markdown renderer for Research Wire articles.
 * Reads strictly from semantic theme CSS variables so it renders legibly
 * on ink, chalk, or cobalt section themes.
 */

function renderInline(
  text: string,
  onNavigate?: (path: string) => void
): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const splitIdx = part.indexOf('](');
      const label = part.slice(1, splitIdx);
      const url = part.slice(splitIdx + 2, -1);
      const safeHref = /^https?:\/\//i.test(url) || url.startsWith('/') ? url : '#';
      const isExternal = /^https?:\/\//i.test(safeHref);
      return (
        <a
          key={idx}
          href={safeHref}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          onClick={
            !isExternal && onNavigate && safeHref.startsWith('/')
              ? (e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate(safeHref);
                }
              : undefined
          }
          className="cc-link font-medium"
        >
          {label}
        </a>
      );
    }

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-ink">
          {renderInline(part.slice(2, -2), onNavigate)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="font-serif italic text-[1.06em] text-ink">
          {renderInline(part.slice(1, -1), onNavigate)}
        </em>
      );
    }

    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 bg-surface-raised border border-line text-[0.9em] text-ink font-semibold"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const MarkdownContent: React.FC<{
  content: string;
  className?: string;
  onNavigate?: (path: string) => void;
}> = ({ content, className = '', onNavigate }) => {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push(
        <blockquote key={`bq-${i}`} className="cc-pull-quote my-4">
          {renderInline(quoteLines.join(' '), onNavigate)}
        </blockquote>
      );
      continue;
    }

    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="heading-card pt-6 text-ink"
        >
          {renderInline(line.slice(4), onNavigate)}
        </h3>
      );
      i++;
      continue;
    }

    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="heading-h2 pt-8 pb-2 border-b border-line text-ink"
        >
          {renderInline(line.slice(3), onNavigate)}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith('# ')) {
      blocks.push(
        <h2
          key={`h1-${i}`}
          className="heading-h2 pt-8 text-ink"
        >
          {renderInline(line.slice(2), onNavigate)}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (cur.startsWith('- ') || cur.startsWith('* ')) {
          items.push(cur.slice(2).trim());
          i++;
        } else {
          break;
        }
      }
      blocks.push(
        <ul key={`ul-${i}`} className="space-y-3 border-t border-line pt-4 max-w-[62ch]">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-[17px] leading-[1.55] text-ink">
              <span aria-hidden="true" className="text-dot font-extrabold mt-[1px]">·</span>
              <span>{renderInline(item, onNavigate)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (/^\d+\.\s+/.test(cur)) {
          items.push(cur.replace(/^\d+\.\s+/, '').trim());
          i++;
        } else {
          break;
        }
      }
      blocks.push(
        <ol key={`ol-${i}`} className="space-y-3 border-t border-line pt-4 max-w-[62ch] tabular-nums">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-[17px] leading-[1.55] text-ink">
              <span className="font-bold text-accent shrink-0 w-5">{idx + 1}.</span>
              <span>{renderInline(item, onNavigate)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    const paraLines: string[] = [];
    while (i < lines.length) {
      const cur = lines[i].trim();
      if (
        !cur ||
        cur.startsWith('#') ||
        cur.startsWith('> ') ||
        cur.startsWith('- ') ||
        cur.startsWith('* ') ||
        /^\d+\.\s+/.test(cur)
      ) {
        break;
      }
      paraLines.push(cur);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push(
        <p key={`p-${i}`} className="body-copy text-ink">
          {renderInline(paraLines.join(' '), onNavigate)}
        </p>
      );
    }
  }

  return <div className={`space-y-4 ${className}`}>{blocks}</div>;
};
