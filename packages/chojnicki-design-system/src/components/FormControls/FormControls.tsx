import type {
  CSSProperties,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';
import type { IconName } from '../../icons/index.js';

/** Ids of the hint and error elements a control points at with aria-describedby. */
export function fieldIds(id: string) {
  return { hint: `${id}-hint`, error: `${id}-err` };
}

/** The aria-describedby value for a control: its hint and, when invalid, its error. */
export function describedBy(id: string, parts: { hint?: ReactNode; error?: ReactNode }): string | undefined {
  const ids = fieldIds(id);
  const list = [parts.hint ? ids.hint : '', parts.error ? ids.error : ''].filter(Boolean);
  return list.length ? list.join(' ') : undefined;
}

export interface FieldHintProps extends BaseProps {
  /** Id the control references from aria-describedby. */
  id?: string;
  children: ReactNode;
}

/** A short helper sentence under a label. */
export function FieldHint({ id, className, style, children }: FieldHintProps) {
  return (
    <p className={cx('sg-hint', className)} id={id} style={style}>
      {children}
    </p>
  );
}

export interface FieldErrorProps extends BaseProps {
  /** Id the control references from aria-describedby, usually `${controlId}-err`. */
  id?: string;
  /** A sentence that says how to fix the problem. The icon is decorative: the text carries the meaning. */
  children?: ReactNode;
}

/** A field error: icon plus text, never colour alone. */
export function FieldError({ id, className, style, children }: FieldErrorProps) {
  return (
    <p className={cx('sg-error', className)} id={id} style={style}>
      <Icon name="error-circle" />
      <span>{children}</span>
    </p>
  );
}

export interface SuccessMessageProps extends BaseProps {
  children: ReactNode;
  /** Adds role="status" so the message is announced. Only useful when the element exists before its text does. */
  live?: boolean;
}

/** A success message: check icon plus text in green. */
export function SuccessMessage({ live, className, style, children }: SuccessMessageProps) {
  return (
    <p className={cx('sg-success', className)} role={live ? 'status' : undefined} style={style}>
      <Icon name="check-circle" />
      <span>{children}</span>
    </p>
  );
}

/** Props shared by every labelled control. */
export interface FieldBaseProps extends BaseProps {
  /** Id of the control. Hint and error ids derive from it (`${id}-hint`, `${id}-err`). Required: ids must be stable and unique. */
  id: string;
  /** Submitted field name. */
  name?: string;
  /** Visible label. Never replace it with a placeholder. */
  label: ReactNode;
  /** Helper text, linked with aria-describedby. */
  hint?: ReactNode;
  /** Error sentence. Sets aria-invalid and data-invalid and is linked with aria-describedby. */
  error?: ReactNode;
  /** Sets `required` and writes the requirement in words in the label. */
  required?: boolean;
  /** The words used for a required field. Default "(required)": do not rely on an asterisk. */
  requiredLabel?: string;
  /** Words shown beside the label of an optional field, for example "(optional)". Nothing is shown when omitted. */
  optionalLabel?: string;
}

export interface FieldProps extends FieldBaseProps {
  /** The native control. It must carry the same `id` and the `aria-describedby` from `describedBy()`. */
  children: ReactNode;
}

function Req({ required, label, optional }: { required?: boolean; label: string; optional?: string }) {
  const text = required ? label : optional;
  return text ? (
    <>
      {' '}
      <span className="req">{text}</span>
    </>
  ) : null;
}

/** Label, optional hint, a native control and an optional error. TextInput, Select and Textarea wrap this. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  requiredLabel = '(required)',
  optionalLabel,
  className,
  style,
  children,
}: FieldProps) {
  const ids = fieldIds(id);
  return (
    <div className={cx('sg-field', className)} data-invalid={error ? 'true' : undefined} style={style}>
      <label htmlFor={id}>
        {label}
        <Req required={required} label={requiredLabel} optional={optionalLabel} />
      </label>
      {hint ? <FieldHint id={ids.hint}>{hint}</FieldHint> : null}
      {children}
      {error ? <FieldError id={ids.error}>{error}</FieldError> : null}
    </div>
  );
}

type InputRest = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'name' | 'className' | 'style' | 'required' | 'aria-invalid' | 'aria-describedby'
>;

export interface TextInputProps extends FieldBaseProps, InputRest {
  /** A decorative gold icon inside the input, before the text. */
  icon?: IconName;
  /** A short unit or hint after the value, in mono (for example "approx." or "EUR"). Decorative unless `suffixDescribes` is set. */
  suffix?: string;
  /** Set when the suffix carries meaning (a unit): it is then announced with the field through aria-describedby. */
  suffixDescribes?: boolean;
}

/** A native text-like input (text, email, tel, url, …) in a Field. Pass `autoComplete`. */
export function TextInput({
  id,
  name,
  label,
  hint,
  error,
  required,
  requiredLabel,
  optionalLabel,
  className,
  style,
  type = 'text',
  icon,
  suffix,
  suffixDescribes,
  ...rest
}: TextInputProps) {
  const suffixId = `${id}-suffix`;
  const described = [describedBy(id, { hint, error }), suffix && suffixDescribes ? suffixId : ''].filter(Boolean).join(' ');
  const input = (
    <input
      {...rest}
      className="sg-input"
      id={id}
      name={name}
      type={type}
      required={required || undefined}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={described || undefined}
    />
  );
  return (
    <Field {...{ id, label, hint, error, required, requiredLabel, optionalLabel, className, style }}>
      {icon || suffix ? (
        <div
          className="sg-control"
          data-icon={icon ? '' : undefined}
          data-suffix={suffix ? '' : undefined}
          style={suffix ? ({ '--sg-suffix-n': suffix.length } as CSSProperties) : undefined}
        >
          {icon ? <Icon name={icon} className="sg-control-icon" /> : null}
          {input}
          {suffix ? (
            <span className="sg-control-suffix" id={suffixDescribes ? suffixId : undefined} aria-hidden={suffixDescribes ? undefined : 'true'}>
              {suffix}
            </span>
          ) : null}
        </div>
      ) : (
        input
      )}
    </Field>
  );
}

type SelectRest = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'id' | 'name' | 'className' | 'style' | 'required' | 'aria-invalid' | 'aria-describedby'
>;

export interface SelectOption {
  value?: string;
  label: string;
  /** One short line about the option. Used where options are shown as cards (ContactForm); a native select ignores it. */
  description?: string;
}

export interface SelectProps extends FieldBaseProps, SelectRest {
  /** Options as data. Strings use the text as the value. Alternatively pass <option> children. */
  options?: ReadonlyArray<string | SelectOption>;
  /** A decorative gold icon inside the select, before the text. */
  icon?: IconName;
}

/** A native select with the brand chevron. Never a custom dropdown. */
export function Select({
  id,
  name,
  label,
  hint,
  error,
  required,
  requiredLabel,
  optionalLabel,
  className,
  style,
  options,
  icon,
  children,
  ...rest
}: SelectProps) {
  return (
    <Field {...{ id, label, hint, error, required, requiredLabel, optionalLabel, className, style }}>
      <div className="sg-select" data-icon={icon ? '' : undefined}>
        {icon ? <Icon name={icon} className="sg-control-icon" /> : null}
        <select
          {...rest}
          id={id}
          name={name}
          required={required || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy(id, { hint, error })}
        >
          {options
            ? options.map((o) => {
                const opt = typeof o === 'string' ? { label: o, value: o } : o;
                return (
                  <option key={opt.value ?? opt.label} value={opt.value ?? opt.label}>
                    {opt.label}
                  </option>
                );
              })
            : children}
        </select>
      </div>
    </Field>
  );
}

type TextareaRest = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'id' | 'name' | 'className' | 'style' | 'required' | 'aria-invalid' | 'aria-describedby'
>;

export interface TextareaProps extends FieldBaseProps, TextareaRest {}

/** A native textarea in a Field. */
export function Textarea({
  id,
  name,
  label,
  hint,
  error,
  required,
  requiredLabel,
  optionalLabel,
  className,
  style,
  ...rest
}: TextareaProps) {
  return (
    <Field {...{ id, label, hint, error, required, requiredLabel, optionalLabel, className, style }}>
      <textarea
        {...rest}
        className="sg-textarea"
        id={id}
        name={name}
        required={required || undefined}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={describedBy(id, { hint, error })}
      />
    </Field>
  );
}

type CheckboxRest = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'name' | 'className' | 'style' | 'required' | 'type' | 'aria-invalid' | 'aria-describedby'
>;

export interface CheckboxProps extends FieldBaseProps, CheckboxRest {
  /** Success text shown under the checkbox (for example after saving). Rendered as a role="status" message. */
  success?: ReactNode;
}

/** A native checkbox whose whole label is clickable. Never pre-tick consent boxes. */
export function Checkbox({
  id,
  name,
  label,
  hint,
  error,
  required,
  requiredLabel = '(required)',
  optionalLabel,
  className,
  style,
  success,
  ...rest
}: CheckboxProps) {
  const ids = fieldIds(id);
  return (
    <div className={cx('sg-field', className)} data-invalid={error ? 'true' : undefined} style={style}>
      <label className="sg-check">
        <input
          {...rest}
          id={id}
          name={name}
          type="checkbox"
          required={required || undefined}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy(id, { hint, error })}
        />
        <span>
          {label}
          <Req required={required} label={requiredLabel} optional={optionalLabel} />
        </span>
      </label>
      {hint ? <FieldHint id={ids.hint}>{hint}</FieldHint> : null}
      {error ? <FieldError id={ids.error}>{error}</FieldError> : null}
      {success ? <SuccessMessage live>{success}</SuccessMessage> : null}
    </div>
  );
}

export interface RadioOption {
  value: string;
  /** The option's name: the title of a card. */
  label: ReactNode;
  /** One short line under the title. Shown by the `cards` variant only. */
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps extends BaseProps {
  /** Id of the fieldset. Hint and error ids derive from it. */
  id: string;
  /** Shared name of the radios. */
  name: string;
  /** The group question, rendered as the <legend>. */
  legend: ReactNode;
  options: ReadonlyArray<RadioOption>;
  /** Value of the option that starts checked. */
  defaultValue?: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  requiredLabel?: string;
  optionalLabel?: string;
  /** `list` (default): plain radios stacked. `cards`: each option is a card with a title and an optional description, as many across as fit (three on a wide form), one on a phone. */
  variant?: 'list' | 'cards';
  /** Hide the legend visually (it stays the group's accessible name). Use when a heading right above already asks the question. */
  legendHidden?: boolean;
}

/** Related radios in a <fieldset> with a <legend>. The `cards` variant makes each option a large target. */
export function RadioGroup({
  id,
  name,
  legend,
  options,
  defaultValue,
  hint,
  error,
  required,
  requiredLabel = '(required)',
  optionalLabel,
  variant = 'list',
  legendHidden,
  className,
  style,
}: RadioGroupProps) {
  const ids = fieldIds(id);
  const cards = variant === 'cards';
  const wrap = (items: ReactNode) => (cards ? <div className="sg-choice-grid">{items}</div> : items);
  return (
    <fieldset
      className={cx('sg-field', cards && 'sg-choices', className)}
      id={id}
      data-invalid={error ? 'true' : undefined}
      aria-describedby={describedBy(id, { hint, error })}
      style={style}
    >
      <legend className={legendHidden ? 'sg-legend-hidden' : undefined}>
        {legend}
        <Req required={required} label={requiredLabel} optional={optionalLabel} />
      </legend>
      {hint ? <FieldHint id={ids.hint}>{hint}</FieldHint> : null}
      {wrap(
        options.map((o) => (
          <label className={cards ? 'sg-choice' : 'sg-check'} key={o.value}>
            <input
              type="radio"
              id={`${id}-${o.value}`}
              name={name}
              value={o.value}
              defaultChecked={defaultValue === o.value || undefined}
              disabled={o.disabled || undefined}
              required={required || undefined}
              aria-invalid={error ? 'true' : undefined}
            />
            {cards ? (
              <span className="sg-choice-body">
                <span className="sg-choice-title">{o.label}</span>
                {o.description ? <span className="sg-choice-desc">{o.description}</span> : null}
              </span>
            ) : (
              <span>{o.label}</span>
            )}
          </label>
        )),
      )}
      {error ? <FieldError id={ids.error}>{error}</FieldError> : null}
    </fieldset>
  );
}
