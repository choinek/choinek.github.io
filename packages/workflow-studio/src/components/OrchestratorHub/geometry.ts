/** SVG path for an annular sector centred at (cxy, cxy), between radii r0 and r1 and angles a0 to a1 (degrees, 0 = 3 o'clock, clockwise). */
export function sector(cxy: number, r0: number, r1: number, a0: number, a1: number): string {
  const pt = (r: number, a: number) => {
    const t = (a * Math.PI) / 180;
    return `${(cxy + r * Math.cos(t)).toFixed(2)} ${(cxy + r * Math.sin(t)).toFixed(2)}`;
  };
  return `M${pt(r1, a0)} A${r1} ${r1} 0 0 1 ${pt(r1, a1)} L${pt(r0, a1)} A${r0} ${r0} 0 0 0 ${pt(r0, a0)} Z`;
}
