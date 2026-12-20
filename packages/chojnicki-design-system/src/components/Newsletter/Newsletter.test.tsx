import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { Newsletter } from './Newsletter.js';

describe('Newsletter', () => {
  const d = dom(
    <Newsletter action="https://buttondown.com/api/emails/embed-subscribe/x" eyebrow="Newsletter" heading="One email a month. Only signal." placeholder="name@company.com">
      What I built, what I learned, and one track.
    </Newsletter>,
  );
  const form = d.querySelector('form.sg-newsletter')!;

  test('matches the preview structure', () => {
    expect(form.getAttribute('aria-labelledby')).toBe('newsletter-heading');
    expect(form.querySelector('p.sg-label')!.textContent).toBe('Newsletter');
    expect(form.querySelector('h2#newsletter-heading')!.textContent).toBe('One email a month. Only signal.');
    expect(form.querySelector(':scope > p:not(.sg-label):not(.sg-error):not(.sg-success)')!.textContent).toContain('What I built');
    const inline = form.querySelector('.sg-inline')!;
    expect(inline.querySelector('.sg-field > label')!.getAttribute('for')).toBe('newsletter-mail');
    const input = inline.querySelector('input.sg-input')!;
    expect(input.getAttribute('type')).toBe('email');
    expect(input.getAttribute('autocomplete')).toBe('email');
    expect(input.getAttribute('name')).toBe('email');
    expect(input.hasAttribute('required')).toBe(true);
    expect(input.getAttribute('placeholder')).toBe('name@company.com');
    expect(inline.querySelector('button.sg-btn.sg-btn-primary[type="submit"]')!.textContent).toBe('Subscribe');
  });

  test('no pre-ticked consent box, has a honeypot and a status region', () => {
    expect(form.querySelector('input[type="checkbox"]')).toBeNull();
    expect(form.querySelector('.sg-hp[aria-hidden="true"] input[tabindex="-1"]')).not.toBeNull();
    expect(form.querySelector('[role="status"]')).not.toBeNull();
    expect((form.querySelector('template[data-sg-success]') as HTMLTemplateElement).content.textContent).toBe('Check your inbox to confirm.');
  });
});
