import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, Section } from '../../lib/types.js';

export interface GalleryItem {
  /** Full-size image (or its page). */
  href: string;
  /** Thumbnail URL. Ignored when `image` is given. */
  src?: string;
  /** Alt text for this image (required; "" only if the caption says everything). */
  alt: string;
  width?: number;
  height?: number;
  /** Short caption shown under the image. */
  caption?: ReactNode;
  /** Slot for an optimised `<picture>`/`<img>` instead of `src`. */
  image?: ReactNode;
}

export interface GalleryProps extends BaseProps {
  /** Accessible name of the set, e.g. "Photos from the autumn retreat". */
  label: string;
  items: GalleryItem[];
  /** Section colour for the hover outline. */
  section?: Section;
}

/** Responsive 4:3 image grid (`ul.sg-gallery`). Each cell links to the full-size image. */
export function Gallery({ label, items, section, className, style }: GalleryProps) {
  return (
    <ul className={cx('sg-gallery', className)} style={style} aria-label={label} data-section={section}>
      {items.map(({ href, src, alt, width, height, caption, image }) => (
        <li key={href}>
          <a href={href}>
            {image ?? <img src={src} width={width} height={height} alt={alt} loading="lazy" />}
            {caption && <span>{caption}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
