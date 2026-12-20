import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { TagFilter, TagList } from './Tags.js';

describe('TagList', () => {
  test('is a labelled list of links', () => {
    const d = dom(<TagList id="t" label="Topics in this post" tags={[{ label: 'RAG', href: '/tags/rag/' }, { label: 'Privacy', href: '/tags/privacy/' }]} />);
    expect(d.querySelector('p.sg-label#t')!.textContent).toBe('Topics in this post');
    const ul = d.querySelector('ul.sg-tags')!;
    expect(ul.getAttribute('aria-labelledby')).toBe('t');
    const links = ul.querySelectorAll('li > a.sg-tag');
    expect(links).toHaveLength(2);
    expect(links[0]!.getAttribute('href')).toBe('/tags/rag/');
  });
});

describe('TagFilter', () => {
  test('button chips match the preview', () => {
    const d = dom(<TagFilter id="flt" label="Filter posts" tags={[{ value: 'rag', label: 'RAG', count: 8, pressed: true }, { value: 'hw', label: 'Hardware', count: 3 }]} />);
    const group = d.querySelector('[role="group"]')!;
    expect(group.getAttribute('aria-labelledby')).toBe('flt');
    const buttons = group.querySelectorAll('button.sg-tag');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]!.getAttribute('aria-pressed')).toBe('true');
    expect(buttons[1]!.getAttribute('aria-pressed')).toBe('false');
    expect(buttons[0]!.querySelector('small')!.textContent).toBe('8');
    expect(buttons[0]!.getAttribute('type')).toBe('button');
  });

  test('chips with href are plain links without JavaScript', () => {
    const d = dom(<TagFilter id="f" label="Filter" tags={[{ value: 'rag', label: 'RAG', href: '/tags/rag/' }]} />);
    const a = d.querySelector('a.sg-tag')!;
    expect(a.getAttribute('href')).toBe('/tags/rag/');
    expect(a.hasAttribute('aria-pressed')).toBe(false);
    expect(d.querySelector('button')).toBeNull();
  });

  test('has a role=status line', () => {
    const d = dom(<TagFilter id="f" label="Filter" tags={[]} />);
    expect(d.querySelector('p[role="status"]#f-status')).not.toBeNull();
  });
});
