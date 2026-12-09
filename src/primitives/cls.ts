export type ClassToken = string | number | boolean | null | undefined;

/**
 * Lightweight zero-dependency conditional className joiner for CSS Modules.
 */
export function cls(...tokens: ClassToken[]): string {
  const out: string[] = [];
  for (const token of tokens) {
    if (typeof token === 'string' && token.trim().length > 0) {
      out.push(token.trim());
    }
  }
  return out.join(' ');
}
