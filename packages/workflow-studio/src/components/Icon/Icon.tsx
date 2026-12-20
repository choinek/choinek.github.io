import { createElement, type ReactNode } from 'react';
import { icons, isIconName, type IconName } from '../../icons/icons.js';
import { cx } from '../../lib/cx.js';
import type { IconProp } from '../../lib/types.js';

export interface IconProps {
  name: IconName;
  /** Width and height in px. Default 16. */
  size?: number;
  /** Default 2, matching Lucide. */
  strokeWidth?: number;
  /** Position inside a parent <svg> (used by OrchestratorHub). */
  x?: number;
  y?: number;
  className?: string;
}

/** A Lucide outline icon. Decorative: always aria-hidden, takes the colour of the text beside it. */
export function Icon({ name, size = 16, strokeWidth = 2, x, y, className }: IconProps) {
  const node = icons[name];
  if (!node) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      x={x}
      y={y}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx('ws-icon', className)}
      aria-hidden="true"
      focusable="false"
    >
      {node.map(([tag, attrs], i) => createElement(tag, { ...attrs, key: i }))}
    </svg>
  );
}

/** Renders an icon name as <Icon>, or passes a custom node through. */
export function renderIcon(icon: IconProp, size: number): ReactNode {
  if (isIconName(icon)) return <Icon name={icon} size={size} />;
  return icon ?? null;
}
