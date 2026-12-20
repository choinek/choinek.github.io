/** One SVG child element: [tag, attributes]. Icons are 24×24 outline drawings, stroke currentColor. */
export type IconNode = ReadonlyArray<readonly [tag: string, attrs: Readonly<Record<string, string>>]>;
