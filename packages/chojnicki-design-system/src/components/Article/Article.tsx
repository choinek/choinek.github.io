import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, Section } from '../../lib/types.js';
import { SectionTileRow } from '../SectionTile/SectionTile.js';

export interface ArticleHeaderProps extends BaseProps {
  /** Section of the article: sets the tile icon and colour. */
  section: Section;
  /** Text beside the tile, e.g. "Tech · Demo". Defaults to the section name. */
  label?: string;
  /** A <Breadcrumbs> trail. Replaces the section tile row. */
  breadcrumbs?: ReactNode;
  /** The page's only h1. */
  title: ReactNode;
  /** Opening sentence under the title. */
  lede?: ReactNode;
  /** Byline text, e.g. "By Adrian Chojnicki". */
  author?: string;
  /** Publication date as ISO 8601 (`<time datetime>`). Omit for pages that are not dated (e.g. an app page, which passes `meta`). */
  date?: string;
  /** Human-readable date shown inside `<time>`. Defaults to the ISO string. */
  dateLabel?: string;
  /** e.g. "12 min read". */
  readingTime?: string;
  /** Replaces the author/date/reading-time line, e.g. the host name of an app (mono). */
  meta?: ReactNode;
  /** Buttons under the lede, e.g. the one primary action of the page. */
  actions?: ReactNode;
}

/** Article header: breadcrumbs (or the section tile row), h1, the byline right under it, then the lede. A hairline closes it. */
export function ArticleHeader({
  section,
  label,
  breadcrumbs,
  title,
  lede,
  author,
  date,
  dateLabel,
  readingTime,
  meta,
  actions,
  className,
  style,
}: ArticleHeaderProps) {
  return (
    <header className={cx('sg-article-head', className)} style={style}>
      {breadcrumbs ?? <SectionTileRow section={section}>{label}</SectionTileRow>}
      <div className="sg-prose">
        <h1>{title}</h1>
      </div>
      <div className="sg-meta">
        {meta ?? (
          <>
            {author && <span>{author}</span>}
            {date && <time dateTime={date}>{dateLabel ?? date}</time>}
            {readingTime && <span>{readingTime}</span>}
          </>
        )}
      </div>
      {lede && (
        <div className="sg-prose">
          <p className="lede">{lede}</p>
        </div>
      )}
      {actions && <div className="sg-article-actions">{actions}</div>}
    </header>
  );
}

export interface ArticleProps extends BaseProps {
  /** An <ArticleHeader>, an optional <Figure>, then the body in <Prose>. */
  children: ReactNode;
}

/** The `<article>` element. */
export function Article({ children, className, style }: ArticleProps) {
  return (
    <article className={className} style={style}>
      {children}
    </article>
  );
}

export interface ArticleLayoutProps extends BaseProps {
  /** Section colour for the whole article page (`data-section`). */
  section: Section;
  /** A table of contents, rendered after the article. Beside it above ~1000px, below it on narrow screens. */
  toc?: ReactNode;
  /** The <Article>. */
  children: ReactNode;
}

/** Grid for the article and its table of contents: prose column plus a 240px column on wide screens. */
export function ArticleLayout({ section, toc, children, className, style }: ArticleLayoutProps) {
  return (
    <div className={cx('sg-article-layout', className)} style={style} data-section={section}>
      {children}
      {toc}
    </div>
  );
}
