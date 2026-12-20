import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';

export interface FigureProps extends BaseProps {
  /** Leave out to show the placeholder slot. */
  src?: string;
  /** Alternative text for the image; also names the placeholder. Empty marks the image decorative. */
  alt?: string;
  caption?: ReactNode;
  /** CSS aspect ratio, default "16 / 9". */
  ratio?: string;
  /** Label on the placeholder slot. Defaults to "Image". */
  placeholder?: ReactNode;
  /** Replaces the image: a video, a live component. */
  children?: ReactNode;
}

/** A framed image, custom media or placeholder, with an optional caption. */
export function Figure({ src, alt, caption, ratio, placeholder, children, className, style }: FigureProps) {
  return (
    <figure className={cx('ws-figure', className)} style={style}>
      <div className="ws-figure-media" style={{ aspectRatio: ratio || '16 / 9' }}>
        {src ? (
          <img src={src} alt={alt || ''} />
        ) : children != null ? (
          children
        ) : (
          <div className="ws-figure-empty body" role="img" aria-label={alt || 'Image placeholder'}>
            <Icon name="image" size={24} />
            {placeholder || 'Image'}
          </div>
        )}
      </div>
      {caption != null && <figcaption className="caption">{caption}</figcaption>}
    </figure>
  );
}
