import type { CSSProperties } from 'react';

/** Props every visual component accepts. */
export interface BaseProps {
  className?: string;
  style?: CSSProperties;
}

/** The four site sections. Set on <body> or <main> as data-section to switch the accent colour. */
export type Section = 'me' | 'tech' | 'thoughts' | 'creative';
