import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { TableOfContents } from './TableOfContents.js';

const toc = (
  <TableOfContents
    items={[
      { href: '#goal', label: 'The goal' },
      {
        href: '#stack',
        label: 'The stack',
        current: true,
        children: [
          { href: '#vector-store', label: 'Vector store' },
          { href: '#local-model', label: 'Local model' },
        ],
      },
      { href: '#costs', label: 'Costs' },
    ]}
  />
);

describe('TableOfContents', () => {
  const doc = dom(toc);

  it('is a nav labelled by its h2', () => {
    const nav = doc.querySelector('nav.sg-toc')!;
    const h2 = doc.getElementById(nav.getAttribute('aria-labelledby')!)!;
    expect(h2.tagName).toBe('H2');
    expect(h2.textContent).toBe('On this page');
    expect(nav.children[1]!.tagName).toBe('OL');
  });

  it('numbers top-level links with a leading span', () => {
    const links = doc.querySelectorAll('.sg-toc > ol > li > a');
    expect(Array.from(links).map((a) => a.querySelector('span')!.textContent)).toEqual(['01', '02', '03']);
    expect(links[0]!.textContent).toBe('01The goal');
    expect(links[0]!.getAttribute('href')).toBe('#goal');
  });

  it('nests h3 entries in an unnumbered ol', () => {
    const nested = doc.querySelectorAll('.sg-toc ol ol > li > a');
    expect(nested).toHaveLength(2);
    expect(nested[0]!.querySelector('span')!.textContent).toBe('');
    expect(doc.querySelectorAll('.sg-toc > ol > li')[1]!.querySelector(':scope > ol')).not.toBeNull();
  });

  it('marks exactly the current section with aria-current=location', () => {
    const current = doc.querySelectorAll('[aria-current]');
    expect(current).toHaveLength(1);
    expect(current[0]!.getAttribute('aria-current')).toBe('location');
    expect(current[0]!.getAttribute('href')).toBe('#stack');
  });

  it('allows a custom title and id', () => {
    const d = dom(<TableOfContents items={[]} title="Contents" id="x" />);
    expect(d.getElementById('x')!.textContent).toBe('Contents');
  });
});
