import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';

export interface ArticleHeaderProps extends Pick<BaseProps, 'className'> {
  title: ReactNode;
  /** Section or category, above the title. */
  kicker?: ReactNode;
  lead?: ReactNode;
  author?: ReactNode;
  date?: ReactNode;
  readTime?: ReactNode;
}

/** The top of an article: kicker, h1 title, lead paragraph and a meta row. */
export function ArticleHeader({ title, kicker, lead, author, date, readTime, className }: ArticleHeaderProps) {
  const hasMeta = author != null || date != null || readTime != null;
  return (
    <header className={cx('ws-ahead', className)}>
      {kicker != null && <div className="ws-ahead-kicker mono">{kicker}</div>}
      <h1 className="ws-ahead-title article-title">{title}</h1>
      {lead != null && <p className="ws-ahead-lead article-lead">{lead}</p>}
      {hasMeta && (
        <div className="ws-ahead-meta body">
          {author != null && <span className="ws-ahead-author">{author}</span>}
          {date != null && (
            <span>
              <Icon name="calendar" size={14} />
              {date}
            </span>
          )}
          {readTime != null && (
            <span>
              <Icon name="clock" size={14} />
              {readTime}
            </span>
          )}
        </div>
      )}
    </header>
  );
}
