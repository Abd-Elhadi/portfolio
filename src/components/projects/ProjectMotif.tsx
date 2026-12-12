import type { Motif } from "@/data/projects";

/** Small generative emblem giving each project its own visual signature. */
export function ProjectMotif({
  motif,
  tone,
  className,
}: {
  motif: Motif;
  tone: "accent" | "action";
  className?: string;
}) {
  const c = tone === "accent" ? "var(--color-accent)" : "var(--color-interactive)";
  const m = "var(--color-border-strong)";
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden focusable="false">
      {motif === "constellation" && (
        <g>
          {[
            [20, 30, 60, 60],
            [60, 60, 100, 25],
            [60, 60, 95, 95],
            [60, 60, 25, 95],
            [20, 30, 60, 15],
            [60, 15, 100, 25],
          ].map(([a, b, x, y], i) => (
            <line key={i} x1={a} y1={b} x2={x} y2={y} stroke={m} strokeWidth="1" />
          ))}
          {[
            [20, 30],
            [100, 25],
            [95, 95],
            [25, 95],
            [60, 15],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill="var(--color-bg)" stroke={m} />
          ))}
          <circle cx="60" cy="60" r="7" fill={c} />
          <circle cx="60" cy="60" r="14" fill="none" stroke={c} strokeDasharray="2 3" />
        </g>
      )}
      {motif === "waves" && (
        <g fill="none" strokeWidth="1">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              d={`M5 ${30 + i * 12} q 13.75 -${10 - i} 27.5 0 t 27.5 0 t 27.5 0 t 27.5 0`}
              stroke={i === 2 ? c : m}
              strokeWidth={i === 2 ? 1.5 : 1}
            />
          ))}
        </g>
      )}
      {motif === "lattice" && (
        <g>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`${r}${col}`}
                x={18 + col * 32}
                y={18 + r * 32}
                width="20"
                height="20"
                fill={r === 1 && col === 1 ? c : "none"}
                stroke={r === 1 && col === 1 ? c : m}
              />
            )),
          )}
          <path
            d="M38 28h12M70 28h12M38 60h12M70 60h12M38 92h12M70 92h12M28 38v12M60 38v12M92 38v12M28 70v12M60 70v12M92 70v12"
            stroke={m}
          />
        </g>
      )}
      {motif === "rows" && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="15" y={18 + i * 18} width="90" height="12" fill="none" stroke={m} />
              <rect
                x="15"
                y={18 + i * 18}
                width="12"
                height="12"
                fill={i === 2 ? c : "none"}
                stroke={i === 2 ? c : m}
              />
            </g>
          ))}
          <path d="M27 60 C 60 60, 60 24, 105 24" fill="none" stroke={c} strokeDasharray="2 3" />
        </g>
      )}
      {motif === "stack" && (
        <g fill="none">
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M60 ${22 + i * 18} L100 ${40 + i * 18} L60 ${58 + i * 18} L20 ${40 + i * 18} Z`}
              stroke={i === 0 ? c : m}
              fill={i === 0 ? "var(--color-bg)" : "none"}
              strokeWidth={i === 0 ? 1.5 : 1}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
