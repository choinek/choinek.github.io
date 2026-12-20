import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { FormSection } from './FormSection.js';

describe('FormSection', () => {
  const d = dom(
    <FormSection id="about" number="01" heading="About you" level={3} description="Two fields.">
      <p>fields</p>
    </FormSection>,
  );
  const group = d.querySelector('[role="group"]')!;

  test('is a group named by a heading of the requested level', () => {
    const h = group.querySelector('h3')!;
    expect(group.getAttribute('aria-labelledby')).toBe('about');
    expect(h.id).toBe('about');
    expect(h.textContent).toBe('About you');
  });

  test('the number is decorative', () => {
    const no = group.querySelector('.sg-form-section-no')!;
    expect(no.textContent).toBe('01');
    expect(no.getAttribute('aria-hidden')).toBe('true');
    expect(no.hasAttribute('data-a11y-decorative')).toBe(true);
  });

  test('the number can be left out, and fields go in the grid', () => {
    expect(dom(<FormSection id="x" heading="X"><i /></FormSection>).querySelector('.sg-form-section-no')).toBeNull();
    expect(group.querySelector('.sg-form-fields p')).not.toBeNull();
  });
});
