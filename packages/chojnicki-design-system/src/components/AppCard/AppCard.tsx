import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, Section } from '../../lib/types.js';
import { Icon } from '../Icon/Icon.js';

/** An optimised screenshot, as returned by the site's image pipeline (`getImage()`): the same props form as `Figure`. */
export interface AppImage {
  src: string;
  /** What the screenshot shows. Never empty: it is content. */
  alt: string;
  width: number;
  height: number;
  /** `srcset` of the pipeline's widths. */
  srcSet?: string;
  sizes?: string;
}

export interface AppCardProps extends BaseProps {
  /** Mono eyebrow, e.g. "Finance". */
  label: string;
  /** The app's name: the card's only link text. */
  title: string;
  /** The app's description page. The title link covers the whole card. */
  href: string;
  /** One or two sentences. */
  description: ReactNode;
  /** Host name in mono, e.g. "mt940.app.chojnicki.pl". */
  host?: ReactNode;
  /** The start-screen screenshot. Without it the frame shows a neutral tile, so the card still looks finished. */
  image?: AppImage;
  /** The lead card: a wide card with the screenshot beside the text. */
  lead?: boolean;
  section?: Section;
  /** Heading level of the title. Default 2. */
  headingLevel?: 2 | 3;
}

/** A showcase card for one app: screenshot in a quiet frame, eyebrow, name, description and host. One link, the whole card (`article.sg-app-card`). */
export function AppCard({ label, title, href, description, host, image, lead, section, headingLevel = 2, className, style }: AppCardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className={cx('sg-app-card', lead && 'sg-app-card-lead', className)} style={style} data-section={section}>
      <div className="sg-app-shot">
        {image ? (
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes={image.sizes}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading={lead ? undefined : 'lazy'}
            decoding={lead ? undefined : 'async'}
            fetchPriority={lead ? 'high' : undefined}
          />
        ) : (
          <span className="sg-app-shot-empty" aria-hidden="true">
            <Icon name="section-tech" />
          </span>
        )}
      </div>
      <div className="sg-app-body">
        <p className="sg-label">{label}</p>
        <Heading>
          <a href={href}>{title}</a>
        </Heading>
        <p className="sg-app-desc">{description}</p>
        {host ? <div className="sg-meta">{host}</div> : null}
      </div>
    </article>
  );
}
