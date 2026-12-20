import { describe, expect, it } from 'vitest';
import { dom, render } from '../../../test/render.js';
import { Lede, Prose } from './Typography.js';

describe('Prose', () => {
  it('wraps children in div.sg-prose', () => {
    const doc = dom(
      <Prose>
        <h1>Title</h1>
        <p>Body</p>
      </Prose>,
    );
    const el = doc.body.firstElementChild!;
    expect(el.tagName).toBe('DIV');
    expect(el.className).toBe('sg-prose');
    expect(el.querySelectorAll('h1')).toHaveLength(1);
  });

  it('renders raw Markdown HTML unchanged', () => {
    const html = '<h2 id="a">A</h2><p>x <a href="/y/">y</a></p>';
    expect(render(<Prose html={html} />)).toBe(`<div class="sg-prose">${html}</div>`);
  });

  it('can render another element and merge classes', () => {
    expect(render(<Prose as="section" className="x">a</Prose>)).toBe('<section class="sg-prose x">a</section>');
  });
});

describe('Lede', () => {
  it('renders p.lede', () => {
    expect(render(<Lede>Opening.</Lede>)).toBe('<p class="lede">Opening.</p>');
  });
});
