import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { Menu } from './Menu.js';

const items = [
  { label: 'Articles', href: '/articles', current: true },
  { label: 'About', href: '/about' },
  { label: 'NoHref' },
];

describe('Menu', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['brand only', { brand: 'Studio' }],
    ['with items', { brand: 'Studio', items }],
    ['empty items', { brand: 'Studio', items: [] }],
    ['href and icon name', { brand: 'Studio', href: '/', icon: 'zap', items }],
    ['custom icon node', { brand: 'Studio', icon: <b>S</b> }],
    ['children', { brand: 'Studio', items, children: <button>Run</button> }],
    ['className and aria-label', { brand: 'Studio', items, className: 'x', 'aria-label': 'Primary' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<Menu {...(props as any)} />))).toBe(renderLegacy('Menu', props));
  });

  it('marks the current page and labels the nav', () => {
    const html = render(<Menu brand="S" items={items} aria-label="Primary" />);
    expect(html.match(/aria-current="page"/g)).toHaveLength(1);
    expect(html).toContain('<nav class="ws-menu-nav" aria-label="Primary">');
    expect(render(<Menu brand="S" />)).toContain('aria-label="Main"');
  });
});
