// Copies the records in ../backend/routes into src/data as JSON.
// The site reads the live API first; these files are what it shows while the API is asleep or down.
// Reads files only: it never calls the API or its /seed routes. Run with `npm run content`.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");
const slugFestival = (name: string) => slug(name).replace(/[^a-z0-9-]/g, "");

function records(file: string, createSlug: (n: string) => string) {
  const src = readFileSync(new URL(`../backend/routes/${file}`, root), "utf8");
  const start = src.indexOf("= [", src.indexOf("/seed")) + 2;
  let depth = 0;
  let quote = "";
  let i = start;
  for (; i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = "";
    } else if (ch === "/" && src[i + 1] === "/") {
      while (src[i] !== "\n") i++;
    } else if (`"'\``.includes(ch)) quote = ch;
    else if (ch === "[") depth++;
    else if (ch === "]" && --depth === 0) break;
  }
  return new Function("createSlug", `return ${src.slice(start, i + 1)}`)(createSlug) as Record<string, string>[];
}

const sizes: Record<string, [number, number]> = {};
async function measure(path: string) {
  if (!path || sizes[path]) return;
  try {
    const m = await sharp(new URL(`public${encodeURI(path)}`, root).pathname.replace(/%20/g, " ")).metadata();
    sizes[path] = [m.autoOrient.width, m.autoOrient.height];
  } catch {
    console.warn("missing image", path);
  }
}

for (const [file, out, fn] of [
  ["heritageRoutes.js", "heritages", slug],
  ["festivalRoutes.js", "festivals", slugFestival],
  ["tRoutes.js", "traditions", slug],
] as const) {
  const rows = records(file, fn);
  writeFileSync(new URL(`src/data/${out}.json`, root), JSON.stringify(rows, null, 1) + "\n");
  await Promise.all(rows.map((r) => measure(r.media)));
  console.log(out, rows.length);
}

const states = JSON.parse(readFileSync(new URL("src/data/states.json", root), "utf8"));
for (const s of states) for (const p of [s.heroImage, s.thumbnail, ...s.mustVisit.map((m: { image: string }) => m.image)]) await measure(p);
const atlas = JSON.parse(readFileSync(new URL("src/data/atlas.json", root), "utf8"));
for (const p of atlas) await measure(p.cover);
for (const dir of ["culture", "site"]) {
  for (const file of readdirSync(new URL(`public/${dir}/`, root))) if (/\.(jpe?g|png|webp)$/i.test(file)) await measure(`/${dir}/${file}`);
}
// Saved as .jpeg, though states.json says .jpg (see src/lib/places.ts).
for (const p of ["/states/tamil-nadu/thumb.jpeg", "/states/uttar-pradesh/hero.jpeg"]) await measure(p);
writeFileSync(new URL("src/data/image-sizes.json", root), JSON.stringify(sizes) + "\n");
console.log("sizes", Object.keys(sizes).length);
