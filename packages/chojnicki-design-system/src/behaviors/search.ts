import { claim, docOf, select, winOf } from './_util.js';

/** The slice of Pagefind's API this behaviour uses. */
export interface PagefindApi {
  init?: () => Promise<void>;
  search: (query: string) => Promise<{ results: PagefindHit[] }>;
  debouncedSearch?: (query: string, options?: unknown, wait?: number) => Promise<{ results: PagefindHit[] } | null>;
}
export interface PagefindHit {
  data: () => Promise<{ url: string; meta?: Record<string, string | undefined>; excerpt?: string }>;
}

export interface SearchOptions {
  /** Replaces the dynamic import of Pagefind. Used by tests. */
  load?: (src: string) => Promise<PagefindApi>;
}

const DEFAULTS = {
  resultOne: '1 result',
  resultMany: '{count} results',
  none: 'No results',
  noMatch: 'No posts match “{query}”.{suggestions}',
  suggest: ' Try {suggestions}.',
  opening: 'Opening {title}',
};

const MAX_RESULTS = 8;

const SVG = (inner: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

/** Section tile icons, copied from the Search preview. */
const SECTION_ICONS: Record<string, string> = {
  tech: SVG('<path d="M8 8l-4 4 4 4"/><path d="M16 8l4 4-4 4"/><path d="M13.5 5l-3 14"/>'),
  me: SVG('<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>'),
  thoughts: SVG('<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>'),
  creative: SVG('<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>'),
};

function fmt(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);
}

function parse<T>(raw: string | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Appends `text` to `el`, wrapping the first case-insensitive match of `query` in <mark>. */
function appendMarked(el: Element, text: string, query: string): void {
  const doc = el.ownerDocument;
  const i = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (i < 0) {
    el.append(doc.createTextNode(text));
    return;
  }
  const mark = doc.createElement('mark');
  mark.textContent = text.slice(i, i + query.length);
  el.append(doc.createTextNode(text.slice(0, i)), mark, doc.createTextNode(text.slice(i + query.length)));
}

function isEditable(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el as HTMLElement).isContentEditable === true;
}

/**
 * Pagefind combobox. Pagefind is imported dynamically (`/pagefind/pagefind.js` or `data-pagefind-src`) on the first
 * focus. Result titles come from `meta.title`; `meta.section` (me, tech, thoughts, creative) picks the tile and
 * `meta.label` is the mono line. Typing shows results from two characters; Down and Up move through them with
 * aria-activedescendant; Enter opens the highlighted result; Escape closes the list, then clears the field; `/`
 * focuses the search unless you are typing in a field. Without JS (or if Pagefind fails to load) the form submits to
 * its fallback page. Safe to call more than once.
 */
export function init(root: ParentNode = document, options: SearchOptions = {}): void {
  const doc = docOf(root);
  const win = winOf(root);
  const forms = select<HTMLFormElement>(root, '[data-sg-search]');
  forms.forEach((form, formIndex) => {
    const input = form.querySelector<HTMLInputElement>('input[role="combobox"]');
    const list = form.querySelector<HTMLElement>('[role="listbox"]');
    const status = form.querySelector<HTMLElement>('[role="status"]');
    if (!input || !list || !status || !claim(form, 'search-init')) return;

    const strings = { ...DEFAULTS, ...parse<Partial<typeof DEFAULTS>>(form.dataset.strings, {}) };
    const suggestions = parse<string[]>(form.dataset.suggestions, []);
    const src = form.dataset.pagefindSrc || '/pagefind/pagefind.js';
    const load =
      options.load ??
      (async (path: string) => (await import(/* @vite-ignore */ path)) as PagefindApi);

    let items: HTMLElement[] = [];
    let active = -1;
    let token = 0;
    let pagefind: Promise<PagefindApi | null> | null = null;

    const getPagefind = () => {
      pagefind ??= load(src).then(
        async (p) => {
          await p.init?.();
          return p;
        },
        () => null,
      );
      return pagefind;
    };

    const setActive = (i: number) => {
      items.forEach((li, n) => li.setAttribute('aria-selected', String(n === i)));
      active = i;
      const current = items[i];
      if (current) {
        input.setAttribute('aria-activedescendant', current.id);
        current.scrollIntoView?.({ block: 'nearest' });
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    };
    const close = () => {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      setActive(-1);
    };
    const open = (url: string, title: string) => {
      status.textContent = fmt(strings.opening, { title });
      close();
      win?.location.assign(url);
    };

    const show = (hits: Array<{ url: string; title: string; section?: string; label?: string }>, q: string) => {
      list.replaceChildren();
      if (!hits.length) {
        const li = doc.createElement('li');
        li.className = 'empty';
        li.setAttribute('role', 'option');
        li.setAttribute('aria-disabled', 'true');
        li.setAttribute('aria-selected', 'false');
        li.id = `${input.id}-none`;
        const hint = suggestions.length
          ? fmt(strings.suggest, { suggestions: suggestions.map((s) => `“${s}”`).join(' or ') })
          : '';
        li.textContent = fmt(strings.noMatch, { query: q, suggestions: hint });
        list.append(li);
        items = [];
        status.textContent = strings.none;
      } else {
        items = hits.map((h, n) => {
          const li = doc.createElement('li');
          li.id = `${input.id}-opt-${n}`;
          li.setAttribute('role', 'option');
          li.setAttribute('aria-selected', 'false');
          li.dataset.href = h.url;
          const section = h.section && SECTION_ICONS[h.section] ? h.section : undefined;
          if (section) li.dataset.section = section;
          if (section) {
            const tile = doc.createElement('span');
            tile.className = 'sg-tile';
            tile.innerHTML = SECTION_ICONS[section] ?? '';
            li.append(tile);
          }
          const text = doc.createElement('span');
          const strong = doc.createElement('strong');
          appendMarked(strong, h.title, q);
          text.append(strong);
          if (h.label) {
            const small = doc.createElement('small');
            small.textContent = h.label;
            text.append(small);
          }
          li.append(text);
          li.addEventListener('mousedown', (e) => {
            e.preventDefault();
            setActive(n);
          });
          li.addEventListener('click', () => open(h.url, h.title));
          return li;
        });
        list.append(...items);
        status.textContent =
          hits.length === 1 ? strings.resultOne : fmt(strings.resultMany, { count: String(hits.length) });
      }
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      setActive(-1);
    };

    const run = async () => {
      const q = input.value.trim();
      const mine = ++token;
      if (q.length < 2) {
        close();
        status.textContent = '';
        return;
      }
      const api = await getPagefind();
      if (!api || mine !== token) return;
      const res = api.debouncedSearch ? await api.debouncedSearch(q) : await api.search(q);
      if (!res || mine !== token) return;
      const data = await Promise.all(res.results.slice(0, MAX_RESULTS).map((r) => r.data()));
      if (mine !== token) return;
      show(
        data.map((d) => ({
          url: d.url,
          title: d.meta?.title ?? d.url,
          section: d.meta?.section,
          label: d.meta?.label,
        })),
        q,
      );
    };

    input.addEventListener('focus', () => void getPagefind(), { once: true });
    input.addEventListener('input', () => void run());
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (list.hidden) {
          if (input.value.trim().length >= 2) {
            e.preventDefault();
            void run();
          }
          return;
        }
        if (!items.length) return;
        e.preventDefault();
        if (e.key === 'ArrowDown') setActive((active + 1) % items.length);
        else setActive(active <= 0 ? items.length - 1 : active - 1);
      } else if (e.key === 'Escape') {
        if (!list.hidden) {
          e.preventDefault();
          close();
        } else {
          input.value = '';
        }
      } else if (e.key === 'Enter') {
        const current = items[active];
        if (current?.dataset.href) {
          e.preventDefault();
          open(current.dataset.href, current.querySelector('strong')?.textContent ?? '');
        }
        // otherwise the form submits to its fallback page
      }
    });
    input.addEventListener('blur', () => setTimeout(close, 100));

    if (formIndex === 0) {
      doc.addEventListener('keydown', (e) => {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
        const target = doc.activeElement;
        if (target === input || isEditable(target)) return;
        e.preventDefault();
        input.focus();
      });
    }
  });
}
