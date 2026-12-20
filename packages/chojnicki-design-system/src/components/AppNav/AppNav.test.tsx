import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { AppPager, AppSwitcher } from './AppNav.js';

const items = [
  { name: 'One', href: '/a/one/', label: 'First' },
  { name: 'Two', href: '/a/two/' },
  { name: 'Three', href: '/a/three/' },
];
const pager = (currentHref: string, set = items) => dom(<AppPager items={set} currentHref={currentHref} navLabel="More apps" previousLabel="Previous" nextLabel="Next" />);

describe('AppPager', () => {
  it('links the neighbours by name', () => {
    const d = pager('/a/two/');
    expect(d.querySelector('nav')!.getAttribute('aria-label')).toBe('More apps');
    expect(d.querySelector('a[rel="prev"]')!.getAttribute('href')).toBe('/a/one/');
    expect(d.querySelector('a[rel="next"] .sg-pager-name')!.textContent).toBe('Three');
  });

  it('wraps around at both ends', () => {
    expect(pager('/a/one/').querySelector('a[rel="prev"]')!.getAttribute('href')).toBe('/a/three/');
    expect(pager('/a/three/').querySelector('a[rel="next"]')!.getAttribute('href')).toBe('/a/one/');
  });

  it('keeps the arrows out of the accessible text', () => {
    const arrows = pager('/a/two/').querySelectorAll('[aria-hidden="true"]');
    expect(arrows).toHaveLength(2);
  });

  it('renders nothing for a set of one or an unknown page', () => {
    expect(pager('/a/one/', [items[0]!]).querySelector('nav')).toBeNull();
    expect(pager('/nope/').querySelector('nav')).toBeNull();
  });
});

describe('AppSwitcher', () => {
  const d = dom(<AppSwitcher items={items} currentHref="/a/two/" title="All apps" id="sw" />);

  it('is a nav named by its visible title, listing every app', () => {
    expect(d.querySelector('nav')!.getAttribute('aria-labelledby')).toBe('sw');
    expect(d.getElementById('sw')!.textContent).toBe('All apps');
    expect(d.querySelectorAll('li')).toHaveLength(3);
  });

  it('marks only the current page', () => {
    const current = d.querySelectorAll('[aria-current]');
    expect(current).toHaveLength(1);
    expect(current[0]!.getAttribute('aria-current')).toBe('page');
    expect(current[0]!.getAttribute('href')).toBe('/a/two/');
  });
});
