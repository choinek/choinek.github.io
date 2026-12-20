import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { ContactForm } from './ContactForm.js';

const el = (
  <ContactForm
    action="https://formspree.io/f/abc"
    eyebrow="Contact"
    heading="Tell me what you want to build"
    intro="I reply within two working days."
    topics={[{ label: 'Private RAG database', description: 'Answers from your own documents' }, 'Something else']}
    messageHint="What data do you have?"
    emailHref="mailto:hi@example.com"
    privacy={<>By sending, you agree I store your message. <a href="/privacy/">Privacy policy</a>.</>}
    hiddenFields={{ _subject: 'Contact' }}
  />
);

describe('ContactForm', () => {
  const d = dom(el);
  const form = d.querySelector('form')!;

  test('form posts to the action and is named by its heading', () => {
    expect(form.className).toContain('sg-form');
    expect(form.getAttribute('action')).toBe('https://formspree.io/f/abc');
    expect(form.getAttribute('method')).toBe('post');
    expect(form.getAttribute('aria-labelledby')).toBe('contact-heading');
    expect(form.querySelector('h2#contact-heading')!.textContent).toBe('Tell me what you want to build');
    expect(form.querySelector('p.sg-label')!.textContent).toBe('Contact');
  });

  test('every control has a label tied by id and the right autocomplete', () => {
    const controls = Array.from(form.querySelectorAll('input, select, textarea')).filter(
      (c) => c.getAttribute('type') !== 'hidden' && !c.closest('.sg-hp'),
    );
    expect(controls).toHaveLength(6);
    for (const c of controls) {
      const labelled = form.querySelector(`label[for="${c.id}"]`) ?? c.closest('label');
      expect(labelled, c.id).not.toBeNull();
    }
    expect(form.querySelector('#contact-name')!.getAttribute('autocomplete')).toBe('name');
    expect(form.querySelector('#contact-mail')!.getAttribute('autocomplete')).toBe('email');
    expect(form.querySelector('#contact-mail')!.getAttribute('type')).toBe('email');
    expect(form.querySelector('#contact-org')!.getAttribute('autocomplete')).toBe('organization');
    expect(form.querySelector('#contact-name')!.hasAttribute('required')).toBe(true);
    expect(form.querySelector('#contact-org')!.hasAttribute('required')).toBe(false);
    expect(form.querySelectorAll('#contact-topic input[type="radio"][name="topic"]')).toHaveLength(2);
  });

  test('message hint is linked with aria-describedby and spans the grid', () => {
    expect(form.querySelector('#contact-msg')!.getAttribute('aria-describedby')).toBe('contact-msg-hint');
    expect(form.querySelector('#contact-msg-hint')!.textContent).toBe('What data do you have?');
    expect(form.querySelector('#contact-msg')!.closest('.sg-field')!.className).toContain('full');
  });

  test('is built from three numbered sections, each a named group, under an h2', () => {
    const groups = Array.from(form.querySelectorAll('[role="group"]'));
    expect(groups.map((g) => g.querySelector('h3')!.textContent)).toEqual(['About you', 'What do you need?', 'Details']);
    for (const g of groups) {
      expect(g.getAttribute('aria-labelledby')).toBe(g.querySelector('h3')!.id);
      expect(g.querySelector('.sg-form-section-no')!.getAttribute('aria-hidden')).toBe('true');
    }
    expect(Array.from(form.querySelectorAll('.sg-form-section-no')).map((n) => n.textContent)).toEqual(['01', '02', '03']);
  });

  test('topics are choice cards with the first checked, or a select on request', () => {
    expect(form.querySelectorAll('fieldset.sg-choices label.sg-choice')).toHaveLength(2);
    expect(form.querySelector('.sg-choice-desc')!.textContent).toBe('Answers from your own documents');
    expect((form.querySelector('#contact-topic input') as HTMLInputElement).hasAttribute('checked')).toBe(true);
    const sel = dom(<ContactForm action="/x" heading="h" topics={['a', 'b']} topicStyle="select" />);
    expect(sel.querySelectorAll('select#contact-topic option')).toHaveLength(2);
  });

  test('has one primary submit and a quiet mailto link', () => {
    expect(form.querySelectorAll('button[type="submit"].sg-btn.sg-btn-primary')).toHaveLength(1);
    const link = form.querySelector('a.sg-link')!;
    expect(link.getAttribute('href')).toBe('mailto:hi@example.com');
    expect(link.querySelector('span[aria-hidden="true"]')!.textContent).toBe('→');
  });

  test('honeypot is hidden from assistive tech and the tab order', () => {
    const hp = form.querySelector('.sg-hp')!;
    expect(hp.getAttribute('aria-hidden')).toBe('true');
    const input = hp.querySelector('input')!;
    expect(input.getAttribute('name')).toBe('_gotcha');
    expect(input.getAttribute('tabindex')).toBe('-1');
    expect(input.getAttribute('autocomplete')).toBe('off');
  });

  test('summary (role=alert) and status (role=status) regions plus templates exist', () => {
    expect(form.querySelector('[role="alert"][data-sg-summary]')).not.toBeNull();
    expect(form.querySelector('[role="status"][data-sg-status]')).not.toBeNull();
    const tpl = (n: string) => (form.querySelector(`template[data-sg-${n}]`) as HTMLTemplateElement).content;
    expect(tpl('success').querySelector('.sg-success')).not.toBeNull();
    expect(tpl('failure').querySelector('.sg-error')).not.toBeNull();
    expect(tpl('error').querySelector('.sg-error')).not.toBeNull();
  });

  test('privacy link is present and hidden fields pass through', () => {
    expect(form.querySelector('.sg-form-privacy a')!.getAttribute('href')).toBe('/privacy/');
    expect(form.querySelector('input[type="hidden"][name="_subject"]')!.getAttribute('value')).toBe('Contact');
  });
});
