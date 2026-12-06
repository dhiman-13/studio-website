/* Camera-aperture mark, drawn with plain lines (used in the logo and favicon).
   Returns an SVG path "d" for a viewBox of "-16 -16 32 32". */
export function aperturePath({ outer = 14, inner = 5.2, rotate = 15 } = {}) {
  const pts = Array.from({ length: 6 }, (_, k) => {
    const a = ((k * 60 + rotate) * Math.PI) / 180;
    return [inner * Math.cos(a), inner * Math.sin(a)];
  });
  const f = (n) => n.toFixed(2);
  let d = '';
  for (let k = 0; k < 6; k++) {
    const [x1, y1] = pts[k];
    const [x2, y2] = pts[(k + 1) % 6];
    // extend the hexagon edge beyond the next corner until it meets the outer circle
    const dx = x2 - x1, dy = y2 - y1;
    const a = dx * dx + dy * dy, b = 2 * (x1 * dx + y1 * dy), c = x1 * x1 + y1 * y1 - outer * outer;
    const t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
    d += `M${f(x1)} ${f(y1)}L${f(x1 + t * dx)} ${f(y1 + t * dy)}`;
  }
  return d;
}
