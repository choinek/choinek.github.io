import { claim, docOf, select, winOf } from './_util.js';

const DEFAULTS = {
  required: '{label} is required.',
  email: 'Enter a full email address, like name@company.com.',
  summary: 'Please fix the following before sending:',
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function fmt(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);
}

function template(form: Element, name: string): Element | null {
  const t = form.querySelector<HTMLTemplateElement>(`template[data-sg-${name}]`);
  return t?.content.firstElementChild ?? null;
}

/**
 * Validation and submission flow for ContactForm and Newsletter (`form[data-sg-form]`):
 * - turns off native validation (novalidate) so the form's own messages are used;
 * - on submit, marks invalid fields (aria-invalid, data-invalid, an `.sg-error` linked by aria-describedby),
 *   lists them in the role="alert" summary when the form has one, and moves focus to the first invalid field;
 * - validates a field when you leave it (once it has a value or the form was submitted) and clears its error as you fix it;
 * - ignores a filled honeypot silently (the bot is shown the success message and nothing is sent);
 * - posts with fetch and replaces the form with the success message in the role="status" region, unless
 *   `data-ajax="false"`, in which case the browser posts normally after validation.
 * Without JavaScript the browser's own validation and a normal post apply. Safe to call more than once.
 */
export function init(root: ParentNode = document): void {
  const doc = docOf(root);
  const win = winOf(root);
  for (const form of select<HTMLFormElement>(root, 'form[data-sg-form]')) {
    if (!claim(form, 'form-init')) continue;
    form.setAttribute('novalidate', '');

    const msg = {
      required: form.dataset.msgRequired ?? DEFAULTS.required,
      email: form.dataset.msgEmail ?? DEFAULTS.email,
      summary: form.dataset.msgSummary ?? DEFAULTS.summary,
    };
    const honeypot = form.dataset.honeypot;
    const summary = form.querySelector<HTMLElement>('[data-sg-summary]');
    const status = form.querySelector<HTMLElement>('[data-sg-status]');
    let submitted = false;

    const controls = (): Control[] =>
      Array.from(form.querySelectorAll<Control>('input, select, textarea')).filter((c) => {
        const type = c.getAttribute('type');
        return type !== 'hidden' && type !== 'submit' && !c.closest('.sg-hp') && !c.closest('template');
      });

    const fieldOf = (c: Control) => c.closest<HTMLElement>('.sg-field');
    const labelOf = (c: Control): string => {
      const el = fieldOf(c)?.querySelector('label, legend');
      if (!el) return c.getAttribute('name') ?? '';
      const clone = el.cloneNode(true) as Element;
      clone.querySelectorAll('.req, input').forEach((n) => n.remove());
      return (clone.textContent ?? '').trim();
    };

    /** The error message for a control, or null when it is fine. */
    const check = (c: Control): string | null => {
      const type = c.getAttribute('type');
      const required = c.hasAttribute('required');
      if (type === 'radio') {
        if (!required) return null;
        const group = controls().filter((o) => o.getAttribute('type') === 'radio' && o.getAttribute('name') === c.getAttribute('name'));
        return group.some((o) => (o as HTMLInputElement).checked) ? null : fmt(msg.required, { label: labelOf(c) });
      }
      if (type === 'checkbox') {
        return required && !(c as HTMLInputElement).checked ? fmt(msg.required, { label: labelOf(c) }) : null;
      }
      const value = c.value.trim();
      if (required && value === '') return fmt(msg.required, { label: labelOf(c) });
      if (type === 'email' && value !== '' && !EMAIL.test(value)) return msg.email;
      return null;
    };

    const setError = (c: Control, message: string | null) => {
      const field = fieldOf(c);
      if (!field) return;
      const base = field.tagName === 'FIELDSET' && field.id ? field.id : c.id;
      const errId = `${base}-err`;
      const targets: Element[] = field.tagName === 'FIELDSET' ? [field] : [c];
      field.querySelectorAll(`[id="${errId}"]`).forEach((n) => n.remove());
      for (const t of targets) {
        const ids = (t.getAttribute('aria-describedby') ?? '').split(/\s+/).filter((x) => x && x !== errId);
        if (message) ids.push(errId);
        if (ids.length) t.setAttribute('aria-describedby', ids.join(' '));
        else t.removeAttribute('aria-describedby');
      }
      const inputs = field.tagName === 'FIELDSET' ? Array.from(field.querySelectorAll('input')) : [c];
      for (const i of inputs) {
        if (message) i.setAttribute('aria-invalid', 'true');
        else i.removeAttribute('aria-invalid');
      }
      if (message) {
        field.setAttribute('data-invalid', 'true');
        const proto = template(form, 'error');
        const p = (proto ? proto.cloneNode(true) : doc.createElement('p')) as HTMLElement;
        p.classList.add('sg-error');
        p.id = errId;
        const span = p.querySelector('span');
        (span ?? p).textContent = message;
        field.append(p);
      } else {
        field.removeAttribute('data-invalid');
      }
    };

    const renderSummary = (problems: Array<{ c: Control; message: string }>) => {
      if (!summary) return;
      summary.replaceChildren();
      if (!problems.length) return;
      const proto = template(form, 'error');
      const lead = (proto ? proto.cloneNode(true) : doc.createElement('p')) as HTMLElement;
      lead.classList.add('sg-error');
      lead.removeAttribute('id');
      (lead.querySelector('span') ?? lead).textContent = msg.summary;
      const ul = doc.createElement('ul');
      for (const { c, message } of problems) {
        const li = doc.createElement('li');
        const a = doc.createElement('a');
        a.href = `#${c.id}`;
        a.textContent = message;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          c.focus();
        });
        li.append(a);
        ul.append(li);
      }
      summary.append(lead, ul);
    };

    const validateAll = () => {
      const problems: Array<{ c: Control; message: string }> = [];
      const seenGroups = new Set<string>();
      for (const c of controls()) {
        if (c.getAttribute('type') === 'radio') {
          const n = c.getAttribute('name') ?? '';
          if (seenGroups.has(n)) continue;
          seenGroups.add(n);
        }
        const message = check(c);
        setError(c, message);
        if (message) problems.push({ c, message });
      }
      renderSummary(problems);
      return problems;
    };

    const finish = (node: Element | null, done: boolean) => {
      if (!status) return;
      status.replaceChildren(...(node ? [node.cloneNode(true)] : []));
      if (done) {
        form.setAttribute('data-sg-done', '');
        status.focus();
      }
    };

    form.addEventListener('focusout', (e) => {
      const c = e.target as Control;
      if (!controls().includes(c)) return;
      if (submitted || (c.value ?? '').trim() !== '' || fieldOf(c)?.hasAttribute('data-invalid')) {
        const message = check(c);
        setError(c, message);
        if (!message && summary) renderSummary([]);
      }
    });
    form.addEventListener('input', (e) => {
      const c = e.target as Control;
      if (controls().includes(c) && fieldOf(c)?.hasAttribute('data-invalid')) setError(c, check(c));
    });
    form.addEventListener('change', (e) => {
      const c = e.target as Control;
      if (controls().includes(c) && fieldOf(c)?.hasAttribute('data-invalid')) setError(c, check(c));
    });

    form.addEventListener('submit', (e) => {
      submitted = true;
      if (status) status.replaceChildren();
      const trap = honeypot ? form.querySelector<HTMLInputElement>(`input[name="${honeypot}"]`) : null;
      if (trap && trap.value.trim() !== '') {
        e.preventDefault();
        finish(template(form, 'success'), true);
        return;
      }
      const problems = validateAll();
      if (problems.length) {
        e.preventDefault();
        problems[0]?.c.focus();
        return;
      }
      if (form.dataset.ajax === 'false' || !form.getAttribute('action') || !win?.fetch) return;
      e.preventDefault();
      const buttons = Array.from(form.querySelectorAll<HTMLButtonElement>('button[type="submit"]'));
      buttons.forEach((b) => (b.disabled = true));
      form.setAttribute('aria-busy', 'true');
      win
        .fetch(form.action, {
          method: (form.getAttribute('method') ?? 'post').toUpperCase(),
          body: new win.FormData(form),
          headers: { Accept: 'application/json' },
        })
        .then((res) => {
          if (!res.ok) throw new Error(String(res.status));
          finish(template(form, 'success'), true);
        })
        .catch(() => finish(template(form, 'failure'), false))
        .finally(() => {
          buttons.forEach((b) => (b.disabled = false));
          form.removeAttribute('aria-busy');
        });
    });
  }
}
