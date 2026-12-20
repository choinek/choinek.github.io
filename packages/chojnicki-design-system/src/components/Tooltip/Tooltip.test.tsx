import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { Tooltip } from './Tooltip.js';

describe('Tooltip', () => {
  test('trigger is described by the tooltip', () => {
    const d = dom(
      <p>
        runs offline thanks to <Tooltip id="tip-q" tip="Fewer bits per weight.">quantization</Tooltip>.
      </p>,
    );
    const tip = d.querySelector('span.sg-tip')!;
    const btn = tip.querySelector('button.sg-tip-trigger')!;
    expect(btn.getAttribute('type')).toBe('button');
    expect(btn.getAttribute('aria-describedby')).toBe('tip-q');
    expect(btn.textContent).toBe('quantization');
    const role = tip.querySelector('[role="tooltip"]')!;
    expect(role.id).toBe('tip-q');
    expect(role.textContent).toBe('Fewer bits per weight.');
  });
});
