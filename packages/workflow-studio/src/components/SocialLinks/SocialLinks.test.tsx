import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { SocialLinks } from './SocialLinks.js';
import { networkLabel } from '../../lib/networks.js';

const items = [
  { network: 'github' as const, href: 'https://github.com/x' },
  { network: 'mail' as const, href: 'mailto:a@b.c', external: false },
  { network: 'rss' as const, label: 'Feed' },
  { network: 'link' as const, href: '/c', icon: 'share-2' as const },
];

describe('SocialLinks', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['icons only', { items }],
    ['showLabels', { items, showLabels: true }],
    ['title', { items, title: 'Share' }],
    ['empty', { items: [] }],
    ['className', { items, className: 'x' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<SocialLinks {...(props as any)} />))).toBe(renderLegacy('SocialLinks', props));
  });

  it('labels icon-only links and sets rel/target', () => {
    const html = render(<SocialLinks items={items} />);
    expect(html).toContain('aria-label="GitHub" title="GitHub" target="_blank" rel="noopener noreferrer"');
    expect(html).toContain('aria-label="Feed"');
    const mail = html.split('<li>')[2];
    expect(mail).not.toContain('target=');
    expect(mail).toContain('rel="noopener noreferrer"');
  });

  it('drops aria-label when labels are visible', () => {
    const html = render(<SocialLinks items={items} showLabels />);
    expect(html).not.toContain('aria-label');
    expect(html).toContain('GitHub');
  });

  it('resolves network labels', () => {
    expect(networkLabel('mail')).toBe('Email');
    expect(networkLabel('mastodon')).toBe('mastodon');
  });
});
