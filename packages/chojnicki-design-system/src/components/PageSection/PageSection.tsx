import type { ReactNode } from 'react';
import { createElement } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface PageSectionProps extends BaseProps {
  /** Id of the heading; the section is named by it. */
  id: string;
  /** The heading. */
  heading: ReactNode;
  /** Heading level. Default 2: the page's h1 is in the hero. */
  level?: 2 | 3;
  children?: ReactNode;
}

/** A band of the page column with a heading above its content (`section.sg-page`). */
export function PageSection({ id, heading, level = 2, className, style, children }: PageSectionProps) {
  return (
    <section className={cx('sg-page', className)} style={style} aria-labelledby={id}>
      {createElement(`h${level}`, { id, className: cx('t-h2', 'sg-page-title') }, heading)}
      {children}
    </section>
  );
}
