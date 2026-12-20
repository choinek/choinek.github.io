/** Small helpers to dispatch events inside a happy-dom document. */
type Win = Window & typeof globalThis;
const win = (d: Document) => d.defaultView as unknown as Win;

export function fire(d: Document, target: EventTarget, type: string, init: EventInit = {}): Event {
  const e = new (win(d).Event)(type, { bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(e);
  return e;
}

export function key(d: Document, target: EventTarget, k: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const e = new (win(d).KeyboardEvent)('keydown', { key: k, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(e);
  return e;
}

export function type(d: Document, input: HTMLInputElement | HTMLTextAreaElement, value: string): void {
  input.value = value;
  fire(d, input, 'input');
}

/** Resolves after pending promises and timers of 0ms. */
export const flush = () => new Promise<void>((r) => setTimeout(r, 0));
