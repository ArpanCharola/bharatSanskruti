import type { Metadata } from "next";
import Link from "next/link";
import { RiskMap } from "@/components/RiskMap";
import atlas from "@/data/atlas.json";

const TITLE = "Heritage Risk Analytics";
const INTRO = "Visualizing data to understand the status and distribution of India's heritage sites.";
export const metadata: Metadata = { title: TITLE, description: INTRO };

// The figures printed on the two charts this page used to show (public/analytics).
const SAFE = 82.7;
const AT_RISK = 17.3;
const COUNTS: [number, string[]][] = [
  [12, ["Andhra Pradesh"]],
  [11, ["Punjab", "Maharashtra"]],
  [10, ["Telangana", "Himachal Pradesh", "Madhya Pradesh", "Gujarat", "Rajasthan", "Sikkim", "Bihar", "Jharkhand", "Uttar Pradesh", "Uttarakhand", "Karnataka", "Kerala"]],
  [9, ["West Bengal", "Odisha", "Haryana", "Chhattisgarh", "Goa"]],
  [8, ["Tamil Nadu"]],
  [6, ["Ladakh"]],
  [5, ["Andaman and Nicobar Islands", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep", "Manipur", "Mizoram", "Nagaland", "Assam", "Puducherry", "Tripura", "Arunachal Pradesh", "Delhi", "Jammu and Kashmir"]],
  [4, ["Chandigarh"]],
];
const SLUG = Object.fromEntries(atlas.map((p) => [p.name, p.slug]));

export default function Page() {
  return (
    <>
      <header className="on-dye bg-manjistha text-chuna">
        <div className="wrap py-16 lg:py-24">
          <h1 className="title-xl max-w-[11ch]">{TITLE}</h1>
          <p className="lede mt-7 max-w-[44ch]">{INTRO}</p>
        </div>
        <div className="cloth-risk h-9 [--weave:.9]" aria-hidden="true" />
      </header>

      <section className="wrap py-20 lg:py-28">
        <h2 className="title-lg mb-12 lg:mb-16">Heritage Site Locations</h2>
        <RiskMap />
      </section>

      <section className="wrap pb-20 lg:pb-28">
        <h2 className="title-lg">Key Insights</h2>

        <figure className="mt-14">
          <h3 className="title-md">Distribution of Heritage Sites by Risk Status</h3>
          <div className="mt-8 flex h-[clamp(9rem,22vw,17rem)] gap-1" aria-hidden="true">
            <div className="sewn relative bg-neel" style={{ width: `${SAFE}%` }} />
            <div className="sewn relative bg-rani" style={{ width: `${AT_RISK}%` }} />
          </div>
          <div className="mt-4 flex justify-between gap-6">
            <p><span className="title-lg block font-display font-medium text-neel">{SAFE}%</span><span className="text-xl">Safe</span></p>
            <p className="text-right"><span className="title-lg block font-display font-medium text-rani">{AT_RISK}%</span><span className="text-xl">At Risk</span></p>
          </div>
          <figcaption className="lede mt-8 max-w-[62ch] text-ash">
            This chart provides a clear overview of the proportion of sites that are categorized as &lsquo;Safe&rsquo; versus &lsquo;At Risk&rsquo; based on the provided data.
          </figcaption>
        </figure>

        <figure className="mt-24">
          <h3 className="title-md">Number of Sites by State / Union Territory</h3>
          <ul className="mt-8 grid gap-x-16 gap-y-2.5 lg:grid-cols-2 lg:[grid-auto-flow:column] lg:[grid-template-rows:repeat(18,auto)]">
            {COUNTS.flatMap(([n, names]) => names.map((name) => (
              <li key={name} className="grid grid-cols-[minmax(0,10.5rem)_1fr] items-center gap-4 sm:grid-cols-[13rem_1fr]">
                <Link href={`/states/${SLUG[name]}`} className="text-right leading-tight"><span className="thread-quiet">{name}</span></Link>
                <span className="flex items-center gap-3">
                  <span className={`cloth-${SLUG[name]} h-7 ring-1 ring-kajal/25 [--weave:.7]`} style={{ width: `calc((100% - 2.2rem) * ${n / 12})` }} aria-hidden="true" />
                  <span className="font-semibold tabular-nums">{n}</span>
                </span>
              </li>
            )))}
          </ul>
          <figcaption className="lede mt-10 max-w-[62ch] text-ash">
            This bar chart visualizes the geographical spread of heritage sites, highlighting regions with a higher concentration of historical landmarks.
          </figcaption>
        </figure>

        <Link href="/risk" className="label-btn mt-16">Back to Criteria</Link>
      </section>
    </>
  );
}
