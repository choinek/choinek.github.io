import { describe, expect, test, vi } from 'vitest';
import { dom } from '../../test/render.js';
import { fire } from '../../test/events.js';
import { Track } from '../components/Track/Track.js';
import { init } from './track.js';

function setup() {
  const d = dom(<Track title="Night drive" src="/a.mp3" bars={[5, 6, 7, 8]} duration="3:40" meta={['92 BPM']} />);
  const audio = d.querySelector('audio') as HTMLAudioElement;
  let paused = true;
  Object.defineProperty(audio, 'paused', { get: () => paused, configurable: true });
  Object.defineProperty(audio, 'duration', { value: 100, configurable: true });
  audio.play = vi.fn(() => {
    paused = false;
    fire(d, audio, 'play', { bubbles: false });
    return Promise.resolve();
  });
  audio.pause = vi.fn(() => {
    paused = true;
    fire(d, audio, 'pause', { bubbles: false });
  });
  init(d);
  return { d, audio, btn: d.querySelector<HTMLButtonElement>('.sg-play')!, set: (t: number) => { audio.currentTime = t; fire(d, audio, 'timeupdate', { bubbles: false }); } };
}

describe('track', () => {
  test('un-hides the play button, hides native controls, is idempotent', () => {
    const { d, audio, btn } = setup();
    init(d);
    expect(btn.hidden).toBe(false);
    expect(audio.hasAttribute('controls')).toBe(false);
  });

  test('click toggles playback and aria-pressed; the label stays the same', async () => {
    const { audio, btn } = setup();
    btn.click();
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(btn.getAttribute('aria-pressed')).toBe('true');
    expect(btn.getAttribute('aria-label')).toBe('Play Night drive');
    btn.click();
    expect(audio.pause).toHaveBeenCalledTimes(1);
    expect(btn.getAttribute('aria-pressed')).toBe('false');
  });

  test('played bars and elapsed time follow playback; ended resets', () => {
    const { d, set } = setup();
    set(50);
    expect(d.querySelectorAll('.sg-wave i.on')).toHaveLength(2);
    expect(d.querySelector('.sg-track-time span')!.textContent).toBe('0:50');
    set(75);
    expect(d.querySelectorAll('.sg-wave i.on')).toHaveLength(3);
    fire(d, d.querySelector('audio')!, 'ended', { bubbles: false });
    expect(d.querySelectorAll('.sg-wave i.on')).toHaveLength(0);
  });

  test('a load error brings the native controls back', () => {
    const { d, audio, btn } = setup();
    fire(d, audio, 'error', { bubbles: false });
    expect(audio.controls).toBe(true);
    expect(btn.hidden).toBe(true);
  });

  test('a rejected play() leaves the button unpressed', async () => {
    const { audio, btn } = setup();
    audio.play = vi.fn(() => Promise.reject(new Error('blocked')));
    btn.setAttribute('aria-pressed', 'true');
    btn.click();
    await Promise.resolve();
    await Promise.resolve();
    expect(btn.getAttribute('aria-pressed')).toBe('false');
  });
});
