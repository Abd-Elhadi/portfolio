import { contourPaths } from "@/lib/contours";

/**
 * Abstract placeholder for the hero until a real photograph is supplied:
 * a topographic survey sheet with two summits (roots and current chapter),
 * drafting ticks and coordinate annotations at regional precision only.
 */
const ringsA = contourPaths({ cx: 300, cy: 250, rings: 11, base: 18, step: 19, seed: 7 });
const ringsB = contourPaths({ cx: 140, cy: 470, rings: 6, base: 14, step: 17, seed: 23 });

export function HeroVisual() {
  return (
    <figure className="border-line bg-surface/40 relative aspect-[3/2] w-full overflow-hidden border md:aspect-[4/5]">
      <svg
        viewBox="0 0 480 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        role="img"
        aria-labelledby="hero-visual-title"
      >
        <title id="hero-visual-title">Abstract topographic contour drawing</title>
        <defs>
          <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="var(--color-grid)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="480" height="600" fill="url(#hero-grid)" />
        <g fill="none" stroke="var(--color-contour)" strokeWidth="1">
          {ringsA.map((d, i) => (
            <path key={`a${i}`} d={d} strokeWidth={i % 5 === 4 ? 1.6 : 1} />
          ))}
          {ringsB.map((d, i) => (
            <path key={`b${i}`} d={d} strokeWidth={i % 5 === 4 ? 1.6 : 1} />
          ))}
        </g>
        {/* survey marks */}
        <g stroke="var(--color-accent)" strokeWidth="1.25">
          <path d="M294 250h12M300 244v12" />
          <path d="M134 470h12M140 464v12" />
        </g>
        <circle cx="300" cy="250" r="3" fill="var(--color-accent)" />
        <path
          d="M140 470 C 190 410, 240 330, 300 250"
          fill="none"
          stroke="var(--color-accent)"
          strokeDasharray="3 5"
          strokeWidth="1"
        />
        {/* drafting ticks along the frame */}
        <g stroke="var(--color-border-strong)" strokeWidth="1">
          {Array.from({ length: 13 }, (_, i) => (
            <path key={`t${i}`} d={`M${i * 40} 0v${i % 3 === 0 ? 10 : 5}`} />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={`l${i}`} d={`M0 ${i * 40}h${i % 3 === 0 ? 10 : 5}`} />
          ))}
        </g>
      </svg>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-between gap-4 p-4">
        <span className="meta hidden sm:inline">SHEET 01 · CONTOUR 20</span>
        <span className="meta ms-auto whitespace-nowrap">37.6° N · 122.2° W</span>
      </figcaption>
    </figure>
  );
}
