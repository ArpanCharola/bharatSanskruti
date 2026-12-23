import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Swatches, type Kind } from "@/components/Catalogue";
import { ArrowIcon } from "@/components/icons";
import { Rich } from "@/components/Rich";
import { StatePatch } from "@/components/StatePatch";
import { festivalCard, heritageCard, traditionCard } from "@/lib/cards";
import { getFestivals, getHeritages, getTraditions } from "@/lib/data";
import { sizeOf } from "@/lib/photo";
import { getPlace, placeIn, PLACES } from "@/lib/places";
import type { Card } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => PLACES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = getPlace((await params).slug);
  return place ? { title: place.name, description: place.culture.replaceAll("**", ""), openGraph: { images: place.heroImage } } : {};
}

export default async function Page({ params }: Props) {
  const place = getPlace((await params).slug);
  if (!place) notFound();
  const [w, h] = sizeOf(place.heroImage);

  const facts = [
    ["Capital", place.capital],
    ["Region", place.region],
    ["Languages", place.languages.join(", ")],
    ["Best Time to Visit", place.bestTime],
  ];
  const lists: [string, string[]][] = [["Heritage", place.heritage], ["Nature", place.nature], ["Cuisine", place.cuisine]];

  return (
    <>
      {/* The state, cut from its own cloth */}
      <section className="wrap grid items-center gap-x-10 gap-y-6 pb-14 pt-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:pb-20 lg:pt-14">
        <div>
          <h1 className={place.name.length > 22 ? "title-lg" : "title-xl"}>{place.name}</h1>
          <p className="mt-5 font-display text-[clamp(1.35rem,2.2vw,2rem)] leading-snug text-ash">{place.tagline}</p>
        </div>
        <StatePatch slug={place.slug} className="patch-in mx-auto max-h-[46svh] w-full max-w-[34rem]" />
      </section>

      <div className={`mat cloth-${place.slug}`}>
        <figure className="w-full" style={{ maxWidth: `min(${Math.round(w * 1.2)}px, calc(82svh * ${(w / h).toFixed(3)}))` }}>
          <Image src={place.heroImage} alt={place.name} width={w} height={h} preload quality={72} sizes={`min(90vw, ${Math.round(w * 1.2)}px)`} />
        </figure>
      </div>

      <section className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-[1fr_2fr] lg:py-28">
        <h2 className="title-lg">Quick Info</h2>
        <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-ash">{label}</dt>
              <dd className="title-md mt-1 font-display font-medium"><Rich>{value}</Rich></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-dye bg-kajal text-chuna">
        <div className={`cloth-${place.slug} pinked-b h-10`} aria-hidden="true" />
        <div className="wrap py-20 lg:py-28">
          <h2 className="title-lg">Highlights</h2>
          <p className="mt-8 max-w-[34ch] font-display text-[clamp(1.6rem,3.2vw,2.9rem)] leading-[1.22]"><Rich>{place.culture}</Rich></p>
          <div className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-3">
            {lists.map(([title, items]) => (
              <div key={title}>
                <h3 className="text-xl text-haldi">{title}</h3>
                <ul className="mt-3 text-[clamp(1.3rem,1.8vw,1.65rem)] leading-snug">
                  {items.map((t) => (
                    <li key={t} className="border-b-2 border-dashed border-chuna/40 py-3"><Rich>{t}</Rich></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-32">
        <h2 className="title-lg max-w-[12ch]">Must Visit Destinations</h2>
        <ul className="mt-12 space-y-16 lg:mt-20 lg:space-y-28">
          {place.mustVisit.map((m, i) => {
            const [mw, mh] = sizeOf(m.image);
            return (
              <li key={m.name} className={`grid items-center gap-x-14 gap-y-6 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className={`mat cloth-${place.slug} !p-[clamp(1.1rem,3vw,2.6rem)] ![--weave:1.2]`}>
                  <figure className="w-full !p-0" style={{ maxWidth: Math.round(mw * 1.25) }}>
                    <Image src={m.image} alt={m.name} width={mw} height={mh} quality={72} sizes={`min(88vw, ${Math.min(Math.round(mw * 1.25), 760)}px)`} />
                  </figure>
                </div>
                <div>
                  <h3 className="text-[clamp(2rem,3.6vw,3.3rem)]">{m.name}</h3>
                  <p className="lede mt-4 max-w-[38ch] text-ash"><Rich>{m.description}</Rich></p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Suspense>
        <Shelves slug={place.slug} />
      </Suspense>

      <div className={`cloth-${place.slug} grid place-items-center px-6 py-16 [--weave:1.7] lg:py-24`}>
        <span className="bg-chuna p-3">
          <a href={place.tourismLink} target="_blank" rel="noopener noreferrer" className="label-btn btn-rani">
            Visit Official Tourism Site
          </a>
        </span>
      </div>
    </>
  );
}

/** What the site holds for this state: its monuments, traditions and festivals. */
async function Shelves({ slug }: { slug: string }) {
  const [heritages, traditions, festivals] = await Promise.all([getHeritages(), getTraditions(), getFestivals()]);
  const name = getPlace(slug)!.name;
  const shelves: { kind: Kind; title: string; cards: Card[]; more: string }[] = [
    { kind: "heritages", title: "Heritage", cards: heritages.filter((h) => placeIn(h.stateOrUT)?.slug === slug).map(heritageCard), more: `/heritages?in=${encodeURIComponent(name)}` },
    { kind: "traditions", title: "Traditions", cards: traditions.filter((t) => t.origin.split(/,\s*/).includes(name)).map(traditionCard), more: `/traditions?in=${encodeURIComponent(name)}` },
    { kind: "festivals", title: "Festivals", cards: festivals.filter((f) => f.origin === name).map(festivalCard), more: `/festivals?q=${encodeURIComponent(name)}` },
  ];

  return shelves.filter((s) => s.cards.length > 0).map((s) => (
    <section key={s.kind} className="wrap pb-20 lg:pb-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="title-lg">{s.title}</h2>
        {s.cards.length > 4 && (
          <Link href={s.more} className="inline-flex items-center gap-2 text-lg font-semibold text-rani">
            <span className="thread">Explore</span> <ArrowIcon size={18} />
          </Link>
        )}
      </div>
      <Swatches cards={s.cards.slice(0, 4)} base={`/${s.kind}`} />
    </section>
  ));
}
