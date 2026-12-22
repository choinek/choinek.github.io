import { claim, docOf, select, winOf } from './_util.js';

export type Consent = 'granted' | 'denied';

/** Where the answer is kept in localStorage. */
export const CONSENT_KEY = 'sg-consent';
/** Dispatched on the document after an answer; `detail` is a {@link Consent}. */
export const CONSENT_EVENT = 'sg:consent';

/**
 * Wires every `.sg-consent`: shows it until there is an answer, stores the answer and announces it, and opens it
 * again from any link to `#<its id>`. Safe to call more than once.
 */
export function init(root: ParentNode = document): void {
  const doc = docOf(root);
  const win = winOf(root);
  for (const banner of select<HTMLElement>(root, '.sg-consent')) {
    if (!win || !claim(banner, 'consent')) continue;

    let stored: string | null = null;
    // Storage can be blocked; then the question is asked again on the next page.
    try { stored = win.localStorage.getItem(CONSENT_KEY); } catch {}
    banner.hidden = stored === 'granted' || stored === 'denied';

    banner.addEventListener('click', (event) => {
      const answer = (event.target as Element).closest<HTMLElement>('[data-consent]')?.dataset.consent;
      if (!answer) return;
      try { win.localStorage.setItem(CONSENT_KEY, answer); } catch {}
      banner.hidden = true;
      doc.dispatchEvent(new win.CustomEvent(CONSENT_EVENT, { detail: answer }));
    });

    doc.addEventListener('click', (event) => {
      if (!(event.target as Element).closest(`a[href="#${banner.id}"]`)) return;
      event.preventDefault();
      banner.hidden = false;
      banner.focus();
    });
  }
}
