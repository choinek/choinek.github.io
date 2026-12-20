import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { ArticleHeader } from './ArticleHeader.js';

describe('ArticleHeader', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['title only', { title: 'Hello' }],
    ['kicker', { title: 'Hello', kicker: 'Guide' }],
    ['lead', { title: 'Hello', lead: 'Lead text' }],
    ['author only', { title: 'Hello', author: 'Ada' }],
    ['date only', { title: 'Hello', date: '1 May' }],
    ['readTime only', { title: 'Hello', readTime: '5 min' }],
    ['everything', { title: 'Hello', kicker: 'K', lead: 'L', author: 'A', date: 'D', readTime: 'R', className: 'x' }],
    ['empty-string meta', { title: 'Hello', author: '' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<ArticleHeader {...(props as any)} />))).toBe(renderLegacy('ArticleHeader', props));
  });

  it('renders the title as the h1 and omits the meta row when empty', () => {
    const html = render(<ArticleHeader title="Hello" />);
    expect(html).toContain('<h1 ');
    expect(html).not.toContain('ws-ahead-meta');
  });
});
