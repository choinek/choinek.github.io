import type { IconName } from './types.js';

/** Social networks the design system has a mark for. */
export type SocialNetwork =
  | 'twitter'
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'youtube'
  | 'github'
  | 'rss'
  | 'mail'
  | 'link';

/** Display name of each network, used for accessible labels. */
export const NETWORKS: Record<SocialNetwork, string> = {
  twitter: 'Twitter',
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  github: 'GitHub',
  rss: 'RSS',
  mail: 'Email',
  link: 'Copy link',
};

/** The display name for a network; falls back to the raw value for unknown strings. */
export function networkLabel(network: SocialNetwork | (string & {})): string {
  return (NETWORKS as Record<string, string>)[network] || network;
}

/** One link in SocialLinks, AuthorBox and Footer. */
export interface SocialItem {
  network: SocialNetwork;
  href?: string;
  /** Overrides the network's name. */
  label?: string;
  /** false keeps the link in the same tab. */
  external?: boolean;
  /** Overrides the network's glyph. */
  icon?: IconName;
}
