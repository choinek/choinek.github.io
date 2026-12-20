import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Footer } from './Footer.js';

const footer = (
  <Footer
    brand="Adrian Chojnicki"
    tagline="Private, local AI."
    columns={[
      { title: 'Site', links: [{ label: 'About', href: '/about/' }, { label: 'Tech', href: '/tech/' }] },
      { title: 'Follow', links: [{ label: 'RSS feed', href: '/feed.xml' }] },
      { title: 'Legal', links: [{ label: 'Privacy', href: '/privacy/' }] },
    ]}
    copyright="© 2026 Adrian Chojnicki"
    note="Investing posts are personal views, not financial advice."
  />
);

describe('Footer', () => {
  const doc = dom(footer);

  it('is a footer with a grid then a fine row', () => {
    const f = doc.querySelector('footer.sg-footer')!;
    expect(Array.from(f.children).map((c) => c.className)).toEqual(['sg-footer-grid', 'fine']);
  });

  it('brand column: wordmark then paragraph', () => {
    const brand = doc.querySelector('.sg-footer-grid > div')!;
    expect(brand.children[0]!.className).toBe('sg-wordmark');
    expect(brand.children[1]!.tagName).toBe('P');
  });

  it('every column is a nav labelled by its own h2', () => {
    const navs = doc.querySelectorAll('.sg-footer-grid > nav');
    expect(navs).toHaveLength(3);
    const ids = new Set<string>();
    for (const nav of navs) {
      const id = nav.getAttribute('aria-labelledby')!;
      ids.add(id);
      const h2 = doc.getElementById(id)!;
      expect(h2.tagName).toBe('H2');
      expect(nav.contains(h2)).toBe(true);
      expect(nav.querySelectorAll('ul > li > a').length).toBeGreaterThan(0);
    }
    expect(ids.size).toBe(3);
  });

  it('renders fine print as two spans', () => {
    const spans = doc.querySelectorAll('.fine > span');
    expect(spans[0]!.textContent).toBe('© 2026 Adrian Chojnicki');
    expect(spans[1]!.textContent).toContain('not financial advice');
  });

  it('omits the optional note', () => {
    const d = dom(<Footer brand="x" columns={[]} copyright="c" />);
    expect(d.querySelectorAll('.fine > span')).toHaveLength(1);
  });
});
