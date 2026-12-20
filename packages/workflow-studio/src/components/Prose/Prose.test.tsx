import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { Prose } from './Prose.js';

describe('Prose', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['empty', {}],
    ['markdown-like html', { children: [<h2 key="h">Title</h2>, <p key="p">Text <a href="/x">link</a></p>, <ul key="u"><li>One</li></ul>] }],
    ['className and style', { className: 'x', style: { color: 'red' }, children: <p>Hi</p> }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<Prose {...(props as any)} />))).toBe(renderLegacy('Prose', props));
  });

  it('passes raw HTML elements through unchanged', () => {
    const html = render(<Prose><blockquote><p>Q</p><cite>Me</cite></blockquote><img className="ws-inline" src="/i.png" alt="i" /></Prose>);
    expect(html).toContain('<blockquote><p>Q</p><cite>Me</cite></blockquote>');
    expect(html).toContain('alt="i"');
  });
});
