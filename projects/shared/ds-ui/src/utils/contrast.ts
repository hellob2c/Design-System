// Picks a readable text colour (white or near-black ink) for a given background hex.
// Chooses whichever gives the higher WCAG contrast ratio.

const WHITE = '#ffffff';
const INK = '#0f172a';

function parseHex(hex?: string): [number, number, number] | null {
  if (!hex) return null;
  let h = hex.trim().replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function readableTextOn(backgroundHex?: string): string {
  const rgb = parseHex(backgroundHex);
  if (!rgb) return WHITE;
  const bg = relativeLuminance(rgb);
  const ink = relativeLuminance(parseHex(INK) as [number, number, number]);
  const contrastWhite = 1.05 / (bg + 0.05);
  const contrastInk = (bg + 0.05) / (ink + 0.05);
  return contrastInk >= contrastWhite ? INK : WHITE;
}
