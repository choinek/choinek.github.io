import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, Section } from '../../lib/types.js';
import { SectionTileRow } from '../SectionTile/SectionTile.js';

/** Bar heights (px) from the brand preview for the home hero. */
export const HOME_BARS = [40, 72, 56, 104, 80, 136, 64, 112, 48, 96, 70, 40, 88, 30, 56] as const;
/** Bar heights (px) from the brand preview for section heroes. */
export const SECTION_BARS = [20, 44, 32, 64, 40, 56, 28, 48, 24, 36] as const;

function SignalBars({ heights }: { heights: readonly number[] }) {
  return (
    <div className="sg-hero-bars" aria-hidden="true">
      {heights.map((h, i) => (
        <i key={i} style={{ height: `${h}px` }}></i>
      ))}
    </div>
  );
}

export interface HeroProps extends BaseProps {
  /** Mono eyebrow: name and topics, e.g. "Adrian Chojnicki · Private AI". */
  eyebrow: string;
  /** The page's only h1. Wrap at most one word in `<em>`. Under 8 words. */
  title: ReactNode;
  /** One or two sentences, under 30 words. */
  lede: ReactNode;
  /** The actions: one primary Button and a quiet one. */
  children?: ReactNode;
  /** Section colour (`data-section`). */
  section?: Section;
  /** Id of the h1 (target of aria-labelledby). */
  id?: string;
  /** Heights in px of the decorative signal bars (all gold). Pass `[]` to hide them. */
  bars?: readonly number[];
}

/** Home hero: eyebrow, h1, lede, actions and gold signal bars. */
export function Hero({
  eyebrow,
  title,
  lede,
  children,
  section,
  id = 'hero-heading',
  bars = HOME_BARS,
  className,
  style,
}: HeroProps) {
  return (
    <section className={cx('sg-hero', className)} style={style} data-section={section} aria-labelledby={id}>
      {bars.length > 0 && <SignalBars heights={bars} />}
      <div className="sg-hero-inner">
        <p className="sg-label">{eyebrow}</p>
        <h1 id={id}>{title}</h1>
        <p className="lede">{lede}</p>
        {children && <div className="sg-hero-actions">{children}</div>}
      </div>
    </section>
  );
}

export interface SectionHeroProps extends BaseProps {
  /** Which section this page opens: sets the colour, tile icon and default label. */
  section: Section;
  /** The page's only h1. */
  title: ReactNode;
  /** One sentence. */
  children?: ReactNode;
  /** Text beside the tile. Defaults to the section name. */
  label?: string;
  /** Show the section's icon tile. Turn it off on pages that belong to no section (blog index, 404); `label` is then the eyebrow. */
  tile?: boolean;
  /** Mono meta line, e.g. "24 posts · updated 21 Nov 2026". */
  meta?: ReactNode;
  /** Id of the h1 (target of aria-labelledby). */
  id?: string;
  /** Heights in px of the decorative signal bars. Pass `[]` to hide them. */
  bars?: readonly number[];
}

/** Smaller hero for the Tech, Thoughts, Creative and About landing pages. */
export function SectionHero({
  section,
  title,
  children,
  label,
  tile = true,
  meta,
  id = 'section-heading',
  bars = SECTION_BARS,
  className,
  style,
}: SectionHeroProps) {
  return (
    <section
      className={cx('sg-hero', 'sg-hero-section', className)}
      style={style}
      data-section={section}
      aria-labelledby={id}
    >
      {bars.length > 0 && <SignalBars heights={bars} />}
      <div className="sg-hero-inner">
        {tile ? <SectionTileRow section={section}>{label}</SectionTileRow> : label && <div className="sg-label">{label}</div>}
        <h1 id={id}>{title}</h1>
        {children && <p>{children}</p>}
        {meta && <span className="sg-meta">{meta}</span>}
      </div>
    </section>
  );
}
