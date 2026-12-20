import { describe, expect, it } from 'vitest';
import { dom, render } from '../../../test/render.js';
import { Button } from './Button.js';

describe('Button', () => {
  it('renders the primary variant as a link when href is given', () => {
    const el = dom(<Button href="/contact/">Book a consultation</Button>).querySelector('a')!;
    expect(el.className).toBe('sg-btn sg-btn-primary');
    expect(el.getAttribute('href')).toBe('/contact/');
    expect(el.textContent).toBe('Book a consultation');
    expect(el.querySelector('span')).toBeNull();
  });

  it('renders the quiet link with an aria-hidden arrow', () => {
    const el = dom(<Button variant="quiet" href="/blog/">Read the blog</Button>).querySelector('a')!;
    expect(el.className).toBe('sg-link');
    const arrow = el.querySelector('span')!;
    expect(arrow.getAttribute('aria-hidden')).toBe('true');
    expect(arrow.textContent).toBe('→');
    expect(el.textContent).toBe('Read the blog →');
  });

  it('renders a native button without href, defaulting to type=button', () => {
    const el = dom(<Button variant="quiet">Subscribe</Button>).querySelector('button')!;
    expect(el.className).toBe('sg-link');
    expect(el.getAttribute('type')).toBe('button');
    expect(el.getAttribute('href')).toBeNull();
  });

  it('allows type=submit and extra classes', () => {
    const html = render(<Button type="submit" className="x">Send</Button>);
    expect(html).toContain('type="submit"');
    expect(html).toContain('class="sg-btn sg-btn-primary x"');
  });
});
