import type { Metadata } from "next";
import Link from "next/link";
import { ClothVideo } from "@/components/ClothVideo";
import { MapStage } from "@/components/MapStage";
import { Photo } from "@/components/Photo";
import atlas from "@/data/atlas.json";
import { sizeOf } from "@/lib/photo";

export const metadata: Metadata = { title: "Explore India’s States & UTs", description: "Diversity of Culture, Heritage, and Traditions across India" };

export default function Page() {
  return (
    <>
      <section className="on-dye relative flex min-h-[88svh] items-end overflow-clip bg-kajal text-chuna">
        <ClothVideo src="/site/states-hero.mp4" poster="/site/states-hero.jpg" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_22_58/.88),rgb(20_22_58/.2)_60%,rgb(20_22_58/.1))]" aria-hidden="true" />
        <div className="wrap relative pb-14 lg:pb-20">
          <h1 className="title-xl max-w-[12ch]">Explore India’s States & UTs</h1>
          <p className="lede mt-6 max-w-[36ch]">Diversity of Culture, Heritage, and Traditions across India</p>
        </div>
      </section>
      <div className="cloth-gujarat pinked-b h-9" aria-hidden="true" />

      <section className="wrap overflow-x-clip py-16 lg:py-24" aria-label="India Map">
        <div className="mx-auto max-w-[52rem]">
          <MapStage first="gujarat" />
        </div>
      </section>

      <Group title="States" places={atlas.filter((p) => !p.ut)} />
      <Group title="Union Territories" places={atlas.filter((p) => p.ut)} />
    </>
  );
}

function Group({ title, places }: { title: string; places: typeof atlas }) {
  return (
    <section className="wrap pb-24 lg:pb-32">
      <h2 className="title-lg mb-10 lg:mb-14">{title}</h2>
      <ul className="grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-12 min-[28rem]:grid-cols-2 lg:grid-cols-4">
        {places.map((p) => (
          <li key={p.slug}>
            <Link href={`/states/${p.slug}`} className="swatch">
              <span className="pic block aspect-[4/5]">
                <Photo src={p.cover} alt={p.name} move={`cover-${p.slug}`} sizes={sizeOf(p.cover)[0] < 700 ? "320px" : "(min-width: 1024px) 23vw, (min-width: 448px) 46vw, 92vw"} />
              </span>
              <span className={`edge pinked-b cloth-${p.slug}`} aria-hidden="true" />
              <span className="block pt-4">
                <span className="title-md block font-display font-medium">{p.name}</span>
                <span className="mt-1 block text-ash">{p.tagline}</span>
                <span className="thread mt-3 inline-block font-semibold text-rani">Explore</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
