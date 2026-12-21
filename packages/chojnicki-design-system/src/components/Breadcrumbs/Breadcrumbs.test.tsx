import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Breadcrumbs } from './Breadcrumbs.js';

describe('Breadcrumbs', () => {
  const doc = dom(<Breadcrumbs label="Breadcrumb" items={[{ label: 'Blog', href: '/blog/' }, { label: 'Tech' }]} />);

  it('is a named navigation with an ordered trail; only steps with a page are links', () => {
    expect(doc.querySelector('nav.sg-crumbs')!.getAttribute('aria-label')).toBe('Breadcrumb');
    expect(Array.from(doc.querySelectorAll('ol > li')).map((li) => li.textContent)).toEqual(['Blog', 'Tech']);
    expect(Array.from(doc.querySelectorAll('a')).map((a) => a.getAttribute('href'))).toEqual(['/blog/']);
  });
});
