import { sizeOf } from "./photo";
import { placeIn } from "./places";
import type { Card, Festival, Heritage, Tradition } from "./types";

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(", ");
/** The old lists cut their text at 100 letters. This keeps the length and never splits a word. */
const cut = (text: string) => (text.length <= 100 ? text : `${text.slice(0, 100).replace(/\s+\S*$/, "")}...`);

export const heritageCard = (h: Heritage): Card => {
  const at = placeIn(h.stateOrUT);
  return {
    slug: h.slug,
    name: h.name,
    media: h.media ?? "",
    wide: sizeOf(h.media)[0],
    text: (h.description ?? "").split("\n")[0],
    cloth: at?.slug ?? "heritage",
    place: join(h.city, h.stateOrUT),
    meta: h.builtIn && h.builtIn !== "N/A" ? h.builtIn : "",
    tags: h.stateOrUT ? [h.stateOrUT] : [],
  };
};

export const festivalCard = (f: Festival): Card => ({
  slug: f.slug,
  name: f.name,
  media: f.media ?? "",
  wide: sizeOf(f.media)[0],
  text: cut(f.description),
  cloth: placeIn(f.origin)?.slug ?? "festivals",
  place: f.origin,
  meta: f.timeOfYear,
  tags: f.timeOfYear === "All Seasons" ? ["Winter", "Spring", "Summer", "Monsoon", "Autumn"] : f.timeOfYear.split(/[/,]\s*/),
});

export const traditionCard = (t: Tradition): Card => ({
  slug: t.slug,
  name: t.name,
  media: t.media ?? "",
  wide: sizeOf(t.media)[0],
  text: cut(t.culturalContext),
  cloth: placeIn(t.origin)?.slug ?? "traditions",
  place: t.origin,
  meta: t.type,
  tags: t.origin.split(/,\s*/),
});
