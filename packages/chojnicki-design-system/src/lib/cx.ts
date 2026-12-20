/** Joins truthy class names with a space. */
export function cx(...names: Array<string | false | null | undefined | 0>): string {
  return names.filter(Boolean).join(' ');
}
