import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { PostCard, type PostCardProps } from '../PostCard/PostCard.js';
import { LinkCard, type LinkCardProps } from '../LinkCard/LinkCard.js';

export interface CardGridProps extends BaseProps {
  /** One card per entry; each is wrapped in a list item. */
  children: ReactNode[];
}

/** A responsive grid of cards: a list of equal-height cards, as many columns as fit (min 320px). */
export function CardGrid({ children, className, style }: CardGridProps) {
  return (
    <ul className={cx('sg-card-grid', className)} style={style} role="list">
      {children.map((child, i) => (
        <li key={i}>{child}</li>
      ))}
    </ul>
  );
}

export interface PostGridProps extends BaseProps {
  posts: ReadonlyArray<PostCardProps>;
}

/** A CardGrid of PostCards. */
export function PostGrid({ posts, className, style }: PostGridProps) {
  return (
    <CardGrid className={className} style={style}>
      {posts.map((p) => (
        <PostCard key={p.href} {...p} />
      ))}
    </CardGrid>
  );
}

export interface LinkGridProps extends BaseProps {
  items: ReadonlyArray<LinkCardProps>;
}

/** A CardGrid of LinkCards. */
export function LinkGrid({ items, className, style }: LinkGridProps) {
  return (
    <CardGrid className={className} style={style}>
      {items.map((p) => (
        <LinkCard key={p.href} {...p} />
      ))}
    </CardGrid>
  );
}
