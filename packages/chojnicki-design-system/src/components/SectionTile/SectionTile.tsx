import { Icon } from '../Icon/index.js';
import { cx } from '../../lib/cx.js';
import { SECTIONS } from '../../lib/sections.js';
import type { BaseProps, Section } from '../../lib/types.js';

export interface SectionTileProps extends BaseProps {
  /** Which section's icon to show. The colour comes from the nearest `data-section`. */
  section: Section;
  /** Accessible name. Only set it when no text names the section beside the tile; otherwise the icon stays decorative. */
  label?: string;
}

/** A 48px tinted tile with the section's outline icon (`.sg-tile`). Pair it with the section name. */
export function SectionTile({ section, label, className, style }: SectionTileProps) {
  return (
    <span
      className={cx('sg-tile', className)}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      <Icon name={SECTIONS[section].icon} />
    </span>
  );
}

export interface SectionTileRowProps extends BaseProps {
  section: Section;
  /** Text beside the tile. Defaults to the section name ("Tech"); pass e.g. "Tech · Demo" for an article. */
  children?: string;
}

/** Tile plus the section name in mono capitals (`.sg-tile-row`), coloured by the section. */
export function SectionTileRow({ section, children, className, style }: SectionTileRowProps) {
  return (
    <div className={cx('sg-tile-row', className)} style={style} data-section={section}>
      <SectionTile section={section} />
      <span>{children ?? SECTIONS[section].label}</span>
    </div>
  );
}
