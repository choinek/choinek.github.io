import { describe, expect, test } from 'vitest';
import { dom } from '../../test/render.js';
import { fire, key } from '../../test/events.js';
import { TagFilter } from '../components/Tags/Tags.js';
import { init } from './tags.js';

const posts = (
  <div>
    <TagFilter
      id="f"
      label="Filter posts"
      target="#posts"
      tags={[
        { value: 'rag', label: 'RAG', count: 2, href: '/tags/rag/' },
        { value: 'hw', label: 'Hardware', count: 1, href: '/tags/hw/' },
      ]}
    />
    <ul id="posts">
      <li data-tags="rag">A</li>
      <li data-tags="rag hw">B</li>
      <li data-tags="hw">C</li>
    </ul>
  </div>
);

describe('tags', () => {
  test('link chips become toggle buttons with aria-pressed', () => {
    const d = dom(posts);
    init(d);
    init(d);
    const chips = d.querySelectorAll('.sg-tag');
    expect(chips[0]!.getAttribute('role')).toBe('button');
    expect(chips[0]!.getAttribute('aria-pressed')).toBe('false');
  });

  test('toggles, filters the target, announces and emits an event', () => {
    const d = dom(posts);
    init(d);
    const [rag, hw] = Array.from(d.querySelectorAll<HTMLElement>('.sg-tag'));
    const items = Array.from(d.querySelectorAll<HTMLElement>('#posts li'));
    const events: string[][] = [];
    d.querySelector('[data-sg-tags]')!.addEventListener('sg:tags-change', (e) => events.push((e as CustomEvent).detail.pressed));
    const click = fire(d, rag!, 'click');
    expect(click.defaultPrevented).toBe(true);
    expect(rag!.getAttribute('aria-pressed')).toBe('true');
    expect(items.map((i) => i.hidden)).toEqual([false, false, true]);
    expect(d.querySelector('[role="status"]')!.textContent).toBe('2 posts about RAG');
    fire(d, hw!, 'click');
    expect(items.map((i) => i.hidden)).toEqual([false, false, false]);
    expect(d.querySelector('[role="status"]')!.textContent).toBe('3 posts about RAG, Hardware');
    fire(d, rag!, 'click');
    fire(d, hw!, 'click');
    expect(items.every((i) => !i.hidden)).toBe(true);
    expect(d.querySelector('[role="status"]')!.textContent).toBe('');
    expect(events[0]).toEqual(['rag']);
  });

  test('Space activates a link chip', () => {
    const d = dom(posts);
    init(d);
    const rag = d.querySelector<HTMLElement>('.sg-tag')!;
    const e = key(d, rag, ' ');
    expect(e.defaultPrevented).toBe(true);
    expect(rag.getAttribute('aria-pressed')).toBe('true');
  });

  test('real buttons toggle too', () => {
    const d = dom(<TagFilter id="f" label="F" tags={[{ value: 'a', label: 'A', count: 4, pressed: true }]} />);
    init(d);
    const b = d.querySelector('button')!;
    fire(d, b, 'click');
    expect(b.getAttribute('aria-pressed')).toBe('false');
  });
});
