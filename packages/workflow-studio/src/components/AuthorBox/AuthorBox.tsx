import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { SocialItem } from '../../lib/networks.js';
import type { BaseProps } from '../../lib/types.js';
import { SocialLinks } from '../SocialLinks/index.js';

export interface AuthorBoxProps extends Pick<BaseProps, 'className'> {
  name: string;
  role?: ReactNode;
  /** Image URL; the name's initials show without it. */
  avatar?: string;
  links?: SocialItem[];
  /** The bio. */
  children?: ReactNode;
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/** "About the author" card with avatar or initials, role, bio and links. */
export function AuthorBox({ name, role, avatar, links, children, className }: AuthorBoxProps) {
  return (
    <aside className={cx('ws-author', className)} aria-label="About the author">
      <div className="ws-author-avatar heading">{avatar ? <img src={avatar} alt="" /> : initialsOf(String(name || ''))}</div>
      <div className="ws-author-body">
        <div className="label">{name}</div>
        {role != null && <div className="ws-author-role body">{role}</div>}
        {children != null && <p className="ws-author-bio body">{children}</p>}
        {links && links.length > 0 && <SocialLinks items={links} />}
      </div>
    </aside>
  );
}
