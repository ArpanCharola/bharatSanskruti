import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Entry, Story } from "@/components/Entry";
import { traditionCard } from "@/lib/cards";
import { getTraditions } from "@/lib/data";
import { placeIn } from "@/lib/places";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getTraditions()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug);
  const it = (await getTraditions()).find((t) => t.slug === slug);
  return it ? { title: it.name, description: it.culturalContext.slice(0, 160), openGraph: { images: it.media } } : {};
}

export default async function Page({ params }: Props) {
  const slug = decodeURIComponent((await params).slug);
  const all = await getTraditions();
  const it = all.find((t) => t.slug === slug);
  if (!it) notFound();
  const at = placeIn(it.origin);
  const near = at ? all.filter((t) => t !== it && placeIn(t.origin) === at).slice(0, 4) : [];
  // A tradition recorded twice tells its story twice; keep every line that differs.
  const story = [...new Set([it, ...it.more].flatMap((t) => [t.culturalContext, t.description]))];
  const same = (key: "type" | "origin") => [...new Set([it, ...it.more].map((t) => t[key]))].join(", ");

  return (
    <Entry
      kind="traditions"
      slug={slug}
      name={it.name}
      media={it.media ?? ""}
      cloth={at?.slug ?? "traditions"}
      back="Back to Traditions"
      link={it.learnMoreLink}
      facts={[
        ["Origin", at && same("origin") === at.name ? <Link key="o" href={`/states/${at.slug}`} className="thread">{at.name}</Link> : same("origin")],
        ["Type", same("type")],
      ]}
      related={at && { title: at.name, href: `/states/${at.slug}`, cards: near.map(traditionCard) }}
    >
      {story.map((text) => <Story key={text} text={text} />)}
    </Entry>
  );
}
