import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { Search } from './Search.js';

describe('Search', () => {
  test('matches the preview structure and ARIA', () => {
    const d = dom(<Search id="q" placeholder="Search posts, for example RAG" />);
    const form = d.querySelector('form.sg-search')!;
    expect(form.getAttribute('role')).toBe('search');
    expect(form.getAttribute('action')).toBe('/search/');
    expect(form.getAttribute('method')).toBe('get');
    const label = form.querySelector('label')!;
    expect(label.getAttribute('for')).toBe('q');
    expect(label.textContent).toBe('Search the blog');
    const input = form.querySelector<HTMLInputElement>('.sg-search-box > input.sg-input')!;
    expect(input.id).toBe('q');
    expect(input.name).toBe('q');
    expect(input.type).toBe('search');
    expect(input.getAttribute('role')).toBe('combobox');
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(input.getAttribute('aria-controls')).toBe('q-list');
    expect(input.getAttribute('aria-autocomplete')).toBe('list');
    expect(input.getAttribute('aria-describedby')).toBe('q-hint');
    expect(input.getAttribute('autocomplete')).toBe('off');
    expect(form.querySelector('.sg-search-box > svg[aria-hidden="true"]')).not.toBeNull();
    expect(form.querySelector('kbd[aria-hidden="true"]')!.textContent).toBe('/');
    expect(form.querySelector('#q-hint')).not.toBeNull();
    const list = form.querySelector('ul.sg-results')!;
    expect(list.getAttribute('role')).toBe('listbox');
    expect(list.getAttribute('aria-label')).toBe('Search results');
    expect(list.id).toBe('q-list');
    expect(list.hasAttribute('hidden')).toBe(true);
    expect(form.querySelector('p#q-status[role="status"]')).not.toBeNull();
  });

  test('serialises suggestions and strings for the behaviour', () => {
    const d = dom(<Search id="q" suggestions={['RAG', 'mixing']} strings={{ none: 'Brak wyników' }} pagefindSrc="/pf.js" action="/szukaj/" />);
    const form = d.querySelector('form')!;
    expect(JSON.parse(form.getAttribute('data-suggestions')!)).toEqual(['RAG', 'mixing']);
    expect(JSON.parse(form.getAttribute('data-strings')!)).toEqual({ none: 'Brak wyników' });
    expect(form.getAttribute('data-pagefind-src')).toBe('/pf.js');
    expect(form.getAttribute('action')).toBe('/szukaj/');
  });
});
