import { afterEach, describe, expect, test, vi } from 'vitest';
import { dom } from '../../test/render.js';
import { fire, flush } from '../../test/events.js';
import { CodeBlock } from '../components/CodeBlock/CodeBlock.js';
import { init } from './code-copy.js';

afterEach(() => vi.useRealTimers());

function setup() {
  const d = dom(<CodeBlock filename="a.js" language="JS">{'const a = 1;'}</CodeBlock>);
  const btn = d.querySelector<HTMLButtonElement>('.sg-copy')!;
  const status = d.querySelector('.cb-status')!;
  const label = btn.querySelector('span')!;
  return { d, btn, status, label };
}

describe('code-copy', () => {
  test('un-hides the button and is idempotent', () => {
    const { d, btn } = setup();
    expect(btn.hidden).toBe(true);
    init(d);
    init(d);
    expect(btn.hidden).toBe(false);
    expect(d.querySelector('.sg-code')!.hasAttribute('data-sg-code-copy')).toBe(true);
  });

  test('copies the text, shows Copied for two seconds and announces it once', async () => {
    const { d, btn, status, label } = setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(d.defaultView!.navigator, 'clipboard', { value: { writeText }, configurable: true });
    init(d);
    init(d);
    vi.useFakeTimers();
    fire(d, btn, 'click');
    await vi.advanceTimersByTimeAsync(0);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith('const a = 1;');
    expect(label.textContent).toBe('Copied');
    expect(status.textContent).toBe('Code copied to clipboard');
    await vi.advanceTimersByTimeAsync(2000);
    expect(label.textContent).toBe('Copy');
    expect(status.textContent).toBe('');
  });

  test('says "Select and copy" and announces it when the clipboard is blocked', async () => {
    const { d, btn, status, label } = setup();
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.defineProperty(d.defaultView!.navigator, 'clipboard', { value: { writeText }, configurable: true });
    init(d);
    fire(d, btn, 'click');
    await flush();
    expect(label.textContent).toBe('Select and copy');
    expect(status.textContent).toBe('Select and copy');
  });
});
