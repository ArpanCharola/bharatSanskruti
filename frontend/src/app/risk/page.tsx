import type { Metadata } from "next";
import Link from "next/link";
import { Rangoli } from "@/components/Rangoli";
import sites from "@/data/map-sites.json";

const TITLE = "Risk Radar: Heritage at a Glance";
const INTRO = "Understanding the criteria that determine a heritage site's vulnerability.";
export const metadata: Metadata = { title: TITLE, description: INTRO };

const CRITERIA = [
  { title: "Development & Land Use", dye: "bg-haldi", span: "lg:col-span-5", text: "This criterion assesses the potential harm caused by urban expansion, large-scale public works, and other development pressures that may compromise a site's authenticity." },
  { title: "Environmental Degradation", dye: "bg-mor text-chuna", span: "lg:col-span-7", text: "We analyze the effects of climate change, pollution, invasive species, and other environmental factors that threaten the structural integrity and long-term survival of the sites." },
  { title: "Social & Economic Pressure", dye: "bg-rani text-chuna", span: "lg:col-span-7", text: "This includes the impact of mass tourism, lack of community engagement, and insufficient funding for maintenance, which can all lead to neglect and damage." },
  { title: "Natural Calamities", dye: "bg-neel text-chuna", span: "lg:col-span-5", text: "The risk posed by natural disasters such as floods, earthquakes, landslides, and storms is a crucial factor in determining a site's vulnerability." },
  { title: "Political Instability", dye: "bg-jamun text-chuna", span: "lg:col-span-6", text: "Sites located in areas of conflict or political instability may be at heightened risk of destruction, looting, or neglect." },
  { title: "Conservation Status", dye: "bg-gulabi", span: "lg:col-span-6", text: "The effectiveness of a site's current management and conservation plans is a key indicator of its long-term health and security." },
];

export default function Page() {
  return (
    <>
      <header className="on-dye relative overflow-clip bg-manjistha text-chuna">
        <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-0">
          <div className="relative z-10">
            <h1 className="title-xl">Risk Radar: Heritage at a Glance</h1>
            <p className="lede mt-7 max-w-[36ch]">{INTRO}</p>
          </div>
          <Rangoli total={sites.length} lit={sites.filter((s) => s.atRisk).length} className="mx-auto w-full max-w-[34rem] lg:-my-10 lg:w-[116%] lg:max-w-none" />
        </div>
      </header>

      <section className="wrap py-20 lg:py-28">
        <h2 className="title-lg max-w-[14ch]">Understanding the UNESCO Criteria</h2>
        <ul className="mt-12 grid gap-px bg-kajal p-px lg:mt-16 lg:grid-cols-12">
          {CRITERIA.map((c) => (
            <li key={c.title} className={`sewn relative p-[clamp(1.8rem,3.6vw,3.6rem)] ${c.dye} ${c.span}`}>
              <h3 className="text-[clamp(1.9rem,3vw,2.9rem)]">{c.title}</h3>
              <p className="lede mt-5 max-w-[44ch]">{c.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
          <p className="max-w-[46ch] text-lg text-ash">
            For more information on the official criteria, please visit the{" "}
            <a href="https://whc.unesco.org/en/criteria/" target="_blank" rel="noopener noreferrer" className="thread font-semibold text-kajal">UNESCO World Heritage Centre</a>.
          </p>
          <Link href="/risk-analytics" className="label-btn btn-rani">View Risk Analytics</Link>
        </div>
      </section>
    </>
  );
}
