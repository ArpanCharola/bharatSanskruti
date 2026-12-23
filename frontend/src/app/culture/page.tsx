import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ListHero } from "@/components/ListHero";
import { Photo } from "@/components/Photo";
import cultureData from "@/data/cultureData";
import { sizeOf } from "@/lib/photo";

const TITLE = "Culture of India";
const INTRO = "A vibrant odyssey through the timeless traditions, diverse landscapes, and rich spiritual tapestry of India.";
export const metadata: Metadata = { title: TITLE, description: INTRO };

function Head({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`wrap grid items-end gap-x-14 gap-y-5 lg:grid-cols-2 ${className}`}>
      <h2 className="title-lg">{title}</h2>
      <p className="lede max-w-[46ch] lg:pb-2">{children}</p>
    </div>
  );
}

export default function Page() {
  const { featured, festivals, cuisine, artsAndCrafts, spiritualHeritage, historicalSites, epics } = cultureData;

  return (
    <>
      <ListHero title={TITLE} dye="bg-mor text-chuna" cloth="culture">
        <p className="lede mt-7 max-w-[38ch]">{INTRO}</p>
      </ListHero>

      {/* Featured */}
      <section>
        <div className="drift relative h-[62svh] overflow-clip lg:h-[88svh]">
          <div className="absolute inset-x-0 -inset-y-[9%]">
            <Photo src={featured.image} alt={featured.title} sizes="100vw" eager />
          </div>
        </div>
        <div className="cloth-maharashtra pinked-b h-9" aria-hidden="true" />
        <Head title={featured.title} className="py-16 lg:py-24">{featured.description}</Head>
      </section>

      {/* Festivals: hung on a string */}
      <section className="overflow-x-clip py-16 lg:py-24">
        <Head title="Festivals & Celebrations">
          From the colorful streets of Holi to the radiant lights of Diwali, India’s festivals are a reflection of its spiritual and community life.
        </Head>
        <ul className="wrap mt-14 grid gap-x-[clamp(1.2rem,4vw,4rem)] gap-y-14 sm:grid-cols-3">
          {festivals.map((f, i) => (
            <li key={f.name} className="toran-row relative">
              <div className="bunting">
                <span className="strings" aria-hidden="true" />
                <div className={`scallop-b cloth-${["festivals", "traditions", "west-bengal"][i]} px-3 pb-10 pt-3`}>
                  <div className="relative aspect-[4/5]">
                    <Photo src={f.image} alt={f.name} sizes="(min-width: 640px) 30vw, 90vw" />
                  </div>
                </div>
                <h3 className="title-md mt-5">{f.name}</h3>
                <p className="mt-2 max-w-[36ch] text-lg text-ash">{f.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Cuisine: three plates laid out on a leaf-bright cloth */}
      <section className="mt-10 overflow-x-clip bg-haldi py-20 lg:py-28">
        <Head title="Cuisine of India">
          A culinary journey through a land of diverse flavors, spices, and regional specialties that tell a unique story.
        </Head>
        <ul className="wrap mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:mt-20">
          {cuisine.map((c, i) => (
            <li key={c.name} className={i === 1 ? "md:mt-20" : ""}>
              <div className="relative aspect-square rounded-full border-2 border-dashed border-kajal p-3 lg:p-4">
                <div className="relative h-full overflow-hidden rounded-full">
                  <Photo src={c.image} alt={c.name} sizes="(min-width: 768px) 30vw, 90vw" />
                </div>
              </div>
              <h3 className="title-md mt-7 text-center">{c.name}</h3>
              <p className="mx-auto mt-2 max-w-[34ch] text-center text-lg">{c.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Arts and crafts: lengths of cloth of different drops */}
      <section className="py-20 lg:py-32">
        <Head title="Arts & Crafts">
          Explore the intricate world of traditional Indian craftsmanship, from ancient pottery to vibrant Madhubani paintings.
        </Head>
        <ul className="wrap mt-14 grid items-start gap-x-6 gap-y-14 md:grid-cols-[1.5fr_1fr_1.1fr]">
          {artsAndCrafts.map((c, i) => (
            <li key={c.name} className="swatch">
              <div className={`pic ${["aspect-[4/3]", "aspect-[3/4]", "aspect-square"][i]}`}>
                <Photo src={c.image} alt={c.name} sizes="(min-width: 768px) 40vw, 92vw" />
              </div>
              <div className={`pinked-b h-24 cloth-${["andhra-pradesh", "bihar", "telangana"][i]}`} aria-hidden="true" />
              <h3 className="title-md mt-5">{c.name}</h3>
              <p className="mt-2 max-w-[38ch] text-lg text-ash">{c.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Spiritual heritage: three arches */}
      <section className="bg-aasmani py-20 lg:pb-0 lg:pt-28">
        <Head title="Spiritual Heritage">
          Discover the deep-rooted spiritual traditions and philosophies that have shaped India’s culture and way of life for millennia.
        </Head>
        <ul className="wrap mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-3">
          {spiritualHeritage.map((s) => (
            <li key={s.name} className="flex flex-col">
              <h3 className="title-md">{s.name}</h3>
              <p className="mb-8 mt-2 max-w-[34ch] text-lg">{s.description}</p>
              <div className="relative mt-auto aspect-[3/4] max-h-[34rem] overflow-hidden rounded-t-full border-[10px] border-b-0 border-chuna">
                <Photo src={s.image} alt={s.name} sizes="(min-width: 640px) 30vw, 90vw" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Historical sites: three horizons */}
      <section className="py-20 lg:py-32">
        <Head title="Historical Sites & Architecture">
          Journey through time and explore the architectural marvels that stand as silent witnesses to India’s rich and complex history.
        </Head>
        <ul className="mt-14 space-y-14 lg:mt-20 lg:space-y-24">
          {historicalSites.map((s, i) => (
            <li key={s.name} className={`flex flex-col gap-x-12 gap-y-5 lg:items-end ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
              <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-[21/10] lg:w-[68%]">
                <Photo src={s.image} alt={s.name} sizes="(min-width: 1024px) 68vw, 100vw" />
              </div>
              <div className={`px-[var(--gutter)] lg:w-[32%] lg:pb-3 ${i % 2 ? "lg:pr-0" : "lg:pl-0"}`}>
                <h3 className="text-[clamp(2rem,3.4vw,3.2rem)]">{s.name}</h3>
                <p className="mt-3 max-w-[32ch] text-lg text-ash">{s.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Epics: two scrolls */}
      <section className="on-dye bg-jamun py-20 text-chuna lg:py-28">
        <Head title="Cultural Epics">
          Unravel the timeless tales of valor, morality, and human spirit found in the great epics that continue to inspire millions.
        </Head>
        <ul className="wrap mt-14 grid gap-x-12 gap-y-16 lg:mt-20 lg:grid-cols-2">
          {epics.map((e, i) => {
            const [w, h] = sizeOf(e.image);
            return (
              <li key={e.name} className="flex flex-col">
                <div className={`mat grow cloth-${["festivals", "risk"][i]}`}>
                  <figure className="w-full" style={{ maxWidth: Math.round(w * 1.15) }}>
                    <Image src={e.image} alt={e.name} width={w} height={h} quality={72} sizes={`min(86vw, ${Math.round(w * 1.15)}px)`} />
                  </figure>
                </div>
                <h3 className="mt-7 text-[clamp(2rem,3.4vw,3.2rem)]">{e.name}</h3>
                <p className="lede mt-3 max-w-[40ch]">{e.description}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
