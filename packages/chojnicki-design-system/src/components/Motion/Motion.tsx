import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface MotionProps extends BaseProps {
  /** A silent video file. */
  src: string;
  /** Still frame that carries the same information: shown before playing, without JS and with reduced motion. */
  poster: string;
  /** What the animation tells the reader. */
  label: string;
  width: number;
  height: number;
}

/** A silent, looping animated figure with native controls, so it can always be paused. `behaviors/motion` starts it. */
export function Motion({ src, poster, label, width, height, className, style }: MotionProps) {
  return (
    <video className={cx('sg-motion', className)} style={style} src={src} poster={poster} width={width} height={height} aria-label={label} controls muted loop playsInline preload="none" />
  );
}
