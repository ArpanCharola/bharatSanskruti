"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import atlas from "@/data/atlas.json";
import { ArrowIcon } from "./icons";
import { QuiltMap } from "./QuiltMap";

const bySlug = new Map(atlas.map((p) => [p.slug, p]));

/** The stitched map of India, with a cloth-edged card for the state being pointed at. */
export function MapStage({ first = "rajasthan", sewing = false, eager = false }: { first?: string; sewing?: boolean; eager?: boolean }) {
  const [active, setActive] = useState(first);
  const place = bySlug.get(active) ?? atlas[0];

  return (
    <div className="relative">
      <QuiltMap id="map" active={active} onActive={setActive} sewing={sewing} />
      <p className="absolute -bottom-5 left-[23%] text-[0.72rem] max-sm:static max-sm:text-center leading-tight text-ash">Created with mapchart.net</p>
      <Link
        href={`/states/${place.slug}`}
        className="swatch z-10 mx-auto mt-4 w-full max-w-[25rem] bg-chuna sm:absolute sm:right-[16.5%] sm:top-[73%] sm:mx-0 sm:mt-0 sm:w-[35%]"
        aria-live="polite"
      >
        <span className="pic block aspect-[16/9]">
          <Image key={place.cover} src={place.cover} alt={place.name} fill sizes="(min-width: 640px) 272px, 400px" quality={72} className="object-cover" loading={eager ? "eager" : "lazy"} />
        </span>
        <span className={`edge pinked-b cloth-${place.slug}`} />
        <span className="flex items-end justify-between gap-3 pt-2.5">
          <span>
            <span className="block font-display text-[1.6rem] font-medium leading-[1.1] sm:text-[clamp(1.1rem,1.6vw,1.6rem)]">{place.name}</span>
            <span className="mt-1 block leading-snug text-ash sm:text-base">{place.tagline}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 pb-0.5 font-semibold text-rani">
            <span className="sm:sr-only">Explore</span> <ArrowIcon size={20} />
          </span>
        </span>
      </Link>
    </div>
  );
}
