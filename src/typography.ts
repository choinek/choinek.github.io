/** Polish typesetting: a one-letter word ("a", "i", "o", "u", "w", "z") must not end a line. */
const ORPHAN = /(?<=^|[\s(„"])([aiouwz])\s+/giu;

/** Ties one-letter words to the next word with a no-break space. Other languages pass through unchanged. */
export const tie = (text: string, lang: string): string => (lang === 'pl' ? text.replace(ORPHAN, '$1\u00a0') : text);
