import { claim, docOf, select } from './_util.js';

const DEFAULT_STATUS = '{count} posts about {tags}';

/** Detail of the `sg:tags-change` event dispatched on the group after every toggle. */
export interface TagsChangeDetail {
  pressed: string[];
}

function chipText(chip: Element): string {
  const clone = chip.cloneNode(true) as Element;
  clone.querySelectorAll('small').forEach((s) => s.remove());
  return (clone.textContent ?? '').trim();
}

/**
 * Turns the chips of every `[data-sg-tags]` group into toggle buttons. Link chips get role="button" and
 * aria-pressed (without JS they stay plain links to the tag page). When the group has `data-target`, children of
 * that element with `data-tags="a b"` are hidden unless one of their tags is pressed. The `role="status"` line
 * is updated ("8 posts about RAG") and `sg:tags-change` is dispatched on the group. Safe to call more than once.
 */
export function init(root: ParentNode = document): void {
  const doc = docOf(root);
  for (const group of select<HTMLElement>(root, '[data-sg-tags]')) {
    if (!claim(group, 'tags-init')) continue;
    const chips = Array.from(group.querySelectorAll<HTMLElement>('.sg-tag[data-tag]'));
    const status = group.querySelector('[data-sg-tags-status]');
    const template = group.dataset.statusTemplate ?? DEFAULT_STATUS;

    for (const chip of chips) {
      if (chip.tagName === 'A') {
        chip.setAttribute('role', 'button');
        chip.setAttribute('aria-pressed', chip.dataset.pressed === 'true' ? 'true' : 'false');
        chip.removeAttribute('data-pressed');
        chip.addEventListener('keydown', (e) => {
          if (e.key === ' ') {
            e.preventDefault();
            chip.click();
          }
        });
      }
    }

    const pressed = () => chips.filter((c) => c.getAttribute('aria-pressed') === 'true');

    const update = (announce: boolean) => {
      const on = pressed();
      const values = on.map((c) => c.dataset.tag ?? '');
      let count = 0;
      const targetSel = group.dataset.target;
      const target = targetSel ? doc.querySelector(targetSel) : null;
      if (target) {
        for (const item of Array.from(target.children) as HTMLElement[]) {
          const tags = (item.dataset.tags ?? '').split(/\s+/).filter(Boolean);
          const show = values.length === 0 || values.some((v) => tags.includes(v));
          item.hidden = !show;
          if (show) count++;
        }
      } else {
        count = on.reduce((n, c) => n + (Number(c.querySelector('small')?.textContent) || 0), 0);
      }
      if (status && announce) {
        status.textContent = values.length
          ? template.replace('{count}', String(count)).replace('{tags}', on.map(chipText).join(', '))
          : '';
      }
      if (announce) {
        const Custom = (doc.defaultView as (Window & typeof globalThis) | null)?.CustomEvent;
        if (Custom) {
          group.dispatchEvent(
            new Custom<TagsChangeDetail>('sg:tags-change', { bubbles: true, detail: { pressed: values } }),
          );
        }
      }
    };

    group.addEventListener('click', (e) => {
      const chip = (e.target as Element).closest<HTMLElement>('.sg-tag[data-tag]');
      if (!chip || !group.contains(chip)) return;
      e.preventDefault();
      chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
      update(true);
    });

    update(false);
  }
}
