import { describe, expect, test } from 'vitest';
import { dom, render } from '../../../test/render.js';
import {
  Checkbox,
  FieldError,
  RadioGroup,
  Select,
  SuccessMessage,
  TextInput,
  Textarea,
  describedBy,
} from './FormControls.js';

describe('TextInput', () => {
  test('label is tied to the input and the markup matches the preview', () => {
    const d = dom(<TextInput id="n1" name="name" label="Name" autoComplete="name" defaultValue="Maria" />);
    const field = d.querySelector('div.sg-field')!;
    expect(field.hasAttribute('data-invalid')).toBe(false);
    expect(field.querySelector('label')!.getAttribute('for')).toBe('n1');
    const input = field.querySelector('input.sg-input')!;
    expect(input.id).toBe('n1');
    expect(input.getAttribute('autocomplete')).toBe('name');
    expect(input.hasAttribute('aria-describedby')).toBe(false);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });

  test('required is written in words and set on the control', () => {
    const d = dom(<TextInput id="e" label="Email" type="email" required />);
    expect(d.querySelector('label')!.textContent).toBe('Email (required)');
    expect(d.querySelector('label .req')!.textContent).toBe('(required)');
    expect(d.querySelector('input')!.hasAttribute('required')).toBe(true);
    expect(d.querySelector('input')!.getAttribute('type')).toBe('email');
  });

  test('hint then error are linked with aria-describedby; invalid state is exposed', () => {
    const d = dom(<TextInput id="e1" label="Email" required hint="We never share it." error="Enter a full email address." />);
    const field = d.querySelector('.sg-field')!;
    expect(field.getAttribute('data-invalid')).toBe('true');
    const input = field.querySelector('input')!;
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('e1-hint e1-err');
    expect(field.querySelector('p.sg-hint#e1-hint')!.textContent).toBe('We never share it.');
    const err = field.querySelector('p.sg-error#e1-err')!;
    expect(err.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    expect(err.querySelector('span')!.textContent).toBe('Enter a full email address.');
    // hint sits between label and control, error after it
    const order = Array.from(field.children).map((c) => c.tagName);
    expect(order).toEqual(['LABEL', 'P', 'INPUT', 'P']);
  });

  test('describedBy helper', () => {
    expect(describedBy('x', {})).toBeUndefined();
    expect(describedBy('x', { error: 'e' })).toBe('x-err');
  });
});

describe('Select', () => {
  test('native select inside .sg-select, label tied by id', () => {
    const d = dom(<Select id="s1" name="topic" label="Topic" options={['A', { value: 'b', label: 'B' }]} />);
    expect(d.querySelector('label')!.getAttribute('for')).toBe('s1');
    const select = d.querySelector('.sg-field > .sg-select > select')!;
    expect(select.id).toBe('s1');
    expect(Array.from(select.querySelectorAll('option')).map((o) => [o.value, o.textContent])).toEqual([
      ['A', 'A'],
      ['b', 'B'],
    ]);
  });

  test('error wires aria-describedby and aria-invalid', () => {
    const d = dom(<Select id="s" label="Topic" error="Pick one." options={['A']} />);
    expect(d.querySelector('select')!.getAttribute('aria-invalid')).toBe('true');
    expect(d.querySelector('select')!.getAttribute('aria-describedby')).toBe('s-err');
  });
});

describe('Textarea', () => {
  test('uses sg-textarea, hint and required', () => {
    const d = dom(<Textarea id="m" name="message" label="Your message" hint="What should it answer?" required />);
    const t = d.querySelector('textarea.sg-textarea')!;
    expect(t.getAttribute('aria-describedby')).toBe('m-hint');
    expect(t.hasAttribute('required')).toBe(true);
    expect(d.querySelector('label')!.getAttribute('for')).toBe('m');
  });
});

describe('Checkbox', () => {
  test('whole label is clickable and success is a status message', () => {
    const d = dom(<Checkbox id="c" name="news" label="Send me the newsletter" defaultChecked success="Saved." />);
    const label = d.querySelector('.sg-field > label.sg-check')!;
    const input = label.querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(input.hasAttribute('checked')).toBe(true);
    expect(label.textContent).toContain('Send me the newsletter');
    const ok = d.querySelector('p.sg-success[role="status"]')!;
    expect(ok.querySelector('svg')).not.toBeNull();
    expect(ok.textContent).toBe('Saved.');
  });
});

describe('RadioGroup', () => {
  test('fieldset with legend and clickable labels', () => {
    const d = dom(
      <RadioGroup id="size" name="size" legend="Company size" defaultValue="solo" hint="Roughly." options={[{ value: 'solo', label: 'Just me' }, { value: 'small', label: '2–50 people' }]} />,
    );
    const fs = d.querySelector('fieldset.sg-field')!;
    expect(fs.querySelector('legend')!.textContent).toBe('Company size');
    expect(fs.getAttribute('aria-describedby')).toBe('size-hint');
    const radios = fs.querySelectorAll<HTMLInputElement>('label.sg-check > input[type="radio"]');
    expect(radios).toHaveLength(2);
    expect(radios[0]!.getAttribute('name')).toBe('size');
    expect(radios[0]!.hasAttribute('checked')).toBe(true);
    expect(radios[1]!.hasAttribute('checked')).toBe(false);
  });

  test('error is linked and radios are marked invalid', () => {
    const d = dom(<RadioGroup id="g" name="g" legend="Q" required error="Choose one." options={[{ value: 'a', label: 'A' }]} />);
    const fs = d.querySelector('fieldset')!;
    expect(fs.getAttribute('aria-describedby')).toBe('g-err');
    expect(fs.querySelector('input')!.getAttribute('aria-invalid')).toBe('true');
    expect(fs.querySelector('legend .req')).not.toBeNull();
  });
});

describe('messages', () => {
  test('FieldError and SuccessMessage keep icon plus text', () => {
    const e = render(<FieldError id="x">Bad</FieldError>);
    expect(e).toMatch(/^<p class="sg-error" id="x"><svg[^>]*aria-hidden="true"/);
    expect(e).toContain('<span>Bad</span>');
    const s = render(<SuccessMessage live>Done</SuccessMessage>);
    expect(s).toContain('role="status"');
    expect(s).toContain('class="sg-success"');
  });
});

describe('icons, suffixes and optional labels', () => {
  test('a leading icon is decorative and wraps the input in a control', () => {
    const d = dom(<TextInput id="n" label="Name" icon="user" />);
    const control = d.querySelector('.sg-control[data-icon]')!;
    expect(control.querySelector('svg.sg-control-icon')!.getAttribute('aria-hidden')).toBe('true');
    expect(control.querySelector('input.sg-input')).not.toBeNull();
  });

  test('a suffix is hidden from assistive tech unless it describes the value', () => {
    const plain = dom(<TextInput id="n" label="Documents" suffix="approx." />);
    expect(plain.querySelector('.sg-control-suffix')!.getAttribute('aria-hidden')).toBe('true');
    expect(plain.querySelector('input')!.hasAttribute('aria-describedby')).toBe(false);
    const unit = dom(<TextInput id="n" label="Budget" hint="Rough." suffix="EUR" suffixDescribes />);
    expect(unit.querySelector('.sg-control-suffix')!.hasAttribute('aria-hidden')).toBe(false);
    expect(unit.querySelector('input')!.getAttribute('aria-describedby')).toBe('n-hint n-suffix');
    expect(unit.querySelector('#n-suffix')!.textContent).toBe('EUR');
  });

  test('a select takes a leading icon; the plain markup is unchanged without one', () => {
    expect(dom(<Select id="s" label="Budget" icon="mail" options={['a']} />).querySelector('.sg-select[data-icon] svg')).not.toBeNull();
    expect(dom(<TextInput id="n" label="Name" />).querySelector('.sg-control')).toBeNull();
  });

  test('optionalLabel is written beside optional fields only', () => {
    expect(dom(<TextInput id="a" label="A" optionalLabel="(optional)" />).querySelector('label .req')!.textContent).toBe('(optional)');
    expect(dom(<TextInput id="a" label="A" required optionalLabel="(optional)" />).querySelector('label .req')!.textContent).toBe('(required)');
    expect(dom(<TextInput id="a" label="A" />).querySelector('label .req')).toBeNull();
  });
});

describe('RadioGroup cards', () => {
  const el = (
    <RadioGroup
      id="need"
      name="need"
      legend="What do you need?"
      variant="cards"
      defaultValue="rag"
      options={[
        { value: 'rag', label: 'Private RAG database', description: 'Answers from your own documents' },
        { value: 'ws', label: 'Workshop' },
        { value: 'off', label: 'Off', disabled: true },
      ]}
    />
  );
  const d = dom(el);

  test('each option is a label around a real radio with a title and optional description', () => {
    const cards = d.querySelectorAll('fieldset.sg-choices .sg-choice-grid > label.sg-choice');
    expect(cards).toHaveLength(3);
    expect(cards[0]!.querySelector('input[type="radio"]')!.hasAttribute('checked')).toBe(true);
    expect(cards[0]!.querySelector('.sg-choice-title')!.textContent).toBe('Private RAG database');
    expect(cards[0]!.querySelector('.sg-choice-desc')!.textContent).toBe('Answers from your own documents');
    expect(cards[1]!.querySelector('.sg-choice-desc')).toBeNull();
    expect(cards[2]!.querySelector('input')!.hasAttribute('disabled')).toBe(true);
  });

  test('the legend names the group', () => {
    expect(d.querySelector('fieldset > legend')!.textContent).toBe('What do you need?');
  });
});
