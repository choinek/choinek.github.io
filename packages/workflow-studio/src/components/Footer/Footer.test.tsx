import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { Footer } from './Footer.js';

const columns = [
  { title: 'Read', links: [{ label: 'Blog', href: '/blog' }, { label: 'No href' }] },
  { title: 'Empty', links: [] },
];
const social = [{ network: 'github' as const, href: '/g' }];

describe('Footer', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['brand only', { brand: 'Studio' }],
    ['tagline', { brand: 'Studio', tagline: 'Tag' }],
    ['columns', { brand: 'Studio', columns }],
    ['empty columns', { brand: 'Studio', columns: [] }],
    ['note', { brand: 'Studio', note: '(c) 2026' }],
    ['social', { brand: 'Studio', social }],
    ['empty social', { brand: 'Studio', social: [] }],
    ['everything', { brand: 'Studio', tagline: 'T', columns, note: 'n', social, className: 'x' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<Footer {...(props as any)} />))).toBe(renderLegacy('Footer', props));
  });

  it('gives each column a labelled nav landmark', () => {
    const html = render(<Footer brand="S" columns={columns} />);
    expect(html).toContain('<nav class="ws-footer-col" aria-label="Read">');
    expect(html).toContain('<nav class="ws-footer-col" aria-label="Empty">');
  });
});
