import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Entry, Story } from "@/components/Entry";
import { festivalCard } from "@/lib/cards";
import { getFestivals } from "@/lib/data";
import { placeIn } from "@/lib/places";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getFestivals()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug);
  const it = (await getFestivals()).find((f) => f.slug === slug);
  return it ? { title: it.name, description: it.description.slice(0, 160), openGraph: { images: it.media } } : {};
}

export default async function Page({ params }: Props) {
  const slug = decodeURIComponent((await params).slug);
  const all = await getFestivals();
  const it = all.find((f) => f.slug === slug);
  if (!it) notFound();
  const at = placeIn(it.origin);
  const near = at ? all.filter((f) => f.origin === it.origin && f !== it).slice(0, 4) : [];

  return (
    <Entry
      kind="festivals"
      slug={slug}
      name={it.name}
      media={it.media ?? ""}
      cloth={at?.slug ?? "festivals"}
      back="Back to Festivals"
      link={it.learnMoreLink}
      facts={[
        ["Origin", at ? <Link key="o" href={`/states/${at.slug}`} className="thread">{it.origin}</Link> : it.origin],
        ["Type", it.type],
        ["Date", it.date],
        ["Time of Year", it.timeOfYear],
      ]}
      related={at && { title: at.name, href: `/states/${at.slug}`, cards: near.map(festivalCard) }}
    >
      <Story text={it.ritualContext} />
      <Story text={it.description} />
    </Entry>
  );
}
