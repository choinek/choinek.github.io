import { describe, expect, test, vi } from 'vitest';
import { dom } from '../../test/render.js';
import { fire, flush, key, type } from '../../test/events.js';
import { Search } from '../components/Search/Search.js';
import { init, type PagefindApi } from './search.js';

const DATA = [
  { url: '/rag/', meta: { title: 'A private RAG database', section: 'tech', label: 'Tech · 12 min' } },
  { url: '/mix/', meta: { title: 'Mixing with a stem splitter', section: 'creative', label: 'Creative · 8 min' } },
];

function mockPagefind(rows = DATA) {
  const api: PagefindApi = {
    search: vi.fn(async (q: string) => ({
      results: rows
        .filter((r) => r.meta.title.toLowerCase().includes(q.toLowerCase()))
        .map((r) => ({ data: async () => r })),
    })),
  };
  return { api, load: vi.fn(async () => api) };
}

function setup(rows = DATA) {
  const d = dom(<Search id="q" suggestions={['RAG', 'mixing']} />);
  const pf = mockPagefind(rows);
  init(d, { load: pf.load });
  const input = d.querySelector<HTMLInputElement>('#q')!;
  const list = d.querySelector<HTMLElement>('#q-list')!;
  const status = d.querySelector('#q-status')!;
  return { d, input, list, status, pf };
}

describe('search', () => {
  test('loads Pagefind lazily on first focus, once', async () => {
    const { d, input, pf } = setup();
    expect(pf.load).not.toHaveBeenCalled();
    fire(d, input, 'focus', { bubbles: false });
    fire(d, input, 'focus', { bubbles: false });
    await flush();
    expect(pf.load).toHaveBeenCalledTimes(1);
    expect(pf.load).toHaveBeenCalledWith('/pagefind/pagefind.js');
  });

  test('shows nothing below two characters', async () => {
    const { d, input, list, pf } = setup();
    type(d, input, 'r');
    await flush();
    expect(list.hidden).toBe(true);
    expect(pf.api.search).not.toHaveBeenCalled();
  });

  test('renders options with a highlighted match, a tile and a mono line; updates status and aria-expanded', async () => {
    const { d, input, list, status } = setup();
    type(d, input, 'rag');
    await flush();
    await flush();
    expect(list.hidden).toBe(false);
    expect(input.getAttribute('aria-expanded')).toBe('true');
    const opts = list.querySelectorAll('li[role="option"]');
    expect(opts).toHaveLength(1);
    const li = opts[0]!;
    expect(li.getAttribute('aria-selected')).toBe('false');
    expect(li.getAttribute('data-section')).toBe('tech');
    expect(li.querySelector('.sg-tile svg')).not.toBeNull();
    expect(li.querySelector('strong mark')!.textContent).toBe('RAG');
    expect(li.querySelector('strong')!.textContent).toBe('A private RAG database');
    expect(li.querySelector('small')!.textContent).toBe('Tech · 12 min');
    expect(status.textContent).toBe('1 result');
  });

  test('arrow keys move aria-activedescendant; Enter opens the active result', async () => {
    const { d, input, list, status } = setup([...DATA, { url: '/x/', meta: { title: 'More mixing and RAG', section: 'me', label: '' } }]);
    const assign = vi.fn();
    Object.defineProperty(d.defaultView!, 'location', { value: { assign }, configurable: true });
    type(d, input, 'i');
    type(d, input, 'mixing');
    await flush();
    await flush();
    const opts = Array.from(list.querySelectorAll('li'));
    expect(opts).toHaveLength(2);
    key(d, input, 'ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toBe(opts[0]!.id);
    expect(opts[0]!.getAttribute('aria-selected')).toBe('true');
    key(d, input, 'ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toBe(opts[1]!.id);
    key(d, input, 'ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toBe(opts[0]!.id);
    key(d, input, 'ArrowUp');
    expect(input.getAttribute('aria-activedescendant')).toBe(opts[1]!.id);
    const enter = key(d, input, 'Enter');
    expect(enter.defaultPrevented).toBe(true);
    expect(assign).toHaveBeenCalledWith('/x/');
    expect(status.textContent).toBe('Opening More mixing and RAG');
  });

  test('Enter without an active result submits the fallback form', async () => {
    const { d, input } = setup();
    type(d, input, 'rag');
    await flush();
    await flush();
    expect(key(d, input, 'Enter').defaultPrevented).toBe(false);
  });

  test('Escape closes the list, then clears the field', async () => {
    const { d, input, list } = setup();
    type(d, input, 'rag');
    await flush();
    await flush();
    key(d, input, 'Escape');
    expect(list.hidden).toBe(true);
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(input.value).toBe('rag');
    key(d, input, 'Escape');
    expect(input.value).toBe('');
  });

  test('no results says so and suggests searches that work', async () => {
    const { d, input, list, status } = setup();
    type(d, input, 'zzz');
    await flush();
    await flush();
    const empty = list.querySelector('li.empty')!;
    expect(empty.getAttribute('aria-disabled')).toBe('true');
    expect(empty.textContent).toBe('No posts match “zzz”. Try “RAG” or “mixing”.');
    expect(status.textContent).toBe('No results');
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
  });

  test('titles are inserted as text, never as html', async () => {
    const { d, input, list } = setup([{ url: '/e/', meta: { title: '<img src=x onerror=alert(1)> rag', section: 'tech', label: '' } }]);
    type(d, input, 'rag');
    await flush();
    await flush();
    expect(list.querySelector('img')).toBeNull();
    expect(list.querySelector('strong')!.textContent).toContain('<img');
  });

  test('"/" focuses the search unless you are typing in a field', () => {
    const d = dom(
      <div>
        <Search id="q" />
        <textarea id="t" />
      </div>,
    );
    init(d, { load: mockPagefind().load });
    const input = d.querySelector<HTMLInputElement>('#q')!;
    const ta = d.querySelector<HTMLTextAreaElement>('#t')!;
    ta.focus();
    expect(key(d, ta, '/').defaultPrevented).toBe(false);
    expect(d.activeElement).toBe(ta);
    d.body.focus();
    (d.activeElement as HTMLElement | null)?.blur?.();
    const e = key(d, d.body, '/');
    expect(e.defaultPrevented).toBe(true);
    expect(d.activeElement).toBe(input);
  });

  test('if Pagefind cannot be loaded nothing breaks and the form still has its fallback', async () => {
    const d = dom(<Search id="q" />);
    init(d, { load: vi.fn(async () => { throw new Error('404'); }) });
    const input = d.querySelector<HTMLInputElement>('#q')!;
    type(d, input, 'rag');
    await flush();
    await flush();
    expect(d.querySelector<HTMLElement>('#q-list')!.hidden).toBe(true);
    expect(d.querySelector('form')!.getAttribute('action')).toBe('/search/');
  });
});
