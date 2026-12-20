import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { Track } from './Track.js';

const props = {
  title: 'Night drive, take 3',
  src: '/audio/night.mp3',
  meta: ['92 BPM', 'F minor', 'Ableton'],
  bars: [6, 19, 27, 28],
  played: 2,
  duration: '3:40',
} as const;

describe('Track', () => {
  test('matches the preview structure', () => {
    const d = dom(<Track {...props} />);
    const fig = d.querySelector('figure.sg-track')!;
    const btn = fig.querySelector('button.sg-play')!;
    expect(btn.getAttribute('aria-pressed')).toBe('false');
    expect(btn.getAttribute('aria-label')).toBe('Play Night drive, take 3');
    expect(btn.querySelector('svg.i-play')).not.toBeNull();
    expect(btn.querySelector('svg.i-pause')).not.toBeNull();
    expect(fig.querySelector('h3')!.textContent).toBe('Night drive, take 3');
    expect(Array.from(fig.querySelectorAll('.sg-meta > span')).map((s) => s.textContent)).toEqual(['92 BPM', 'F minor', 'Ableton']);
    const wave = fig.querySelector('.sg-wave')!;
    expect(wave.getAttribute('aria-hidden')).toBe('true');
    const bars = wave.querySelectorAll('i');
    expect(bars).toHaveLength(4);
    expect(bars[0]!.className).toBe('on');
    expect(bars[2]!.className).toBe('');
    expect((bars[2] as HTMLElement).getAttribute('style')).toContain('height:27px');
    expect(Array.from(fig.querySelectorAll('.sg-track-time span')).map((s) => s.textContent)).toEqual(['0:00', '3:40']);
  });

  test('native audio controls are the no-JS fallback; the custom button is hidden', () => {
    const d = dom(<Track {...props} />);
    const audio = d.querySelector('audio')!;
    expect(audio.hasAttribute('controls')).toBe(true);
    expect(audio.getAttribute('preload')).toBe('none');
    expect(audio.hasAttribute('autoplay')).toBe(false);
    expect(audio.getAttribute('src')).toBe('/audio/night.mp3');
    expect(d.querySelector('.sg-play')!.hasAttribute('hidden')).toBe(true);
  });

  test('supports a typed source', () => {
    const d = dom(<Track {...props} type="audio/mpeg" />);
    expect(d.querySelector('audio source')!.getAttribute('type')).toBe('audio/mpeg');
  });
});
