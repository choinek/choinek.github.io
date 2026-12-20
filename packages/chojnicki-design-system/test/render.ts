import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Window } from 'happy-dom';

/** Static HTML of an element, exactly as the site will ship it. */
export function render(el: ReactElement): string {
  return renderToStaticMarkup(el);
}

/** Renders into a happy-dom document so tests can query structure and ARIA. */
export function dom(el: ReactElement): Document {
  const window = new Window();
  window.document.body.innerHTML = renderToStaticMarkup(el);
  return window.document as unknown as Document;
}
