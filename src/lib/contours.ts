/**
 * Deterministic topographic contour lines. Each ring is a closed curve
 * whose radius is perturbed by a few low-frequency sine terms, so rings
 * nest without crossing. Pure function: same input, same SVG, no runtime cost.
 */
type Options = {
  cx: number;
  cy: number;
  rings: number;
  base: number;
  step: number;
  seed: number;
  points?: number;
};

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function contourPaths({ cx, cy, rings, base, step, seed, points = 72 }: Options): string[] {
  const rand = rng(seed);
  const harmonics = Array.from({ length: 4 }, (_, i) => ({
    k: i + 2,
    amp: 0.05 + rand() * 0.07,
    phase: rand() * Math.PI * 2,
  }));
  const stretch = 0.75 + rand() * 0.35;
  const paths: string[] = [];
  for (let r = 0; r < rings; r++) {
    const radius = base + r * step;
    const drift = r * 0.06;
    const pts: [number, number][] = [];
    for (let i = 0; i < points; i++) {
      const t = (i / points) * Math.PI * 2;
      let m = 1;
      for (const h of harmonics) m += h.amp * Math.sin(h.k * t + h.phase + drift);
      pts.push([cx + Math.cos(t) * radius * m, cy + Math.sin(t) * radius * m * stretch]);
    }
    // Catmull-Rom to cubic Bézier for smooth closed curves.
    let d = `M${pts[0]![0].toFixed(1)} ${pts[0]![1].toFixed(1)}`;
    for (let i = 0; i < points; i++) {
      const p0 = pts[(i - 1 + points) % points]!;
      const p1 = pts[i]!;
      const p2 = pts[(i + 1) % points]!;
      const p3 = pts[(i + 2) % points]!;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0]!.toFixed(1)} ${c1[1]!.toFixed(1)} ${c2[0]!.toFixed(1)} ${c2[1]!.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    paths.push(`${d}Z`);
  }
  return paths;
}
