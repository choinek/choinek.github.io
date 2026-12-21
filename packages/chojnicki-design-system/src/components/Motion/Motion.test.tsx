import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Motion } from './Motion.js';

describe('Motion', () => {
  const video = dom(<Motion src="/a.mp4" poster="/a.png" label="Two bars racing" width={1080} height={1350} />).querySelector('video')!;

  it('is named, can be paused, and does not start on its own without the behaviour', () => {
    expect(video.getAttribute('aria-label')).toBe('Two bars racing');
    expect(video.hasAttribute('controls')).toBe(true);
    expect(video.hasAttribute('autoplay')).toBe(false);
    expect(video.getAttribute('poster')).toBe('/a.png');
  });
});
