import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import { SECTIONS } from '../../lib/sections.js';
import type { BaseProps, Section } from '../../lib/types.js';
import { SectionTile } from '../SectionTile/SectionTile.js';

export interface SidebarProps extends BaseProps {
  /** Accessible name of the complementary landmark. */
  label?: string;
  /** Up to three <SidebarSection> blocks. */
  children: ReactNode;
}

/** Side column for article and listing pages (`<aside class="sg-side">`). Place it after the content in the DOM. */
export function Sidebar({ label = 'Sidebar', children, className, style }: SidebarProps) {
  return (
    <aside className={cx('sg-side', className)} style={style} aria-label={label}>
      {children}
    </aside>
  );
}

export interface SidebarSectionProps {
  /** Mono h2 label, e.g. "Written by". */
  title: string;
  children: ReactNode;
}

/** One block of the sidebar, starting with its h2 label. */
export function SidebarSection({ title, children }: SidebarSectionProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export interface SidebarAuthorProps {
  name: string;
  /** One-line role, shown in mono. */
  role?: string;
  /** Avatar image URL (48px, round). Ignored when `avatar` is given. */
  src?: string;
  /** Alt text for the avatar. Defaults to "" because the name sits beside it. */
  alt?: string;
  /** Slot for an optimised `<picture>`/`<img>` instead of `src`. */
  avatar?: ReactNode;
}

/** Author line: round photo, name and role (`.sg-author`). */
export function SidebarAuthor({ name, role, src, alt = '', avatar }: SidebarAuthorProps) {
  return (
    <div className="sg-author">
      {avatar ?? (src && <img src={src} width={48} height={48} alt={alt} />)}
      <div>
        <strong>{name}</strong>
        {role && <span className="sg-meta">{role}</span>}
      </div>
    </div>
  );
}

export interface SidebarSectionLink {
  section: Section;
  href: string;
  /** Link text. Defaults to the section name; the tile never stands alone. */
  label?: string;
  /** Marks the section being viewed (`aria-current="page"`). */
  current?: boolean;
}

export interface SidebarSectionLinksProps {
  links: SidebarSectionLink[];
}

/** Section links, each a SectionTile plus the section name. */
export function SidebarSectionLinks({ links }: SidebarSectionLinksProps) {
  return (
    <ul>
      {links.map(({ section, href, label, current }) => (
        <li key={section} data-section={section}>
          <a href={href} aria-current={current ? 'page' : undefined}>
            <SectionTile section={section} />
            {label ?? SECTIONS[section].label}
          </a>
        </li>
      ))}
    </ul>
  );
}
