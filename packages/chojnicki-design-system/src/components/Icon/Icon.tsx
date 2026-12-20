import { createElement } from 'react';
import { icons, type IconName } from '../../icons/index.js';
import { cx } from '../../lib/cx.js';

export interface IconProps {
  name: IconName;
  /** Width and height in px. Omit to size it from CSS (e.g. .sg-tile svg). */
  size?: number;
  className?: string;
}

/** A brand outline icon (stroke 1.75, round caps). Always decorative: the meaning is in the text beside it. */
export function Icon({ name, size, className }: IconProps) {
  const node = icons[name] as IconNode | undefined;
  if (!node) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className ? cx(className) : undefined}
    >
      {node.map(([tag, attrs], i) => createElement(tag, { ...attrs, key: i }))}
    </svg>
  );
}

type IconNode = ReadonlyArray<readonly [string, Readonly<Record<string, string>>]>;
