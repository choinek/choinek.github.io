import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

interface FigureCommon extends BaseProps {
  /** Caption text. A caption does not replace alt text. */
  caption?: ReactNode;
  /** Credit or figure number, set in mono after the caption. */
  credit?: ReactNode;
}

/** Plain `<img>` form. */
export interface FigureImgProps extends FigureCommon {
  src: string;
  /** What the image tells the reader in this context. Use "" only for decorative images. */
  alt: string;
  /** Intrinsic width in px (prevents layout shift). */
  width: number;
  /** Intrinsic height in px. */
  height: number;
  /** The first-screen image: no lazy loading, `fetchpriority="high"`. Others are lazy. */
  priority?: boolean;
  children?: undefined;
}

/** Slot form: pass the site's optimised `<picture>` (it carries its own alt, width and height). */
export interface FigureSlotProps extends FigureCommon {
  children: ReactNode;
  src?: undefined;
  alt?: undefined;
  width?: undefined;
  height?: undefined;
  priority?: undefined;
}

export type FigureProps = FigureImgProps | FigureSlotProps;

/** `<figure class="sg-figure">` with an image, optional caption and credit. */
export function Figure(props: FigureProps) {
  const { caption, credit, className, style } = props;
  let media: ReactNode;
  if (props.children !== undefined) {
    media = props.children;
  } else {
    const { src, alt, width, height, priority } = props;
    media = (
      <img
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? undefined : 'lazy'}
        decoding={priority ? undefined : 'async'}
        fetchPriority={priority ? 'high' : undefined}
      />
    );
  }
  return (
    <figure className={cx('sg-figure', className)} style={style}>
      {media}
      {(caption || credit) && (
        <figcaption>
          {caption}
          {credit && <small>{credit}</small>}
        </figcaption>
      )}
    </figure>
  );
}
