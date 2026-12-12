"use client";

import { useId, useMemo, useState } from "react";
import type { DiagramNodeKind, DiagramSpec } from "@/types/diagram";
import { box, edgeLine } from "@/lib/diagram-geometry";
import { cn } from "@/lib/cn";

const kindStyle: Record<DiagramNodeKind, { stroke: string; dash?: string; tag: string }> = {
  actor: { stroke: "var(--color-border-strong)", tag: "ACTOR" },
  core: { stroke: "var(--color-accent)", tag: "CORE" },
  service: { stroke: "var(--color-border-strong)", tag: "SERVICE" },
  store: { stroke: "var(--color-interactive)", tag: "DATA" },
  external: { stroke: "var(--color-border-strong)", dash: "4 4", tag: "EXTERNAL" },
  guard: { stroke: "var(--color-accent)", dash: "2 3", tag: "SAFEGUARD" },
  output: { stroke: "var(--color-interactive)", tag: "OUTPUT" },
  legacy: { stroke: "var(--color-muted)", dash: "4 4", tag: "LEGACY" },
};

type Props = {
  spec: DiagramSpec;
  interactive?: boolean;
  figureNumber?: string;
  className?: string;
};

/**
 * Data-driven architecture diagram. On wide screens: an SVG drawing where
 * nodes can be hovered, focused or selected to reveal their role and
 * highlight their connections. On narrow screens, and for screen readers:
 * an ordered text description of the same diagram.
 */
export function ArchitectureDiagram({ spec, interactive = true, figureNumber, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const active = hover ?? pinned;
  const byId = useMemo(() => new Map(spec.nodes.map((n) => [n.id, n])), [spec.nodes]);

  const connected = useMemo(() => {
    if (!active) return null;
    const set = new Set([active]);
    for (const e of spec.edges) {
      if (e.from === active) set.add(e.to);
      if (e.to === active) set.add(e.from);
    }
    return set;
  }, [active, spec.edges]);

  const activeNode = active ? byId.get(active) : undefined;
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  const arrow = `${uid}-arrow`;
  const arrowActive = `${uid}-arrow-active`;

  return (
    <figure className={cn("w-full", className)} aria-labelledby={titleId}>
      <div className="drafting-grid border-line bg-surface/30 relative hidden border sm:block">
        <svg
          viewBox={`0 0 ${spec.width} ${spec.height}`}
          className="h-auto w-full"
          role="group"
          aria-labelledby={titleId}
          aria-describedby={descId}
        >
          <defs>
            {[arrow, arrowActive].map((id) => (
              <marker
                key={id}
                id={id}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path
                  d="M0 1L9 5L0 9"
                  fill="none"
                  stroke={id === arrow ? "var(--color-muted)" : "var(--color-accent)"}
                  strokeWidth="1.5"
                />
              </marker>
            ))}
          </defs>

          <g aria-hidden>
            {spec.edges.map((e) => {
              const from = byId.get(e.from);
              const to = byId.get(e.to);
              if (!from || !to) return null;
              const l = edgeLine(from, to);
              const on = connected ? e.from === active || e.to === active : false;
              const dim = connected && !on;
              return (
                <g
                  key={`${e.from}-${e.to}`}
                  className="transition-opacity duration-200"
                  opacity={dim ? 0.2 : 1}
                >
                  <line
                    x1={l.x1}
                    y1={l.y1}
                    x2={l.x2}
                    y2={l.y2}
                    stroke={on ? "var(--color-accent)" : "var(--color-muted)"}
                    strokeWidth={on ? 1.5 : 1}
                    strokeDasharray={e.dashed ? "4 4" : undefined}
                    markerEnd={`url(#${on ? arrowActive : arrow})`}
                    markerStart={e.bidirectional ? `url(#${on ? arrowActive : arrow})` : undefined}
                  />
                  {e.label
                    ? (() => {
                        // Keep labels off the line so arrowheads stay visible:
                        // above horizontal edges, beside vertical ones.
                        const horizontal = Math.abs(l.y2 - l.y1) < 4;
                        const vertical = Math.abs(l.x2 - l.x1) < 4;
                        const lx = vertical ? l.mx + 8 : l.mx;
                        const ly = horizontal ? l.my - 8 : l.my + 4;
                        const w = e.label.length * 6.8 + 10;
                        return (
                          <g>
                            {!horizontal && !vertical ? (
                              <rect
                                x={lx - w / 2}
                                y={ly - 13}
                                width={w}
                                height={18}
                                fill="var(--color-bg)"
                              />
                            ) : null}
                            <text
                              x={lx}
                              y={ly}
                              textAnchor={vertical ? "start" : "middle"}
                              className="fill-[var(--color-muted)] font-mono text-[11px]"
                            >
                              {e.label}
                            </text>
                          </g>
                        );
                      })()
                    : null}
                </g>
              );
            })}
          </g>

          {spec.nodes.map((n) => {
            const b = box(n);
            const style = kindStyle[n.kind];
            const isActive = active === n.id;
            const dim = connected && !connected.has(n.id);
            const nodeProps = interactive
              ? {
                  tabIndex: 0,
                  role: "button",
                  "aria-pressed": pinned === n.id,
                  onMouseEnter: () => setHover(n.id),
                  onMouseLeave: () => setHover(null),
                  onFocus: () => setHover(n.id),
                  onBlur: () => setHover(null),
                  onClick: () => setPinned((p) => (p === n.id ? null : n.id)),
                  onKeyDown: (ev: React.KeyboardEvent) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      setPinned((p) => (p === n.id ? null : n.id));
                    } else if (ev.key === "Escape") {
                      setPinned(null);
                    }
                  },
                }
              : { "aria-hidden": true };
            return (
              <g
                key={n.id}
                {...nodeProps}
                className={cn(
                  "transition-opacity duration-200 outline-none",
                  interactive &&
                    "cursor-pointer [&:focus-visible>rect]:stroke-[var(--color-interactive)] [&:focus-visible>rect]:[stroke-width:2.5]",
                )}
                opacity={dim ? 0.35 : 1}
              >
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  rx={2}
                  fill={isActive ? "var(--color-surface)" : "var(--color-bg)"}
                  stroke={isActive ? "var(--color-accent)" : style.stroke}
                  strokeWidth={isActive ? 1.75 : 1}
                  strokeDasharray={style.dash}
                />
                <text
                  aria-hidden
                  x={b.x + 12}
                  y={b.y + 15}
                  className="fill-[var(--color-muted)] font-mono text-[9px] tracking-[0.12em]"
                >
                  {style.tag}
                </text>
                <text
                  x={b.x + 12}
                  y={b.y + (n.sub ? 33 : 38)}
                  className="font-display fill-[var(--color-text)] text-[14px] font-medium"
                >
                  {n.label}
                </text>
                {n.sub ? (
                  <text
                    x={b.x + 12}
                    y={b.y + 48}
                    className="fill-[var(--color-text-secondary)] font-mono text-[10.5px]"
                  >
                    {n.sub}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        {interactive ? (
          <div
            className="border-line bg-bg/70 flex min-h-16 items-start gap-4 border-t px-4 py-3"
            aria-live="polite"
          >
            {activeNode ? (
              <p className="text-fg-2 text-sm">
                <span className="text-fg font-medium">{activeNode.label}.</span>{" "}
                {activeNode.description}
              </p>
            ) : (
              <p className="meta">Hover, focus or select a component to see its role.</p>
            )}
          </div>
        ) : null}
      </div>

      {/* Mobile layout and screen-reader text alternative. */}
      <ol
        className="border-line space-y-px border sm:sr-only"
        aria-label={`${spec.title}, components`}
      >
        {spec.nodes.map((n, i) => {
          const outgoing = spec.edges
            .filter((e) => e.from === n.id)
            .map((e) => ({ e, to: byId.get(e.to)?.label }));
          return (
            <li key={n.id} className="bg-surface/30 p-4">
              <p className="meta">
                <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> ·{" "}
                {kindStyle[n.kind].tag}
              </p>
              <p className="font-display text-fg mt-1 text-lg">
                {n.label}
                {n.sub ? <span className="meta ms-2">{n.sub}</span> : null}
              </p>
              <p className="text-fg-2 mt-1 text-sm">{n.description}</p>
              {outgoing.length ? (
                <p className="meta mt-2">
                  {outgoing
                    .map(({ e, to }) => `→ ${to}${e.label ? ` (${e.label})` : ""}`)
                    .join("  ")}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

      <figcaption className="mt-3 flex flex-col gap-1 lg:flex-row lg:gap-6">
        <span id={titleId} className="meta text-fg lg:w-56 lg:shrink-0">
          {figureNumber ? `FIG. ${figureNumber} · ` : ""}
          {spec.title}
        </span>
        <span id={descId} className="text-fg-2 text-sm">
          {spec.summary}
        </span>
      </figcaption>
    </figure>
  );
}
