import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, Section } from '../../lib/types.js';

export interface LinkCardProps extends BaseProps {
  /** Mono eyebrow, e.g. "Finance". */
  label: string;
  /** The card title (the link text). */
  title: string;
  /** Where the card goes. The title link covers the whole card. */
  href: string;
  /** One or two sentences. */
  description: ReactNode;
  /** Mono meta line, e.g. the host name. */
  meta?: ReactNode;
  section?: Section;
  /** Heading level of the title. Default 2. */
  headingLevel?: 2 | 3;
}

/** A teaser for anything that is not a dated post: eyebrow, linked title, description and a mono meta line (`article.sg-card`). */
export function LinkCard({ label, title, href, description, meta, section, headingLevel = 2, className, style }: LinkCardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className={cx('sg-card', className)} style={style} data-section={section}>
      <p className="sg-label">{label}</p>
      <Heading>
        <a href={href}>{title}</a>
      </Heading>
      <p>{description}</p>
      {meta ? <div className="sg-meta">{meta}</div> : null}
    </article>
  );
}
