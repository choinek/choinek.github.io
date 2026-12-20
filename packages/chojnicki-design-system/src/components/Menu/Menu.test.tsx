import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { init } from '../../behaviors/menu.js';
import { Menu } from './Menu.js';

const items = [
  { label: 'About', href: '/about/', section: 'me' as const },
  { label: 'Tech', href: '/tech/', current: true, section: 'tech' as const },
  { label: 'Contact', href: '/contact/' },
];
const menu = <Menu brand="Adrian Chojnicki" items={items} section="tech" />;

describe('Menu markup', () => {
  const doc = dom(menu);

  it('puts the skip link first, pointing at #main', () => {
    const first = doc.body.firstElementChild!;
    expect(first.tagName).toBe('A');
    expect(first.className).toBe('sg-skip');
    expect(first.getAttribute('href')).toBe('#main');
    expect(first.textContent).toBe('Skip to content');
  });

  it('follows with header, wordmark and labelled nav', () => {
    const header = doc.querySelector('header.sg-header')!;
    expect(header.getAttribute('data-section')).toBe('tech');
    const [wordmark, nav] = Array.from(header.children);
    expect(wordmark!.className).toBe('sg-wordmark');
    expect(wordmark!.querySelector('i')!.getAttribute('aria-hidden')).toBe('true');
    expect(wordmark!.textContent).toBe('Adrian Chojnicki');
    expect(nav!.tagName).toBe('NAV');
    expect(nav!.getAttribute('aria-label')).toBe('Main');
    expect(nav!.getAttribute('data-open')).toBe('false');
  });

  it('wires the button to the list', () => {
    const button = doc.querySelector('.sg-menu-btn')!;
    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    const list = doc.getElementById(button.getAttribute('aria-controls')!)!;
    expect(list.tagName).toBe('UL');
    expect(list.querySelectorAll('li > a')).toHaveLength(3);
  });

  it('marks only the current page, with a decorative dot', () => {
    const current = doc.querySelectorAll('[aria-current]');
    expect(current).toHaveLength(1);
    expect(current[0]!.getAttribute('aria-current')).toBe('page');
    expect(current[0]!.querySelector('.dot')!.getAttribute('aria-hidden')).toBe('true');
    expect(doc.querySelectorAll('.dot')).toHaveLength(1);
  });

  it('is not enhanced until the behaviour runs', () => {
    expect(doc.querySelector('.sg-nav')!.hasAttribute('data-enhanced')).toBe(false);
  });

  it('supports custom skip target and labels', () => {
    const d = dom(<Menu brand="x" items={items} skipTarget="content" skipLabel="Jump" menuLabel="Nav" navLabel="Primary" listId="l" />);
    expect(d.querySelector('.sg-skip')!.getAttribute('href')).toBe('#content');
    expect(d.querySelector('.sg-menu-btn')!.textContent).toBe('Nav');
    expect(d.querySelector('nav')!.getAttribute('aria-label')).toBe('Primary');
    expect(d.querySelector('.sg-menu-btn')!.getAttribute('aria-controls')).toBe('l');
  });
});

describe('menu behaviour', () => {
  const setup = () => {
    const doc = dom(menu);
    init(doc);
    const nav = doc.querySelector('.sg-nav') as HTMLElement;
    const button = doc.querySelector('.sg-menu-btn') as HTMLButtonElement;
    return { doc, nav, button };
  };

  it('sets data-enhanced', () => {
    const { nav } = setup();
    expect(nav.hasAttribute('data-enhanced')).toBe(true);
  });

  it('is idempotent: a second init does not double-bind', () => {
    const { doc, nav, button } = setup();
    init(doc);
    button.click();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(nav.getAttribute('data-open')).toBe('true');
  });

  it('toggles open and closed', () => {
    const { nav, button } = setup();
    button.click();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(nav.getAttribute('data-open')).toBe('false');
  });

  it('closes on Escape and returns focus to the button', () => {
    const { doc, nav, button } = setup();
    button.click();
    const link = nav.querySelector('ul a') as HTMLElement;
    link.focus();
    link.dispatchEvent(new (doc.defaultView!.KeyboardEvent)('keydown', { key: 'Escape', bubbles: true }));
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(nav.getAttribute('data-open')).toBe('false');
    expect(doc.activeElement).toBe(button);
  });

  it('ignores Escape while closed', () => {
    const { doc, nav, button } = setup();
    const link = nav.querySelector('ul a') as HTMLElement;
    link.focus();
    link.dispatchEvent(new (doc.defaultView!.KeyboardEvent)('keydown', { key: 'Escape', bubbles: true }));
    expect(doc.activeElement).toBe(link);
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
});
