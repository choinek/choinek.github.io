import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface TagLinkItem {
  label: ReactNode;
  /** The tag's page. */
  href: string;
}

export interface TagListProps extends BaseProps {
  /** Id of the label; the list points at it with aria-labelledby. */
  id: string;
  /** Visible label above the list, for example "Topics in this post". */
  label: ReactNode;
  tags: ReadonlyArray<TagLinkItem>;
}

/** Topic links: a labelled list of links to tag pages. */
export function TagList({ id, label, tags, className, style }: TagListProps) {
  return (
    <div className={className} style={style}>
      <p className="sg-label sg-tags-label" id={id}>
        {label}
      </p>
      <ul className="sg-tags" aria-labelledby={id}>
        {tags.map((t) => (
          <li key={t.href}>
            <a className="sg-tag" href={t.href}>
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface TagFilterItem {
  /** Machine value used by the behaviour and the `data-tags` of the filtered items. */
  value: string;
  label: ReactNode;
  /** Number of posts, shown in mono. */
  count?: number;
  /** Starts pressed. */
  pressed?: boolean;
  /** Without JavaScript the chip is a plain link to this page (the tag's own page). With it, the chip is a button. */
  href?: string;
}

export interface TagFilterProps extends BaseProps {
  /** Id of the label; the group points at it with aria-labelledby. The status line is `${id}-status`. */
  id: string;
  /** Visible label above the chips, for example "Filter posts". */
  label: ReactNode;
  tags: ReadonlyArray<TagFilterItem>;
  /** CSS selector of the container whose children carry `data-tags="a b c"`. When set, the behaviour hides non-matching children. */
  target?: string;
  /** Announced after filtering. `{count}` and `{tags}` are replaced. Default "{count} posts about {tags}". */
  statusTemplate?: string;
}

/**
 * Filter chips with a visible pressed state. Chips with an `href` are plain links without JavaScript;
 * behaviors/tags turns them into toggle buttons (role="button", aria-pressed). Chips without `href` render as buttons.
 */
export function TagFilter({ id, label, tags, target, statusTemplate, className, style }: TagFilterProps) {
  return (
    <div
      role="group"
      aria-labelledby={id}
      className={className}
      style={style}
      data-sg-tags
      data-target={target}
      data-status-template={statusTemplate}
    >
      <p className="sg-label sg-tags-label" id={id}>
        {label}
      </p>
      <ul className="sg-tags">
        {tags.map((t) => {
          const content = (
            <>
              {t.label}
              {t.count !== undefined ? (
                <>
                  {' '}
                  <small>{t.count}</small>
                </>
              ) : null}
            </>
          );
          return (
            <li key={t.value}>
              {t.href ? (
                <a
                  className="sg-tag"
                  href={t.href}
                  data-tag={t.value}
                  data-pressed={t.pressed ? 'true' : undefined}
                >
                  {content}
                </a>
              ) : (
                <button className="sg-tag" type="button" aria-pressed={t.pressed ? 'true' : 'false'} data-tag={t.value}>
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <p role="status" id={`${id}-status`} className="sg-tags-status" data-sg-tags-status />
    </div>
  );
}
