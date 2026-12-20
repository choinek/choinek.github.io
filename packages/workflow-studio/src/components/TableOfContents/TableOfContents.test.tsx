import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { TableOfContents } from './TableOfContents.js';

const items = [
  { label: 'Intro', href: '#intro', current: true },
  { label: 'Details', href: '#details', level: 3 as const },
  { label: 'Explicit two', href: '#two', level: 2 as const },
  { label: 'No href' },
];

describe('TableOfContents', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['items', { items }],
    ['empty', { items: [] }],
    ['title and className', { items, title: 'Contents', className: 'x' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<TableOfContents {...(props as any)} />))).toBe(renderLegacy('TableOfContents', props));
  });

  it('exposes a labelled nav, aria-current=location and sub levels', () => {
    const html = render(<TableOfContents items={items} title="Contents" />);
    expect(html).toContain('<nav class="ws-toc" aria-label="Contents">');
    expect(html.match(/aria-current="location"/g)).toHaveLength(1);
    expect(html.match(/is-sub/g)).toHaveLength(1);
    expect(render(<TableOfContents items={[]} />)).toContain('aria-label="On this page"');
  });
});
