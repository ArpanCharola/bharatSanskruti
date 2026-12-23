import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Entry, Story } from "@/components/Entry";
import { heritageCard } from "@/lib/cards";
import { getHeritages } from "@/lib/data";
import { placeIn } from "@/lib/places";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getHeritages()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug);
  const site = (await getHeritages()).find((h) => h.slug === slug);
  return site ? { title: site.name, description: site.description?.split("\n")[0].slice(0, 160), openGraph: { images: site.media } } : {};
}

export default async function Page({ params }: Props) {
  const slug = decodeURIComponent((await params).slug);
  const all = await getHeritages();
  const site = all.find((h) => h.slug === slug);
  if (!site) notFound();
  const at = placeIn(site.stateOrUT);
  const near = at ? all.filter((h) => h.stateOrUT === site.stateOrUT) : [];
  // The next four from the same state, going round, so every site leads on to others.
  const i = near.indexOf(site);
  const next = [...near.slice(i + 1), ...near.slice(0, i)].slice(0, 4);

  return (
    <Entry
      kind="heritages"
      slug={slug}
      name={site.name}
      media={site.media ?? ""}
      cloth={at?.slug ?? "heritage"}
      back="Back to Heritages"
      link={site.learnMoreLink}
      related={at && { title: at.name, href: `/states/${at.slug}`, cards: next.map(heritageCard) }}
    >
      <p className="-mt-2 text-ash">
        {site.city}
        {site.stateOrUT && <>, {at ? <Link href={`/states/${at.slug}`} className="thread text-kajal">{site.stateOrUT}</Link> : site.stateOrUT}</>}
        {site.builtIn && <span className="block">Built in {site.builtIn}</span>}
      </p>
      <Story text={site.description} />
    </Entry>
  );
}
