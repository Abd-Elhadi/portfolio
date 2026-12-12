import { journey } from "@/data/journey";

const W = 1000;
const H = 300;
const LON = [-140, 52] as const;
const LAT = [5, 52] as const;

function project(lon: number, lat: number): [number, number] {
  const x = ((lon - LON[0]) / (LON[1] - LON[0])) * W;
  const y = H - ((lat - LAT[0]) / (LAT[1] - LAT[0])) * H;
  return [x, y];
}

/**
 * Abstract journey line on a bare graticule. No coastlines, no cities:
 * points sit at approximate country or state centroids so the drawing
 * suggests distance and direction without claiming a residence.
 */
export function Journey() {
  const pts = journey.map((s) => ({ ...s, p: project(s.lon, s.lat) }));
  // Draw the path in chronological order with gentle arcs.
  const segments = pts.slice(1).map((s, i) => {
    const a = pts[i]!.p;
    const b = s.p;
    const lift = Math.min(90, Math.abs(b[0] - a[0]) * 0.18 + 12);
    const mx = (a[0] + b[0]) / 2;
    const my = Math.min(a[1], b[1]) - lift;
    return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  });

  const meridians = [];
  for (let lon = -120; lon <= 45; lon += 15) meridians.push(project(lon, 0)[0]);
  const parallels = [];
  for (let lat = 10; lat <= 50; lat += 10) parallels.push(project(0, lat)[1]);

  return (
    <figure aria-labelledby="journey-caption" className="w-full">
      <div className="border-line relative overflow-hidden border-y py-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden focusable="false">
          <g stroke="var(--color-border)" strokeWidth="1" strokeDasharray="1 6">
            {meridians.map((x) => (
              <line key={`m${x}`} x1={x} x2={x} y1={0} y2={H} />
            ))}
            {parallels.map((y) => (
              <line key={`p${y}`} x1={0} x2={W} y1={y} y2={y} />
            ))}
          </g>
          {segments.map((d, i) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={1.25}
              strokeDasharray={i === 1 ? "4 6" : undefined}
            />
          ))}
          {pts.map((s, i) => {
            const [x, y] = s.p;
            const labelLeft = false;
            const last = i === pts.length - 1;
            return (
              <g key={s.id}>
                {last ? (
                  <circle
                    cx={x}
                    cy={y}
                    r={10}
                    fill="none"
                    stroke="var(--color-interactive)"
                    strokeWidth={1}
                  />
                ) : null}
                <circle
                  cx={x}
                  cy={y}
                  r={4}
                  fill={last ? "var(--color-interactive)" : "var(--color-accent)"}
                />
                <text
                  x={labelLeft ? x - 16 : x + 12}
                  y={y + (s.id === "egypt" ? -14 : 24)}
                  textAnchor={labelLeft ? "end" : "start"}
                  className="fill-[var(--color-text)] font-mono text-[13px]"
                >
                  {String(i + 1).padStart(2, "0")} {s.place}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption id="journey-caption" className="sr-only">
        A journey from Chad to Egypt, then to Iowa and California.
      </figcaption>
      <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {journey.map((s, i) => (
          <li key={s.id} className="border-line border-t pt-4">
            <p className="meta">
              <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {s.chapter}
            </p>
            <p className="font-display text-fg mt-2 text-xl">{s.place}</p>
            <p className="text-fg-2 mt-1 text-sm">{s.detail}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
