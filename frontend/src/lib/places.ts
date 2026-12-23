import raw from "@/data/states.json";
import type { Place } from "./types";

// Two entries point at a .jpg that was saved as .jpeg, so those photos never loaded.
const FILE_NAMES: Record<string, string> = {
  "/states/tamil-nadu/thumb.jpg": "/states/tamil-nadu/thumb.jpeg",
  "/states/uttar-pradesh/hero.jpg": "/states/uttar-pradesh/hero.jpeg",
};

export const PLACES: Place[] = raw.map((p) => ({
  ...p,
  heroImage: FILE_NAMES[p.heroImage] ?? p.heroImage,
  thumbnail: FILE_NAMES[p.thumbnail] ?? p.thumbnail,
}));

const UT_SLUGS = [
  "andaman-and-nicobar-islands",
  "chandigarh",
  "dadra-and-nagar-haveli-and-daman-and-diu",
  "delhi",
  "jammu-and-kashmir",
  "lakshadweep",
  "puducherry",
  "ladakh",
];

const byName = new Map(PLACES.map((p) => [p.name.toLowerCase(), p]));
const bySlug = new Map(PLACES.map((p) => [p.slug, p]));

export const getPlace = (slug: string) => bySlug.get(slug);
export const UNION_TERRITORIES = UT_SLUGS.map((s) => bySlug.get(s)!);
export const STATES = PLACES.filter((p) => !UT_SLUGS.includes(p.slug)).sort((a, b) => a.name.localeCompare(b.name));

/** The first state named in text like "Odisha, West Bengal, Jharkhand". */
export function placeIn(text = ""): Place | undefined {
  for (const part of text.split(/[,/&]| and /)) {
    const hit = byName.get(part.trim().toLowerCase());
    if (hit) return hit;
  }
  return byName.get(text.trim().toLowerCase());
}
