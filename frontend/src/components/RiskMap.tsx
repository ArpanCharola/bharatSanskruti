"use client";

import { useMemo, useState } from "react";
import atlas from "@/data/atlas.json";
import map from "@/data/india-map.json";
import sites from "@/data/map-sites.json";
import { MAP_BOX } from "./QuiltMap";

type Site = (typeof sites)[number];
type Level = "" | "Safe" | "At Risk";
const NAMES = Object.fromEntries(atlas.map((p) => [p.slug, p.name]));
const OUTLINES = Object.entries(map as Record<string, { d: string }>);
const level = (s: Site): Level => (s.atRisk ? "At Risk" : "Safe");

/** Every site on the map. Sites that share a town share a stitch, and open together. */
export function RiskMap() {
  const [only, setOnly] = useState<Level>("");
  const [picked, setPicked] = useState<Site>(() => sites.find((s) => s.atRisk)!);

  const spots = useMemo(() => {
    const at = new Map<string, Site[]>();
    for (const s of sites) {
      if (only && level(s) !== only) continue;
      const key = `${s.x},${s.y}`;
      at.set(key, [...(at.get(key) ?? []), s]);
    }
    // Sites at risk are drawn last, so they are never hidden.
    return [...at.values()].sort((a, b) => Number(a.some((s) => s.atRisk)) - Number(b.some((s) => s.atRisk)));
  }, [only]);

  const here = spots.find((g) => g[0].x === picked.x && g[0].y === picked.y) ?? [picked];
  const byState = useMemo(() => atlas.map((p) => ({ ...p, list: sites.filter((s) => s.state === p.slug && (!only || level(s) === only)) })).filter((p) => p.list.length), [only]);

  const choose = (next: Level) => {
    setOnly(next);
    if (next && level(picked) !== next) setPicked(sites.find((s) => level(s) === next)!);
  };

  return (
    <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      <svg viewBox={MAP_BOX} className="mx-auto w-full max-w-[50rem]" role="img" aria-label="Interactive Map of India's Heritage Sites">
        <g fill="#e9ecf6" stroke="#fff" strokeWidth="5" strokeLinejoin="round">
          {OUTLINES.map(([slug, s]) => (
            <path key={slug} d={s.d} fill={here.some((h) => h.state === slug) ? "#a9d6e5" : undefined} style={{ transition: "fill .3s" }} />
          ))}
        </g>
        {spots.map((group) => {
          const { x, y } = group[0];
          const risk = group.some((s) => s.atRisk);
          const on = here === group;
          return (
            <g key={`${x},${y}`} onClick={() => setPicked(group.find((s) => s.atRisk) ?? group[0])} className="cursor-pointer">
              <title>{group.map((s) => s.name).join(", ")}</title>
              <circle cx={x} cy={y} r="30" fill="transparent" />
              {risk ? (
                <path d={`M${x} ${y - 23}L${x + 23} ${y}L${x} ${y + 23}L${x - 23} ${y}Z`} fill="#d6196b" stroke={on ? "#14163a" : "#fff"} strokeWidth={on ? 9 : 4} />
              ) : (
                <circle cx={x} cy={y} r="12" fill="#23307e" stroke={on ? "#f5b301" : "#fff"} strokeWidth={on ? 10 : 4} />
              )}
            </g>
          );
        })}
      </svg>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="flex flex-wrap gap-x-7 gap-y-1" role="group" aria-label="Risk Level">
          {(["", "Safe", "At Risk"] as const).map((l) => (
            <button key={l} type="button" onClick={() => choose(l)} aria-pressed={only === l} className="flex min-h-11 cursor-pointer items-center gap-2.5 text-lg font-medium aria-pressed:text-rani">
              {l === "Safe" && <span className="size-3.5 rounded-full bg-neel" aria-hidden="true" />}
              {l === "At Risk" && <span className="size-3.5 rotate-45 bg-rani" aria-hidden="true" />}
              <span className="thread" aria-current={only === l || undefined}>{l || "All"}</span>
            </button>
          ))}
        </div>
        <label className="mt-5 block">
          <span className="sr-only">Heritage Sites</span>
          <select className="field" value={`${picked.slug}|${picked.name}`} onChange={(e) => setPicked(sites.find((s) => `${s.slug}|${s.name}` === e.target.value)!)}>
            {byState.map((p) => (
              <optgroup key={p.slug} label={p.name}>
                {p.list.map((s) => <option key={`${s.slug}-${s.name}`} value={`${s.slug}|${s.name}`}>{s.name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <ul className="mt-8 space-y-7" aria-live="polite">
          {[...here].sort((a, b) => Number(b === picked) - Number(a === picked)).map((s) => (
            <li key={`${s.slug}-${s.name}`}>
              <div className={`cloth-${s.state} h-3 [--weave:.6]`} aria-hidden="true" />
              <h3 className="title-md mt-4">{s.name}</h3>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-lg">
                <dt className="text-ash">City</dt><dd>{s.city}</dd>
                <dt className="text-ash">State</dt><dd>{NAMES[s.state]}</dd>
                <dt className="text-ash">Risk Level</dt><dd className={s.atRisk ? "font-semibold text-rani" : "font-semibold text-neel"}>{level(s)}</dd>
                <dt className="text-ash">Cause</dt><dd>{s.cause}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
