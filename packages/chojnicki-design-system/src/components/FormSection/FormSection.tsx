import type { ReactNode } from 'react';
import { createElement } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface FormSectionProps extends BaseProps {
  /** Id of the heading. The group is named by it (aria-labelledby). */
  id: string;
  /** Ordinal shown in gold mono before the heading, for example "01". Decorative: the heading carries the meaning. */
  number?: string;
  /** The section heading: a short noun phrase or question. */
  heading: ReactNode;
  /** Heading level. Pick the one that follows the form's own heading; never skip a level. Default 2. */
  level?: 2 | 3 | 4;
  /** One sentence under the heading. */
  description?: ReactNode;
  /** The fields. They sit in a two-column grid that collapses to one column; give a field `className="full"` to span both. */
  children: ReactNode;
}

/**
 * A part of a long form: a hairline, a numbered heading and a grid of fields. It is a `role="group"` named by
 * its heading (not a landmark), so screen readers announce which part of the form a field belongs to.
 */
export function FormSection({ id, number, heading, level = 2, description, className, style, children }: FormSectionProps) {
  return (
    <div className={cx('sg-form-section', className)} role="group" aria-labelledby={id} style={style}>
      <div className="sg-form-section-head">
        {number ? (
          <span className="sg-form-section-no" aria-hidden="true" data-a11y-decorative>
            {number}
          </span>
        ) : null}
        {createElement(`h${level}`, { id, className: 'sg-form-section-title' }, heading)}
      </div>
      {description ? <p className="sg-hint sg-form-section-desc">{description}</p> : null}
      <div className="sg-form-fields">{children}</div>
    </div>
  );
}
