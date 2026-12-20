import type { IconName } from '../icons/index.js';
import type { Section } from './types.js';

export interface SectionMeta {
  /** Section name shown beside its tile (colour never carries the meaning alone). */
  label: string;
  /** Icon name for the section's SectionTile. */
  icon: IconName;
}

/** The four site sections: name and tile icon (README, "Sections and their colours"). */
export const SECTIONS = {
  me: { label: 'Me', icon: 'section-me' },
  tech: { label: 'Tech', icon: 'section-tech' },
  thoughts: { label: 'Thoughts', icon: 'section-thoughts' },
  creative: { label: 'Creative', icon: 'section-creative' },
} as const satisfies Record<Section, SectionMeta>;

/** Sections in brand-book order. */
export const SECTION_ORDER = ['me', 'tech', 'thoughts', 'creative'] as const satisfies readonly Section[];
