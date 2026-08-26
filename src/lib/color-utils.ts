/**
 * Resumatic accent colors are always stored as `hsl(h, s%, l%)` strings (see
 * theme-form.tsx's colorOptions). These helpers derive lighter/darker shades
 * of that color in plain JS, so templates never need CSS relative color
 * syntax like `hsl(from var(--x) h s 97%)` — a modern CSS feature that
 * html2canvas's color parser cannot understand, which silently broke PDF
 * export for any template that used it.
 */

const HSL_PATTERN = /hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)/i;

export function parseHsl(hslString: string): { h: number; s: number; l: number } | null {
  const match = hslString?.match(HSL_PATTERN);
  if (!match) return null;
  return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
}

/** Returns the same hue/saturation as `hslString` at a new lightness. Falls back to `hslString` if it isn't a parseable hsl() value. */
export function withLightness(hslString: string, lightness: number): string {
  const parsed = parseHsl(hslString);
  if (!parsed) return hslString;
  return `hsl(${parsed.h}, ${parsed.s}%, ${lightness}%)`;
}
