/** Jasmine decorations, drawn in SVG. Purely ornamental. */
function Malli({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0C-7-5-6-15 0-19C6-15 7-5 0 0Z" fill="#fff" stroke="#c9a35a" strokeWidth="0.9" transform={`rotate(${a})`} />)}
      <circle r="3.6" fill="#f2b325" />
    </g>
  );
}

const leaf = (x: number, y: number, r: number, s = 1) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0C14-16 38-16 56 0C38 16 14 16 0 0Z" fill="#3f6b35" />
    <path d="M2 0H46" stroke="#a9c28b" strokeWidth="1.2" />
  </g>
);

const bud = (x: number, y: number, r: number) => (
  <path key={`b${x}-${y}`} d="M0 0C-6-6-5-16 0-20C5-16 6-6 0 0Z" fill="#fff" stroke="#c9a35a" strokeWidth="0.9" transform={`translate(${x} ${y}) rotate(${r})`} />
);

const corners = { tl: "top-0 left-0", tr: "top-0 right-0 -scale-x-100", bl: "bottom-0 left-0 -scale-y-100", br: "bottom-0 right-0 -scale-100" };

/** A spray of jasmine tucked into a corner. The parent must be `relative`. */
export function Sprig({ at }: { at: keyof typeof corners }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`pointer-events-none absolute w-16 sm:w-28 lg:w-48 ${corners[at]}`}>
      <path d="M-6 8C50 24 96 56 118 112M22 18C24 66 30 100 52 142M40 24C86 18 122 22 160 40" fill="none" stroke="#3f6b35" strokeWidth="3" strokeLinecap="round" />
      {leaf(30, 20, 8)}{leaf(62, 44, 62)}{leaf(20, 58, 105, 0.9)}{leaf(96, 72, 12, 0.85)}{leaf(100, 24, -18, 0.8)}{leaf(34, 100, 48, 0.8)}
      {bud(122, 126, 152)}{bud(108, 130, 188)}{bud(58, 152, 165)}{bud(172, 48, 105)}{bud(165, 30, 70)}
      <Malli x={34} y={34} s={1.35} /><Malli x={78} y={66} s={1.1} r={20} /><Malli x={116} y={110} r={35} /><Malli x={50} y={138} s={0.95} r={10} />
      <Malli x={132} y={32} s={0.9} r={15} /><Malli x={24} y={84} s={0.85} r={40} />
    </svg>
  );
}

/** A jasmine string (malli saram) hung in swags across the full width. */
export function Garland({ className = "" }: { className?: string }) {
  const beads = Array.from({ length: 11 }, (_, i) => {
    const t = (i + 1) / 12;
    return { x: 180 * t, y: 13 + 108 * t * (1 - t) };
  });
  return (
    <svg aria-hidden="true" className={`pointer-events-none h-16 w-full ${className}`}>
      <defs>
        <pattern id="saram" width="180" height="64" patternUnits="userSpaceOnUse">
          <path d="M0 13Q90 67 180 13" fill="none" stroke="#3f6b35" strokeWidth="1.5" />
          {beads.map((b, i) => <Malli key={i} x={b.x} y={b.y} s={0.56} r={i * 23} />)}
          {[0, 180].map((x) => (
            <g key={x}>
              <circle cx={x} cy="13" r="13" fill="#e8851c" /><circle cx={x} cy="13" r="8" fill="#f4a62a" /><circle cx={x} cy="13" r="3" fill="#c8620f" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="64" fill="url(#saram)" />
    </svg>
  );
}
