import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { AuthorBox } from './AuthorBox.js';

const links = [{ network: 'github' as const, href: '/g' }];

describe('AuthorBox', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['name only', { name: 'Ada Lovelace' }],
    ['single name', { name: 'plato' }],
    ['three-word name', { name: 'jean claude van damme' }],
    ['empty name', { name: '' }],
    ['avatar', { name: 'Ada Lovelace', avatar: '/a.png' }],
    ['role', { name: 'Ada Lovelace', role: 'Engineer' }],
    ['bio', { name: 'Ada Lovelace', children: 'Writes things.' }],
    ['links', { name: 'Ada Lovelace', links }],
    ['empty links', { name: 'Ada Lovelace', links: [] }],
    ['everything', { name: 'Ada Lovelace', role: 'R', avatar: '/a.png', links, children: 'Bio', className: 'x' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<AuthorBox {...(props as any)} />))).toBe(renderLegacy('AuthorBox', props));
  });

  it('is a labelled aside with initials or a decorative avatar', () => {
    expect(render(<AuthorBox name="Ada Lovelace" />)).toContain('<aside class="ws-author" aria-label="About the author">');
    expect(render(<AuthorBox name="Ada Lovelace" />)).toContain('>AL<');
    expect(render(<AuthorBox name="Ada" avatar="/a.png" />)).toContain('<img src="/a.png" alt=""/>');
  });
});
