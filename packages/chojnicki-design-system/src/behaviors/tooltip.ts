import { claim, docOf, select } from './_util.js';

/**
 * Adds Escape-to-dismiss to every `.sg-tip` (WCAG 1.4.13). The tooltip still appears on hover and focus through
 * CSS alone; Escape sets `data-dismissed` while the pointer or focus is inside, and leaving clears it.
 * Safe to call more than once.
 */
export function init(root: ParentNode = document): void {
  const doc = docOf(root);
  for (const tip of select<HTMLElement>(root, '.sg-tip')) {
    if (!claim(tip, 'tooltip')) continue;
    tip.addEventListener('mouseenter', () => tip.setAttribute('data-hovering', 'true'));
    tip.addEventListener('mouseleave', () => {
      tip.removeAttribute('data-hovering');
      tip.removeAttribute('data-dismissed');
    });
    tip.addEventListener('focusout', () => tip.removeAttribute('data-dismissed'));
  }
  const holder = doc.documentElement;
  if (!claim(holder, 'tooltip-escape')) return;
  doc.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    for (const tip of Array.from(doc.querySelectorAll<HTMLElement>('.sg-tip'))) {
      if (tip.hasAttribute('data-hovering') || tip.contains(doc.activeElement)) {
        tip.setAttribute('data-dismissed', 'true');
      }
    }
  });
}
