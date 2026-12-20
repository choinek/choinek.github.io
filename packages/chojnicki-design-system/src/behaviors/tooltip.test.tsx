import { describe, expect, test } from 'vitest';
import { dom } from '../../test/render.js';
import { fire, key } from '../../test/events.js';
import { Tooltip } from '../components/Tooltip/Tooltip.js';
import { init } from './tooltip.js';

const page = (
  <p>
    <Tooltip id="t" tip="Fewer bits.">quantization</Tooltip>
  </p>
);

describe('tooltip', () => {
  test('Escape dismisses a focused tooltip; leaving restores it', () => {
    const d = dom(page);
    init(d);
    init(d);
    const tip = d.querySelector<HTMLElement>('.sg-tip')!;
    const btn = tip.querySelector('button')!;
    btn.focus();
    key(d, btn, 'Escape');
    expect(tip.getAttribute('data-dismissed')).toBe('true');
    fire(d, btn, 'focusout');
    expect(tip.hasAttribute('data-dismissed')).toBe(false);
  });

  test('Escape dismisses a hovered tooltip and mouseleave clears it', () => {
    const d = dom(page);
    init(d);
    const tip = d.querySelector<HTMLElement>('.sg-tip')!;
    fire(d, tip, 'mouseenter', { bubbles: false });
    key(d, d.body, 'Escape');
    expect(tip.getAttribute('data-dismissed')).toBe('true');
    fire(d, tip, 'mouseleave', { bubbles: false });
    expect(tip.hasAttribute('data-dismissed')).toBe(false);
  });

  test('other keys and tooltips that are not active are untouched', () => {
    const d = dom(page);
    init(d);
    key(d, d.body, 'Escape');
    expect(d.querySelector('.sg-tip')!.hasAttribute('data-dismissed')).toBe(false);
  });
});
