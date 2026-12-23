"use client";

import { useRouter } from "next/navigation";
import { useMemo, useRef, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import map from "@/data/india-map.json";
import atlas from "@/data/atlas.json";
import { tileOf, type ClothName } from "@/lib/cloth";

type Shape = { d: string; x: number; y: number; a: number };
const SHAPES = map as Record<string, Shape>;
export const MAP_BOX = "60 170 1880 2160";

/** Places too small to touch on a map get a round button sewn on top. */
const BUTTONS = new Set(["delhi", "chandigarh", "goa", "puducherry", "lakshadweep", "andaman-and-nicobar-islands", "dadra-and-nagar-haveli-and-daman-and-diu"]);
const NUDGE: Record<string, [number, number]> = { "andaman-and-nicobar-islands": [-46, 0], lakshadweep: [44, 0], chandigarh: [0, 0] };
const NAMES = Object.fromEntries(atlas.map((p) => [p.slug, p.name]));
// Big states first, so small neighbours are never covered.
const ORDER = Object.keys(SHAPES).sort((a, b) => SHAPES[b].a - SHAPES[a].a);

const spot = (slug: string) => {
  const [dx, dy] = NUDGE[slug] ?? [0, 0];
  return { cx: SHAPES[slug].x + dx, cy: SHAPES[slug].y + dy, r: 33 };
};

/** Shapes and fabrics, defined once per map and drawn with <use>. */
export function MapDefs({ id, plain = false }: { id: string; plain?: boolean }) {
  return (
    <defs>
      {ORDER.map((slug) => {
        const tile = tileOf(slug as ClothName);
        return (
          <g key={slug}>
            <path id={`${id}-${slug}`} d={SHAPES[slug].d} />
            {!plain && (
              <pattern id={`${id}-c-${slug}`} width={tile.w} height={tile.h} patternUnits="userSpaceOnUse" patternTransform="scale(1.3)" dangerouslySetInnerHTML={{ __html: tile.body }} />
            )}
          </g>
        );
      })}
    </defs>
  );
}

function Patch({ id, slug }: { id: string; slug: string }) {
  const { ground } = tileOf(slug as ClothName);
  const href = `#${id}-${slug}`;
  const fill = `url(#${id}-c-${slug})`;
  return (
    <>
      <use href={href} fill={ground} />
      <use href={href} fill={fill} />
      <use href={href} className="outline" />
      <use href={href} className="seams" />
      {BUTTONS.has(slug) && (
        <>
          <circle {...spot(slug)} fill={ground} />
          <circle {...spot(slug)} className="outline" style={{ fill }} />
        </>
      )}
    </>
  );
}

type Props = {
  id: string;
  active: string;
  onActive: (slug: string) => void;
  /** Play the sewing-together entrance. */
  sewing?: boolean;
  className?: string;
  children?: ReactNode;
};

export function QuiltMap({ id, active, onActive, sewing = false, className = "", children }: Props) {
  const router = useRouter();
  const svg = useRef<SVGSVGElement>(null);

  // On a touch screen the first tap chooses a state; its card then opens the page.
  const open = (e: MouseEvent, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (window.matchMedia("(hover: none)").matches && e.detail !== 0) onActive(slug);
    else router.push(`/states/${slug}`);
  };
  // One Tab stop for the whole map; arrow keys walk through the states by name.
  const walk = (e: KeyboardEvent, slug: string) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = atlas.findIndex((p) => p.slug === slug);
    const next = atlas[(i + step + atlas.length) % atlas.length].slug;
    svg.current?.querySelector<SVGAElement>(`a[data-slug="${next}"]`)?.focus();
  };

  // The base quilt never changes, so hovering only redraws the lifted patch.
  const patches = useMemo(
    () =>
      ORDER.map((slug) => {
        const s = SHAPES[slug];
        const dx = s.x - 1000;
        const dy = s.y - 1150;
        return (
          <g
            key={slug}
            className="patch"
            style={{ "--dx": `${Math.round(dx * 0.34)}px`, "--dy": `${Math.round(dy * 0.3)}px`, "--r": `${(dx / 95).toFixed(1)}deg`, "--d": `${Math.round(Math.hypot(dx, dy) * 0.42)}ms`, transformOrigin: `${s.x}px ${s.y}px` } as CSSProperties}
          >
            <Patch id={id} slug={slug} />
          </g>
        );
      }),
    [id],
  );

  return (
    <svg ref={svg} viewBox={MAP_BOX} className={`quilt ${sewing ? "sewing" : ""} ${className}`} role="group" aria-label="India Map">
      <MapDefs id={id} />
      <g aria-hidden="true">{patches}</g>
      {active && (
        <g className="lifted" key={active} aria-hidden="true">
          <use href={`#${id}-${active}`} fill="#14163a" opacity=".45" />
          {BUTTONS.has(active) && <circle {...spot(active)} fill="#14163a" opacity=".45" />}
          <g>
            <Patch id={id} slug={active} />
          </g>
        </g>
      )}
      {ORDER.map((slug) => (
        <a
          key={slug}
          href={`/states/${slug}`}
          data-slug={slug}
          aria-label={NAMES[slug]}
          tabIndex={slug === active ? 0 : -1}
          onClick={(e) => open(e, slug)}
          onKeyDown={(e) => walk(e, slug)}
          onFocus={() => onActive(slug)}
          onPointerEnter={(e) => e.pointerType !== "touch" && onActive(slug)}
        >
          <use href={`#${id}-${slug}`} className="hit" />
          {BUTTONS.has(slug) && <circle {...spot(slug)} r={42} className="hit" />}
        </a>
      ))}
      {children}
    </svg>
  );
}
