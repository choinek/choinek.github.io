import type { CSSProperties, ReactNode } from 'react';
import type { IconName } from '../icons/icons.js';

/** Props every visual component accepts. */
export interface BaseProps {
  className?: string;
  style?: CSSProperties;
}

/** An icon by name, or your own node. */
export type IconProp = IconName | ReactNode;

export type { IconName };
