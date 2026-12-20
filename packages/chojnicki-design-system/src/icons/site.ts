import type { IconNode } from './types.js';

/** Icons copied from the brand's preview.html files (exact path data). Owned by the site agent. */
export const siteIcons = {
  'section-me': [
    ['circle', { cx: '12', cy: '8', r: '4' }],
    ['path', { d: 'M5 20a7 7 0 0 1 14 0' }],
  ],
  'section-tech': [
    ['path', { d: 'M8 8l-4 4 4 4' }],
    ['path', { d: 'M16 8l4 4-4 4' }],
    ['path', { d: 'M13.5 5l-3 14' }],
  ],
  'section-thoughts': [
    ['path', { d: 'M5 19c0-8 5-13 14-14-1 9-6 14-14 14z' }],
    ['path', { d: 'M5 19l7-7' }],
  ],
  'section-creative': [
    ['path', { d: 'M9 18V5l10-2v13' }],
    ['circle', { cx: '6', cy: '18', r: '3' }],
    ['circle', { cx: '16', cy: '16', r: '3' }],
  ],
} as const satisfies Record<string, IconNode>;
