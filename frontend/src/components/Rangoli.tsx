import type { CSSProperties } from "react";

/**
 * A radar drawn as a rangoli: one dot for every site on the risk map, the ones
 * at risk filled with turmeric. Decorative; the real figures are on the risk pages.
 */
export function Rangoli({ total, lit, className = "", style }: { total: number; lit: number; className?: string; style?: CSSProperties }) {
  const rings: number[] = [];
  let left = total;
  for (let n = 9; left > 0; n += 7) {
    rings.push(Math.min(n, left));
    left -= n;
  }
  const every = total / lit;
  const plain: string[] = [];
  const bright: string[] = [];
  let i = 0;
  rings.forEach((count, ring) => {
    const r = 48 + ring * 43;
    for (let k = 0; k < count; k++, i++) {
      const t = (k / count) * Math.PI * 2 + ring * 0.21;
      const x = (400 + Math.cos(t) * r).toFixed(1);
      const y = (400 + Math.sin(t) * r).toFixed(1);
      (Math.floor(i / every) !== Math.floor((i - 1) / every) ? bright : plain).push(`M${x} ${y}h0`);
    }
  });

  return (
    <svg viewBox="0 0 800 800" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="sweep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5B301" stopOpacity="0" />
          <stop offset="1" stopColor="#F5B301" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#fff" strokeOpacity=".38" strokeWidth="1.5" strokeDasharray="7 6">
        {rings.map((_, k) => k % 2 === 1 && <circle key={k} cx="400" cy="400" r={48 + k * 43 + 21.5} />)}
      </g>
      <g className="sweep" style={{ transformOrigin: "400px 400px" }}>
        <path d="M400 400L800 400A400 400 0 0 0 722 163Z" fill="url(#sweep)" />
      </g>
      <path d={plain.join("")} stroke="#fff" strokeWidth="11" strokeLinecap="round" />
      <path d={bright.join("")} stroke="#F5B301" strokeWidth="25" strokeLinecap="round" />
      <g fill="#fff">
        {Array.from({ length: 8 }, (_, k) => (
          <path key={k} d="M400 392c10-8 9-20 0-28-9 8-10 20 0 28Z" transform={`rotate(${k * 45} 400 400)`} />
        ))}
        <circle cx="400" cy="400" r="6" />
      </g>
    </svg>
  );
}
