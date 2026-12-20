import { contentIcons } from './content.js';
import { siteIcons } from './site.js';
import type { IconNode } from './types.js';

export const icons = { ...siteIcons, ...contentIcons } as const satisfies Record<string, IconNode>;
export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];
export type { IconNode };
