import map from "@/data/india-map.json";
import { tileOf, type ClothName } from "@/lib/cloth";

const SHAPES = map as Record<string, { d: string }>;

/** Bounds of a traced outline. The paths only use M, l and z, with whole numbers. */
function bounds(d: string) {
  let x = 0, y = 0, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [, cmd, rest] of d.matchAll(/([Ml])([^Mlz]*)/g)) {
    const n = (rest.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
    for (let i = 0; i + 1 < n.length; i += 2) {
      if (cmd === "M" && i === 0) [x, y] = [n[0], n[1]];
      else [x, y] = [x + n[i], y + n[i + 1]];
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
  }
  return [x0, y0, x1 - x0, y1 - y0] as const;
}

/** One state cut out of its own cloth, sewn down with white thread. */
export function StatePatch({ slug, className = "" }: { slug: string; className?: string }) {
  const shape = SHAPES[slug];
  if (!shape) return null;
  const [x, y, w, h] = bounds(shape.d);
  const big = Math.max(w, h);
  const u = big / 100; // one unit is a hundredth of the patch, whatever the size of the state
  const tile = tileOf(slug as ClothName);
  return (
    <svg viewBox={`${x - u * 3} ${y - u * 3} ${w + u * 6} ${h + u * 6}`} className={className} aria-hidden="true">
      <defs>
        <pattern id={`p-${slug}`} width={tile.w} height={tile.h} patternUnits="userSpaceOnUse" patternTransform={`translate(${x} ${y}) scale(${(u * 0.34).toFixed(3)})`} dangerouslySetInnerHTML={{ __html: tile.body }} />
      </defs>
      <path d={shape.d} fill={tile.ground} stroke="#14163a" strokeWidth={u * 2.2} strokeLinejoin="round" />
      <path d={shape.d} fill={`url(#p-${slug})`} stroke="#fff" strokeWidth={u * 0.9} strokeDasharray={`${u * 2.6} ${u * 1.8}`} strokeLinejoin="round" />
    </svg>
  );
}
