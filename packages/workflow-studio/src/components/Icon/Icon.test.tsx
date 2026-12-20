import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { iconNames } from '../../icons/icons.js';
import { Icon } from './Icon.js';

describe('Icon', () => {
  it.each(iconNames)('matches the legacy markup for %s (plus focusable=false)', (name) => {
    const html = render(<Icon name={name} size={20} />);
    expect(html.replace(' focusable="false"', '')).toBe(renderLegacy('Icon', { name, size: 20 }));
  });
});
