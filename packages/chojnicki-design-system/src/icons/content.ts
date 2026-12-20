import type { IconNode } from './types.js';

/** Icons copied from the brand's preview.html files (exact path data). Owned by the content agent. */
export const contentIcons = {
  info: [
    ['circle', { cx: '12', cy: '12', r: '9' }],
    ['path', { d: 'M12 11v5M12 8h.01' }],
  ],
  warning: [
    ['path', { d: 'M12 4l9 16H3z' }],
    ['path', { d: 'M12 10v4M12 17h.01' }],
  ],
  scales: [
    ['path', { d: 'M12 4v16M6 20h12M5 8h14' }],
    ['path', { d: 'M5 8l-2 6h4zM19 8l-2 6h4z' }],
  ],
  copy: [
    ['rect', { x: '8', y: '8', width: '12', height: '12', rx: '2' }],
    ['path', { d: 'M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3' }],
  ],
  play: [['path', { d: 'M7 4v16l13-8z' }]],
  pause: [['path', { d: 'M8 5v14M16 5v14' }]],
  search: [
    ['circle', { cx: '11', cy: '11', r: '7' }],
    ['path', { d: 'M20 20l-4-4' }],
  ],
  'error-circle': [
    ['circle', { cx: '12', cy: '12', r: '9' }],
    ['path', { d: 'M12 7v6M12 16h.01' }],
  ],
  user: [
    ['circle', { cx: '12', cy: '8', r: '4' }],
    ['path', { d: 'M5 20a7 7 0 0 1 14 0' }],
  ],
  mail: [
    ['rect', { x: '3', y: '5', width: '18', height: '14', rx: '2' }],
    ['path', { d: 'M3 7l9 6 9-6' }],
  ],
  'check-circle': [
    ['circle', { cx: '12', cy: '12', r: '9' }],
    ['path', { d: 'M8 12l3 3 5-6' }],
  ],
} as const satisfies Record<string, IconNode>;
