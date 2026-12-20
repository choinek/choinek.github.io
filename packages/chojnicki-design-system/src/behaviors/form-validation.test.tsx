import { describe, expect, test, vi } from 'vitest';
import { dom } from '../../test/render.js';
import { fire, flush, type } from '../../test/events.js';
import { ContactForm } from '../components/ContactForm/ContactForm.js';
import { Newsletter } from '../components/Newsletter/Newsletter.js';
import { init } from './form-validation.js';

const contact = <ContactForm action="https://forms.example/f/1" heading="Hi" topics={["A", "B"]} messageHint="Hint" successMessage="Sent. I will reply soon." />;

function setup(el = contact) {
  const d = dom(el);
  init(d);
  const form = d.querySelector('form')!;
  const q = <T extends Element>(s: string) => d.querySelector<T>(s)!;
  return { d, form, q };
}

function submit(d: Document, form: HTMLFormElement) {
  return fire(d, form, 'submit');
}

describe('form-validation', () => {
  test('turns native validation off and is idempotent', () => {
    const { d, form } = setup();
    init(d);
    expect(form.hasAttribute('novalidate')).toBe(true);
    expect(form.hasAttribute('data-sg-form-init')).toBe(true);
  });

  test('invalid submit is cancelled, fields are marked, summary lists them, focus goes to the first invalid one', () => {
    const { d, form, q } = setup();
    q<HTMLInputElement>('#contact-mail').value = 'maria@';
    const e = submit(d, form);
    expect(e.defaultPrevented).toBe(true);

    const name = q<HTMLInputElement>('#contact-name');
    expect(name.getAttribute('aria-invalid')).toBe('true');
    expect(name.closest('.sg-field')!.getAttribute('data-invalid')).toBe('true');
    const err = q('#contact-name-err');
    expect(err.className).toContain('sg-error');
    expect(err.querySelector('svg')).not.toBeNull();
    expect(err.textContent).toBe('Name is required.');
    expect(name.getAttribute('aria-describedby')).toBe('contact-name-err');

    const mail = q<HTMLInputElement>('#contact-mail');
    expect(q('#contact-mail-err').textContent).toBe('Enter a full email address, like name@company.com.');
    expect(mail.getAttribute('aria-invalid')).toBe('true');

    // optional field untouched
    expect(q('#contact-org').hasAttribute('aria-invalid')).toBe(false);

    // message keeps its hint in aria-describedby next to the error
    expect(q('#contact-msg').getAttribute('aria-describedby')).toBe('contact-msg-hint contact-msg-err');

    const links = d.querySelectorAll('[data-sg-summary] ul a');
    expect(links).toHaveLength(3);
    expect(links[0]!.getAttribute('href')).toBe('#contact-name');
    expect(d.querySelector('[data-sg-summary] .sg-error')!.textContent).toBe('Please fix the following before sending:');
    expect(d.activeElement).toBe(name);
  });

  test('errors clear as the user fixes the field, and the error element is not duplicated', () => {
    const { d, form, q } = setup();
    submit(d, form);
    submit(d, form);
    expect(d.querySelectorAll('#contact-name-err')).toHaveLength(1);
    const name = q<HTMLInputElement>('#contact-name');
    type(d, name, 'Maria');
    expect(d.querySelector('#contact-name-err')).toBeNull();
    expect(name.hasAttribute('aria-invalid')).toBe(false);
    expect(name.hasAttribute('aria-describedby')).toBe(false);
    expect(name.closest('.sg-field')!.hasAttribute('data-invalid')).toBe(false);
  });

  test('leaving a field with a bad value validates it before submit', () => {
    const { d, q } = setup();
    const mail = q<HTMLInputElement>('#contact-mail');
    mail.value = 'nope';
    fire(d, mail, 'focusout');
    expect(mail.getAttribute('aria-invalid')).toBe('true');
    // an empty untouched field is not nagged
    const name = q<HTMLInputElement>('#contact-name');
    fire(d, name, 'focusout');
    expect(name.hasAttribute('aria-invalid')).toBe(false);
  });

  test('valid submit posts with fetch and replaces the form with a status message', async () => {
    const { d, form, q } = setup();
    q<HTMLInputElement>('#contact-name').value = 'Maria';
    q<HTMLInputElement>('#contact-mail').value = 'maria@example.com';
    q<HTMLTextAreaElement>('#contact-msg').value = 'Hello';
    const fetchMock = vi.fn(async () => ({ ok: true }) as Response);
    (d.defaultView as unknown as { fetch: unknown }).fetch = fetchMock;
    const e = submit(d, form);
    expect(e.defaultPrevented).toBe(true);
    await flush();
    await flush();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const call = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(call[0]).toBe('https://forms.example/f/1');
    expect(call[1].method).toBe('POST');
    const status = q('[data-sg-status]');
    expect(status.getAttribute('role')).toBe('status');
    expect(status.textContent).toBe('Sent. I will reply soon.');
    expect(status.querySelector('.sg-success')).not.toBeNull();
    expect(form.hasAttribute('data-sg-done')).toBe(true);
    expect(d.activeElement).toBe(status);
  });

  test('a failed send keeps the form and shows an error in the status region', async () => {
    const { d, form, q } = setup();
    q<HTMLInputElement>('#contact-name').value = 'Maria';
    q<HTMLInputElement>('#contact-mail').value = 'maria@example.com';
    q<HTMLTextAreaElement>('#contact-msg').value = 'Hello';
    (d.defaultView as unknown as { fetch: unknown }).fetch = vi.fn(async () => ({ ok: false, status: 500 }) as Response);
    submit(d, form);
    await flush();
    await flush();
    expect(form.hasAttribute('data-sg-done')).toBe(false);
    expect(q('[data-sg-status] .sg-error').textContent).toContain('not sent');
    expect(q<HTMLButtonElement>('button[type="submit"]').disabled).toBe(false);
  });

  test('a filled honeypot sends nothing but looks like success', async () => {
    const { d, form, q } = setup();
    const fetchMock = vi.fn();
    (d.defaultView as unknown as { fetch: unknown }).fetch = fetchMock;
    q<HTMLInputElement>('input[name="_gotcha"]').value = 'spam';
    submit(d, form);
    await flush();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(q('[data-sg-status]').textContent).toBe('Sent. I will reply soon.');
  });

  test('ajax=false lets the browser post after validation', () => {
    const { d, form, q } = setup(<ContactForm action="/x" heading="H" topics={['A']} ajax={false} />);
    q<HTMLInputElement>('#contact-name').value = 'M';
    q<HTMLInputElement>('#contact-mail').value = 'm@x.io';
    q<HTMLTextAreaElement>('#contact-msg').value = 'Hi';
    expect(submit(d, form).defaultPrevented).toBe(false);
  });

  test('custom messages from data attributes', () => {
    const { d, form, q } = setup(
      <ContactForm action="/x" heading="H" topics={['A']} messages={{ required: 'Uzupełnij pole „{label}”.', summary: 'Popraw błędy:' }} />,
    );
    submit(d, form);
    expect(q('#contact-name-err').textContent).toBe('Uzupełnij pole „Name”.');
    expect(q('[data-sg-summary] .sg-error').textContent).toBe('Popraw błędy:');
  });

  test('newsletter: single field, no summary, error is linked and focused', () => {
    const { d, form, q } = setup(
      <Newsletter action="/n" heading="One email a month">Promise.</Newsletter>,
    );
    const e = submit(d, form);
    expect(e.defaultPrevented).toBe(true);
    const input = q<HTMLInputElement>('#newsletter-mail');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('newsletter-mail-err');
    expect(q('#newsletter-mail-err').textContent).toBe('Email is required.');
    expect(d.activeElement).toBe(input);
  });

  test('radio groups and checkboxes that are required are validated as groups', () => {
    const d = dom(
      <form data-sg-form="" action="/x">
        <fieldset className="sg-field" id="size">
          <legend>Company size <span className="req">(required)</span></legend>
          <label className="sg-check"><input type="radio" name="size" id="size-a" value="a" required /> A</label>
          <label className="sg-check"><input type="radio" name="size" id="size-b" value="b" required /> B</label>
        </fieldset>
        <div className="sg-field"><label className="sg-check"><input type="checkbox" id="ok" name="ok" required /> I agree</label></div>
      </form>,
    );
    init(d);
    const e = fire(d, d.querySelector('form')!, 'submit');
    expect(e.defaultPrevented).toBe(true);
    expect(d.querySelectorAll('#size-err')).toHaveLength(1);
    expect(d.querySelector('#size')!.getAttribute('aria-describedby')).toBe('size-err');
    expect(d.querySelector('#size-err')!.textContent).toBe('Company size is required.');
    expect(d.querySelector('#ok')!.getAttribute('aria-invalid')).toBe('true');
    (d.querySelector('#size-b') as HTMLInputElement).checked = true;
    fire(d, d.querySelector('#size-b')!, 'change');
    expect(d.querySelector('#size-err')).toBeNull();
  });
});
