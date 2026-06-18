// The DataIsData monogram — "the connector that closes the loop."
// Broken concentric rings + central stem, rebuilt as crisp metallic SVG.
// Used by the intro draw-on animation (RingMonogram); static placements
// use the raster Monogram component instead.

type RingMonogramProps = {
  size?: number; // pixel size of the square SVG
  className?: string;
  spin?: boolean; // gentle rotation, useful as a loader
};

export default function RingMonogram({
  size = 120,
  className = "",
  spin = false,
}: RingMonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label="DataIsData monogram"
      className={`${spin ? "animate-[spin_16s_linear_infinite]" : ""} ${className}`}
    >
      <defs>
        {/* Vertical chrome gradient: bright highlight up top, shadowed below. */}
        <linearGradient id="dd-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f9fb" />
          <stop offset="32%" stopColor="#d4dae1" />
          <stop offset="52%" stopColor="#aab2bc" />
          <stop offset="70%" stopColor="#cdd3da" />
          <stop offset="100%" stopColor="#7c8590" />
        </linearGradient>
        {/* Soft dark drop shadow for a bit of depth on the dark background. */}
        <filter id="dd-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="0.6"
            stdDeviation="0.8"
            floodColor="#000000"
            floodOpacity="0.45"
          />
        </filter>
      </defs>

      <g
        filter="url(#dd-shadow)"
        stroke="url(#dd-chrome)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* OUTER ring — two arcs leaving gaps at top + bottom. */}
        <path className="mono-draw mono-ring" pathLength={1} d="M 56.40 4.45 A 46 46 0 0 1 56.40 95.55" />
        <path className="mono-draw mono-ring" pathLength={1} d="M 43.60 95.55 A 46 46 0 0 1 43.60 4.45" />

        {/* INNER ring — concentric, also broken at top + bottom. */}
        <path className="mono-ring" d="M 55.29 12.37 A 38 38 0 0 1 55.29 87.63" />
        <path className="mono-ring" d="M 44.71 87.63 A 38 38 0 0 1 44.71 12.37" />

        {/* CENTRAL stem: left plain bar + right bar with top/bottom serifs. */}
        <line className="mono-ring" x1="45.5" y1="29" x2="45.5" y2="71" />
        <path className="mono-ring" d="M 58 29 H 52.5 V 71 H 58" />
      </g>
    </svg>
  );
}
