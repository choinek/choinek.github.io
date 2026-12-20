import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, Section } from '../../lib/types.js';

export interface PostCardProps extends BaseProps {
  /** Eyebrow naming the section or pillar, e.g. "Tech · Demo". Colour never carries the meaning alone. */
  label: string;
  /** Post title (the link text). */
  title: string;
  /** Post URL. */
  href: string;
  /** One or two sentences, at most 160 characters. */
  excerpt: ReactNode;
  /** Publication date as ISO 8601 (`<time datetime>`), e.g. "2026-11-21". */
  date: string;
  /** Human-readable date shown inside `<time>`. Defaults to the ISO string. */
  dateLabel?: string;
  /** e.g. "12 min read". */
  readingTime?: string;
  /** Section colour (`data-section`). */
  section?: Section;
  /** Heading level of the title: 2 where cards are the page's main headings, 3 under a section heading. */
  headingLevel?: 2 | 3;
}

/** Blog post teaser: eyebrow, linked title, excerpt and a mono meta line (`article.sg-card`). */
export function PostCard({
  label,
  title,
  href,
  excerpt,
  date,
  dateLabel,
  readingTime,
  section,
  headingLevel = 3,
  className,
  style,
}: PostCardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className={cx('sg-card', className)} style={style} data-section={section}>
      <p className="sg-label">{label}</p>
      <Heading>
        <a href={href}>{title}</a>
      </Heading>
      <p>{excerpt}</p>
      <div className="sg-meta">
        <time dateTime={date}>{dateLabel ?? date}</time>
        {readingTime && ` · ${readingTime}`}
      </div>
    </article>
  );
}
