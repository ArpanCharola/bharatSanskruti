import Link from "next/link";
import Image from "next/image";
import { Suspense, ViewTransition, type ReactNode } from "react";
import { sizeOf } from "@/lib/photo";
import type { Card } from "@/lib/types";
import { BackLink } from "./BackLink";
import { Swatches, type Kind } from "./Catalogue";
import { ArrowIcon } from "./icons";

type Props = {
  kind: Kind;
  slug: string;
  name: string;
  media: string;
  cloth: string;
  back: string;
  link?: string;
  linkLabel?: string;
  facts?: [string, ReactNode][];
  related?: { title: string; href: string; cards: Card[] };
  children: ReactNode;
};

/** One heritage site, festival or tradition: its photo framed on the cloth of its state, its story beside it. */
export function Entry({ kind, slug, name, media, cloth, back, link, linkLabel = "Learn more", facts = [], related, children }: Props) {
  const [w, h] = sizeOf(media);
  // At most a quarter larger than the file, so small photos stay sharp on their cloth.
  const show = Math.round(Math.min(w * 1.25, 1200));

  return (
    <>
      <article className="lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
        <div className={`mat cloth-${cloth} lg:items-start lg:min-h-[calc(100svh-var(--nav)-var(--strip))]`}>
          <div className="w-full lg:sticky lg:top-[calc(var(--nav)+3rem)]" style={{ maxWidth: `min(${show}px, calc(72svh * ${(w / h).toFixed(3)}))` }}>
            {media && (
              <figure>
                <ViewTransition name={`photo-${kind}-${slug}`} share="photo-move" default="none">
                  <Image src={media} alt={name} width={w} height={h} preload quality={72} sizes={`(min-width: 1024px) min(46vw, ${show}px), min(86vw, ${show}px)`} />
                </ViewTransition>
              </figure>
            )}
          </div>
        </div>
        <div className="px-[var(--gutter)] pb-20 pt-6 lg:px-[clamp(2.5rem,5vw,5.5rem)] lg:pt-10">
          <BackLink kind={kind}>{back}</BackLink>
          <h1 className="mt-8 text-[clamp(2.5rem,5vw,4.6rem)] first-letter:uppercase lg:mt-12">{name}</h1>
          {facts.length > 0 && (
            <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-ash">{label}</dt>
                  <dd className="text-xl font-medium leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="seam mt-9 text-kajal/60" aria-hidden="true" />
          <div className="lede mt-8 max-w-[62ch] space-y-5">{children}</div>
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="label-btn btn-rani mt-10">
              {linkLabel}
            </a>
          )}
        </div>
      </article>
      {/* Its own boundary keeps the story above in the first paint. */}
      <Suspense>
        {related && related.cards.length > 0 && (
          <section className="wrap py-20 lg:py-28">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="title-lg">{related.title}</h2>
              <Link href={related.href} className="inline-flex items-center gap-2 text-lg font-semibold text-rani">
                <span className="thread">Explore</span> <ArrowIcon size={18} />
              </Link>
            </div>
            <Swatches cards={related.cards} base={`/${kind}`} />
          </section>
        )}
      </Suspense>
    </>
  );
}

/** Descriptions are plain text; lines starting with a dash are a list. */
export function Story({ text = "" }: { text?: string }) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const blocks: (string | string[])[] = [];
  for (const line of lines) {
    const item = /^[-•]\s+(.*)/.exec(line)?.[1];
    const last = blocks.at(-1);
    if (item === undefined) blocks.push(line);
    else if (Array.isArray(last)) last.push(item);
    else blocks.push([item]);
  }
  return blocks.map((b, i) =>
    Array.isArray(b) ? (
      <ul key={i} className="space-y-2.5">
        {b.map((t) => (
          <li key={t} className="relative pl-7 before:absolute before:left-0 before:top-[.55em] before:size-2.5 before:rotate-45 before:bg-rani">{t}</li>
        ))}
      </ul>
    ) : (
      <p key={i}>{b}</p>
    ),
  );
}
