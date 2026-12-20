/** Shared helpers for the behaviour modules. Not part of the public API. */

/** The document that owns a root (a Document is its own owner). */
export function docOf(root: ParentNode): Document {
  return ((root as Node).ownerDocument ?? (root as unknown as Document)) as Document;
}

/** The window of a root's document, if there is one. */
export function winOf(root: ParentNode): (Window & typeof globalThis) | null {
  return (docOf(root).defaultView as (Window & typeof globalThis) | null) ?? null;
}

/**
 * Marks an element as enhanced by `key`. Returns false when it already was, so init() stays idempotent.
 */
export function claim(el: Element, key: string): boolean {
  const attr = `data-sg-${key}`;
  if (el.hasAttribute(attr)) return false;
  el.setAttribute(attr, '');
  return true;
}

/** The root itself (when it matches) followed by its matching descendants. */
export function select<T extends Element>(root: ParentNode, selector: string): T[] {
  const found = Array.from(root.querySelectorAll<T>(selector));
  const self = root as unknown as Element;
  if (typeof self.matches === 'function' && self.matches(selector)) found.unshift(self as T);
  return found;
}
