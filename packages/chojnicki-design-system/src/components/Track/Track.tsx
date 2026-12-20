import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';

export interface TrackProps extends BaseProps {
  /** Track title, rendered as an h3. */
  title: string;
  /** URL of the audio file (MP3 or AAC, under 10 MB). */
  src: string;
  /** Optional MIME type of the file, for example "audio/mpeg". */
  type?: string;
  /** Production details shown in mono: BPM, key, tools. Each item becomes a span. */
  meta?: ReadonlyArray<ReactNode>;
  /** Bar heights in px, generated once at build time from the audio file. The waveform is decorative. */
  bars?: ReadonlyArray<number>;
  /** Total length as shown, for example "3:40". */
  duration?: string;
  /** Elapsed time as shown before playback. Default "0:00". */
  elapsed?: string;
  /** Number of leading bars drawn as played. Default 0. */
  played?: number;
  /** Prefix of the play button's accessible name. Default "Play". */
  playLabel?: string;
  /** Accessible name of the audio element. Defaults to the title. */
  audioLabel?: string;
}

/**
 * A music player card. Without JavaScript the native `<audio controls>` is the player and the custom play
 * button stays hidden; behaviors/track hides the native controls and wires the button, the waveform and the time.
 * The button is an `aria-pressed` toggle whose name stays "Play …" so assistive tech reports the state once.
 */
export function Track({
  title,
  src,
  type,
  meta,
  bars,
  duration,
  elapsed = '0:00',
  played = 0,
  playLabel = 'Play',
  audioLabel,
  className,
  style,
}: TrackProps) {
  return (
    <figure className={cx('sg-track', className)} style={style}>
      <button className="sg-play" type="button" aria-pressed="false" aria-label={`${playLabel} ${title}`} hidden>
        <Icon name="play" className="i-play" />
        <Icon name="pause" className="i-pause" />
      </button>
      <div>
        <h3>{title}</h3>
        {meta && meta.length ? (
          <div className="sg-meta">
            {meta.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </div>
        ) : null}
        {bars && bars.length ? (
          <div className="sg-wave" aria-hidden="true">
            {bars.map((h, i) => (
              <i key={i} className={i < played ? 'on' : undefined} style={{ height: `${h}px` }} />
            ))}
          </div>
        ) : null}
        <div className="sg-track-time">
          <span>{elapsed}</span>
          {duration ? <span>{duration}</span> : null}
        </div>
        {type ? (
          <audio controls preload="none" aria-label={audioLabel ?? title}>
            <source src={src} type={type} />
          </audio>
        ) : (
          <audio controls preload="none" src={src} aria-label={audioLabel ?? title} />
        )}
      </div>
    </figure>
  );
}
