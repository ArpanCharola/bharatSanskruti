import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowIcon } from "@/components/icons";
import { MapStage } from "@/components/MapStage";
import { Rangoli } from "@/components/Rangoli";
import atlas from "@/data/atlas.json";
import sites from "@/data/map-sites.json";

const SARIS = [
  { href: "/heritages", title: "Heritage", desc: "Architectural marvels and historical treasures that tell the story of India.", dye: "bg-neel text-chuna", cloth: "heritage", drop: "lg:mt-0" },
  { href: "/traditions", title: "Traditions", desc: "Age-old customs, art forms, and practices passed down for generations.", dye: "bg-rani text-chuna", cloth: "traditions", drop: "lg:mt-0" },
  { href: "/festivals", title: "Festivals", desc: "Colorful celebrations uniting communities across the nation.", dye: "bg-haldi text-kajal", cloth: "festivals", drop: "lg:mt-0" },
];

export default function Home() {
  const states = atlas.filter((p) => !p.ut);
  const uts = atlas.filter((p) => p.ut);

  return (
    <>
      {/* Hero */}
      <section className="wrap grid items-center gap-x-6 gap-y-8 overflow-x-clip pb-14 pt-10 lg:min-h-[calc(100svh-var(--nav)-var(--strip))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:pb-10 lg:pt-6">
        <div className="relative z-10 lg:-mr-24">
          <h1 className="title-xl lg:!text-[clamp(4rem,7vw,7.2rem)]">
            Discover the Soul of <span className="text-rani">India</span>
          </h1>
          <p className="lede mt-7 max-w-[34rem] text-ash">
            Journey through timeless monuments, vibrant traditions, and soulful festivals that have shaped one of the world’s oldest civilizations. From the Himalayas to Kanyakumari, explore the cultural heartbeat of a nation.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/heritages" className="label-btn btn-rani">Explore Heritage</Link>
            <Link href="/about" className="label-btn btn-bare">Learn More</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[min(46rem,calc((100svh-var(--nav)-3.5rem)*.87))] max-lg:max-w-[36rem]">
          <MapStage sewing eager />
        </div>
      </section>

      {/* Quick stats: every stitch is a site, every patch a state */}
      <section className="wrap py-16 lg:py-24" aria-label="Bharat Sanskriti">
        <dl className="space-y-12 lg:space-y-16">
          <div className="grid items-center gap-x-10 gap-y-4 lg:grid-cols-[17rem_1fr]">
            <div className="flex flex-col-reverse">
              <dt className="text-xl">Heritage Sites</dt>
              <dd className="title-lg tabular-nums">250+</dd>
            </div>
            <dd aria-hidden="true">
              <svg viewBox="0 0 1000 86" className="w-full" fill="none" strokeWidth="5">
                {["#23307E", "#D6196B", "#F5B301"].map((c, row) => (
                  <path
                    key={c}
                    className="draw"
                    d={`M0 ${13 + row * 30}H1000`}
                    stroke={c}
                    pathLength={92}
                    strokeDasharray=".62 .38"
                    strokeLinecap="butt"
                  />
                ))}
              </svg>
            </dd>
          </div>
          {[
            { n: "28", label: "States", list: states },
            { n: "8", label: "Union Territories", list: uts },
          ].map((row) => (
            <div key={row.label} className="grid items-center gap-x-10 gap-y-4 lg:grid-cols-[17rem_1fr]">
              <div className="flex flex-col-reverse">
                <dt className="text-xl">{row.label}</dt>
                <dd className="title-lg tabular-nums">{row.n}</dd>
              </div>
              <dd className="grid grid-cols-7 gap-1.5 sm:grid-cols-14 sm:gap-2">
                {row.list.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/states/${p.slug}`}
                    aria-label={p.name}
                    title={p.name}
                    className={`cloth-${p.slug} aspect-square ring-1 ring-kajal/20 transition-transform duration-300 [--weave:.8] hover:z-10 hover:scale-125 focus-visible:z-10`}
                  />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Cultural pillars: three saris hung out on a line */}
      <section className="overflow-x-clip pb-10 pt-12 lg:pb-24">
        <h2 className="title-lg wrap">Our Cultural Pillars</h2>
        <div className="relative mt-14">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-kajal" aria-hidden="true" />
          <div className="wrap grid gap-x-[clamp(1rem,2.6vw,2.6rem)] gap-y-10 md:grid-cols-3">
            {SARIS.map((s) => (
              <Link key={s.href} href={s.href} className={`sari hang group on-dye ${s.dye}`}>
                <span className="absolute -top-1 left-[12%] h-5 w-2 bg-kajal" aria-hidden="true" />
                <span className="absolute -top-1 right-[12%] h-5 w-2 bg-kajal" aria-hidden="true" />
                <span className={`cloth-${s.cloth} h-7 [--weave:.8]`} aria-hidden="true" />
                <span className="block grow px-[clamp(1.2rem,2.2vw,2.2rem)] pb-10 pt-12">
                  <span className="title-lg block font-display font-medium leading-none tracking-[-0.015em]">{s.title}</span>
                  <span className="lede mt-5 block max-w-[24ch]">{s.desc}</span>
                </span>
                <span className={`fall pinked-b cloth-${s.cloth} ![--t:24px]`} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* A glimpse into India */}
      <section className="pt-16 lg:pt-20">
        <h2 className="title-lg wrap max-w-[11ch]">A Glimpse into India</h2>
        <div className="wrap mt-10 grid gap-y-14 lg:grid-cols-12 lg:gap-x-8">
          <Link href="/traditions" className="swatch rise lg:col-span-7 lg:row-start-1">
            <span className="pic block aspect-[3/2]">
              <Image src="/site/Traditional-Kathakali-dance.jpg" alt="Kathakali Dance" fill sizes="(min-width: 1024px) 56vw, 92vw" quality={72} className="object-cover" />
            </span>
            <span className="edge pinked-b cloth-kerala" aria-hidden="true" />
            <span className="block pt-5">
              <span className="title-md block font-display font-medium">Living Traditions</span>
              <span className="mt-2 block max-w-[42ch] text-lg text-ash">Witness the vibrancy of Kathakali — a classical dance form of Kerala.</span>
            </span>
          </Link>
          <Link href="/heritages" className="swatch rise lg:col-span-4 lg:col-start-9 lg:mt-52">
            <span className="pic block aspect-[4/3]">
              <Image src="/site/Taj-Mahal.jpg" alt="Taj Mahal" fill sizes="(min-width: 1024px) 31vw, 92vw" quality={72} className="object-cover" />
            </span>
            <span className="edge pinked-b cloth-uttar-pradesh" aria-hidden="true" />
            <span className="block pt-5">
              <span className="title-md block font-display font-medium">Heritage Wonders</span>
              <span className="mt-2 block text-lg text-ash">Explore marvels like the Taj Mahal — a UNESCO site and symbol of eternal love.</span>
            </span>
          </Link>
        </div>
        <Link href="/festivals" className="on-dye group relative mt-20 flex min-h-[78svh] items-end overflow-clip bg-kajal text-chuna lg:mt-28">
          <span className="drift absolute inset-x-0 -inset-y-[9%] block">
            <Image src="/site/diwali.jpeg" alt="Diwali Festival" fill sizes="100vw" quality={72} className="object-cover" />
          </span>
          <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_22_58/.92),rgb(20_22_58/.25)_55%,transparent)]" aria-hidden="true" />
          <span className="wrap relative block pb-14 lg:pb-20">
            <span className="title-xl block font-display font-medium">Festive Spirit</span>
            <span className="lede mt-5 flex max-w-[46ch] items-end gap-6">
              <span>Experience Diwali — the festival of lights, symbolizing the triumph of good over evil.</span>
              <span className="shrink-0 pb-1 transition-transform duration-500 group-hover:translate-x-3"><ArrowIcon size={34} /></span>
            </span>
          </span>
        </Link>
      </section>

      {/* Risk radar */}
      <section className="on-dye relative overflow-clip bg-manjistha text-chuna">
        <div className="wrap grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-10">
          <div className="relative z-10">
            <h2 className="title-xl">Risk Radar</h2>
            <p className="lede mt-6 max-w-[34ch]">Our Risk Radar highlights threats to heritage & traditions, helping preserve culture for the future.</p>
            <Link href="/risk" className="label-btn btn-haldi mt-9">Learn More</Link>
          </div>
          <Rangoli total={sites.length} lit={sites.filter((s) => s.atRisk).length} className="mx-auto w-full max-w-[40rem] lg:-my-16 lg:w-[118%] lg:max-w-none" style={{ "--ring": "#fff" } as CSSProperties} />
        </div>
      </section>
    </>
  );
}
