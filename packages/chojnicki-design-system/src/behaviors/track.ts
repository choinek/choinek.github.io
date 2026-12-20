import { claim, docOf, select } from './_util.js';

function clock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * Wires every `.sg-track`: un-hides the play button, hides the native audio controls and toggles playback.
 * The button keeps one name and reports state through aria-pressed. Played bars get class "on" and the elapsed
 * time follows playback. Starting one track pauses the others. Never autoplays. If the audio fails to load, the
 * native controls come back. Safe to call more than once.
 */
export function init(root: ParentNode = document): void {
  const doc = docOf(root);
  for (const track of select<HTMLElement>(root, '.sg-track')) {
    const audio = track.querySelector('audio');
    const btn = track.querySelector<HTMLButtonElement>('.sg-play');
    if (!audio || !btn || !claim(track, 'track')) continue;

    const bars = Array.from(track.querySelectorAll('.sg-wave i'));
    const times = track.querySelectorAll('.sg-track-time span');
    const elapsed = times[0];
    const total = times[1];

    const setPressed = (on: boolean) => btn.setAttribute('aria-pressed', String(on));
    const progress = () => {
      const d = audio.duration;
      const ratio = d > 0 ? audio.currentTime / d : 0;
      const n = Math.round(ratio * bars.length);
      bars.forEach((b, i) => b.classList.toggle('on', i < n));
      if (elapsed) elapsed.textContent = clock(audio.currentTime);
    };

    audio.removeAttribute('controls');
    audio.controls = false;
    btn.hidden = false;

    btn.addEventListener('click', () => {
      if (audio.paused) {
        const started = audio.play();
        if (started && typeof started.catch === 'function') started.catch(() => setPressed(false));
      } else {
        audio.pause();
      }
    });
    audio.addEventListener('play', () => {
      setPressed(true);
      for (const other of Array.from(doc.querySelectorAll<HTMLAudioElement>('.sg-track audio'))) {
        if (other !== audio && !other.paused) other.pause();
      }
    });
    audio.addEventListener('pause', () => setPressed(false));
    audio.addEventListener('ended', () => {
      setPressed(false);
      audio.currentTime = 0;
      progress();
    });
    audio.addEventListener('timeupdate', progress);
    audio.addEventListener('loadedmetadata', () => {
      if (total && !(total.textContent ?? '').trim()) total.textContent = clock(audio.duration);
    });
    audio.addEventListener('error', () => {
      audio.controls = true;
      btn.hidden = true;
    });
  }
}
