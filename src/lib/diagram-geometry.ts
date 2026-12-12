import type { DiagramNode } from "@/types/diagram";

export const NODE_W = 170;
export const NODE_H = 56;

export function box(n: DiagramNode) {
  const w = n.w ?? NODE_W;
  const h = n.h ?? NODE_H;
  return { x: n.x, y: n.y, w, h, cx: n.x + w / 2, cy: n.y + h / 2 };
}

/** Point where the ray from a box's center toward (tx, ty) leaves the box, plus a gap. */
export function exitPoint(n: DiagramNode, tx: number, ty: number, gap = 6): [number, number] {
  const b = box(n);
  const dx = tx - b.cx;
  const dy = ty - b.cy;
  if (dx === 0 && dy === 0) return [b.cx, b.cy];
  const sx = dx === 0 ? Infinity : (b.w / 2 + gap) / Math.abs(dx);
  const sy = dy === 0 ? Infinity : (b.h / 2 + gap) / Math.abs(dy);
  const s = Math.min(sx, sy);
  return [b.cx + dx * s, b.cy + dy * s];
}

export function edgeLine(from: DiagramNode, to: DiagramNode) {
  const a = box(from);
  const b = box(to);
  const [x1, y1] = exitPoint(from, b.cx, b.cy);
  const [x2, y2] = exitPoint(to, a.cx, a.cy);
  return { x1, y1, x2, y2, mx: (x1 + x2) / 2, my: (y1 + y2) / 2 };
}
