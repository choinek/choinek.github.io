import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, IconProp } from '../../lib/types.js';
import { renderIcon } from '../Icon/Icon.js';

export type SegmentedTone = 'neutral' | 'primary';

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  icon?: IconProp;
}

export interface SegmentedControlProps extends Pick<BaseProps, 'className'> {
  options: SegmentedOption[];
  /** The value of the selected option. */
  value: string;
  onChange?: (value: string) => void;
  /** neutral: selection in accent. primary: selection in lime. Default neutral. */
  tone?: SegmentedTone;
  /** Set labels in the mono family. */
  mono?: boolean;
  'aria-label'?: string;
}

/** A group of toggle buttons where exactly one is pressed. */
export function SegmentedControl({
  options,
  value,
  onChange,
  tone = 'neutral',
  mono,
  className,
  'aria-label': ariaLabel,
}: SegmentedControlProps) {
  return (
    <div role="group" aria-label={ariaLabel} className={cx('ws-seg', `ws-seg-${tone}`, mono && 'ws-seg-mono', className)}>
      {(options ?? []).map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          className={cx('ws-seg-item', mono ? 'mono' : 'label')}
          onClick={() => onChange?.(o.value)}
        >
          {renderIcon(o.icon, 16)}
          {o.label}
        </button>
      ))}
    </div>
  );
}
