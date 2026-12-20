import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import type { AppImage } from '../AppCard/AppCard.js';

export interface IntroProps extends BaseProps {
  /** One sentence, set large in the display font. A paragraph, not a heading. */
  statement: ReactNode;
  /** A transparent cut-out portrait from the site's image pipeline (`getImage()`), cropped at the bottom and side edges. Shown at most 480px wide. */
  image: AppImage;
}

/** A short personal introduction: a cut-out portrait standing on the bottom edge of a calm panel, and one sentence beside it (above it on a phone). */
export function Intro({ statement, image, className, style }: IntroProps) {
  return (
    <div className={cx('sg-page sg-intro-band', className)} style={style}>
      <div className="sg-intro">
        <figure className="sg-intro-figure">
          <img src={image.src} srcSet={image.srcSet} sizes={image.sizes} width={image.width} height={image.height} alt={image.alt} loading="lazy" decoding="async" />
        </figure>
        <p className="sg-intro-text">{statement}</p>
      </div>
    </div>
  );
}
