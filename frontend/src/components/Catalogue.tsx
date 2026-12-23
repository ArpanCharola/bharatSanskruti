"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition, type ReactNode } from "react";
import type { Card } from "@/lib/types";
import { ArrowIcon } from "./icons";
import { Photo } from "./Photo";

export type Kind = "heritages" | "festivals" | "traditions";
type Props = {
  kind: Kind;
  cards: Card[];
  /** What the filter offers: state names, or seasons. */
  options: string[];
  allLabel: string;
  chips?: boolean;
};

const PER_PAGE: Record<Kind, number> = { heritages: 24, festivals: 18, traditions: 20 };
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function Catalogue(props: Props) {
  const params = useSearchParams();
  return <Shelf {...props} q={params.get("q") ?? ""} inside={params.get("in") ?? ""} page={Number(params.get("page")) || 1} />;
}

/** The first page, drawn on the server while the address is being read. */
export function CatalogueFirstPage(props: Props) {
  return <Shelf {...props} q="" inside="" page={1} />;
}

function Shelf({ kind, cards, options, allLabel, chips = false, q, inside, page }: Props & { q: string; inside: string; page: number }) {
  const router = useRouter();
  const [text, setText] = useState(q);
  const [pending, start] = useTransition();
  const top = useRef<HTMLDivElement>(null);

  const found = useMemo(() => {
    const words = plain(q).split(/\s+/).filter(Boolean);
    return cards.filter((c) => {
      if (inside && !c.tags.includes(inside)) return false;
      if (!words.length) return true;
      const hay = plain(`${c.name} ${c.place} ${c.meta} ${c.text}`);
      return words.every((w) => hay.includes(w));
    });
  }, [cards, q, inside]);

  const pages = Math.max(1, Math.ceil(found.length / PER_PAGE[kind]));
  const at = Math.min(Math.max(1, Math.floor(page)), pages);
  const shown = found.slice((at - 1) * PER_PAGE[kind], at * PER_PAGE[kind]);

  const address = (next: { q?: string; in?: string; page?: number }) => {
    const p = new URLSearchParams();
    const all = { q, in: inside, page: 1, ...next };
    if (all.q) p.set("q", all.q);
    if (all.in) p.set("in", all.in);
    if (all.page > 1) p.set("page", String(all.page));
    const s = p.toString();
    return `/${kind}${s ? `?${s}` : ""}`;
  };

  // Typing filters the list after a short pause, without filling the back button.
  useEffect(() => {
    if (text.trim() === q) return;
    const t = setTimeout(() => start(() => router.replace(address({ q: text.trim() }), { scroll: false })), 220);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  // "Back to ..." on a detail page returns to this exact view.
  useEffect(() => {
    sessionStorage.setItem(`list:${kind}`, location.pathname === `/${kind}` ? location.search : "");
  }, [kind, q, inside, at]);

  const toTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    top.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className="wrap pb-24 pt-8 lg:pb-32">
      <div ref={top} className="flex scroll-mt-28 flex-wrap items-center gap-x-8 gap-y-4 pb-10 lg:pb-14" role="search">
        <label className="w-full sm:w-80">
          <span className="sr-only">Search</span>
          <input className="field" type="search" placeholder="Search" value={text} onChange={(e) => setText(e.target.value)} enterKeyHint="search" />
        </label>
        {chips ? (
          <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label={allLabel}>
            {["", ...options].map((o) => (
              <Link key={o} href={address({ in: o })} replace scroll={false} aria-current={inside === o ? "true" : undefined} className="py-2 text-lg font-medium aria-[current]:text-rani">
                <span className="thread-quiet">{o || allLabel}</span>
              </Link>
            ))}
          </div>
        ) : (
          <label className="w-full sm:w-80">
            <span className="sr-only">{allLabel}</span>
            <select className="field" value={inside} onChange={(e) => start(() => router.replace(address({ in: e.target.value }), { scroll: false }))}>
              <option value="">{allLabel}</option>
              {options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        )}
        <p className="tabular-nums text-ash sm:ml-auto" aria-live="polite">
          {found.length} of {cards.length}
        </p>
      </div>

      <div className={pending ? "opacity-60 transition-opacity delay-150" : undefined}>
        {shown.length ? <Layout kind={kind} cards={shown} /> : <p className="title-md py-20 font-display">Nothing found.</p>}
      </div>

      {pages > 1 && (
        <nav className="mt-16 flex items-center justify-center gap-6 lg:mt-24" aria-label="Pages">
          <Turn href={address({ page: at - 1 })} off={at === 1} onTurn={toTop}>Prev</Turn>
          <span className="min-w-20 text-center text-xl font-semibold tabular-nums">{at} of {pages}</span>
          <Turn href={address({ page: at + 1 })} off={at === pages} onTurn={toTop}>Next</Turn>
        </nav>
      )}
    </div>
  );
}

function Turn({ href, off, onTurn, children }: { href: string; off: boolean; onTurn: () => void; children: ReactNode }) {
  if (off) return <span className="label-btn btn-bare opacity-35" aria-disabled="true">{children}</span>;
  return <Link href={href} scroll={false} onClick={onTurn} className="label-btn">{children}</Link>;
}

function Layout({ kind, cards }: { kind: Kind; cards: Card[] }) {
  if (kind === "festivals") return <Toran cards={cards} />;
  if (kind === "traditions") return <Mosaic cards={cards} />;
  return <Swatches cards={cards} />;
}

function More() {
  return (
    <span className="mt-4 inline-flex items-center gap-2 whitespace-nowrap font-semibold text-rani">
      <span className="thread">Learn More</span>
      <ArrowIcon size={17} />
    </span>
  );
}

/** Heritage sites, pinned up like samples in a cloth merchant's book. */
export function Swatches({ cards, base = "/heritages" }: { cards: Card[]; base?: string }) {
  return (
    <ul className="grid gap-x-[clamp(1.1rem,2.2vw,2.2rem)] gap-y-14 min-[30rem]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {cards.map((c, i) => (
        <li key={c.slug}>
          <Link href={`${base}/${c.slug}`} className="swatch h-full">
            <span className="pic block aspect-[4/3]">
              <Photo src={c.media} alt={c.name} eager={i < 4} move={`photo${base.replace("/", "-")}-${c.slug}`} sizes="(min-width: 1280px) 23vw, (min-width: 768px) 30vw, (min-width: 480px) 45vw, 92vw" />
            </span>
            <span className={`edge pinked-b cloth-${c.cloth}`} aria-hidden="true" />
            <span className="flex grow flex-col items-start pt-4">
              <span className="font-display text-[1.45rem] font-medium leading-tight">{c.name}</span>
              <span className="mt-1.5 leading-snug text-ash">
                {c.place}
                {c.meta && <span className="block">{c.meta}</span>}
              </span>
              <span className="mt-3 line-clamp-3">{c.text}</span>
              <More />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Festivals, strung on a line the way a toran hangs over a door. */
function Toran({ cards }: { cards: Card[] }) {
  return (
    <ul className="grid gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <li key={c.slug} className="toran-row relative px-[clamp(.55rem,1.3vw,1.4rem)] max-sm:px-0">
          <Link href={`/festivals/${c.slug}`} className="bunting group block">
            <span className="strings" aria-hidden="true" />
            <span className={`scallop-b relative block cloth-${c.cloth} px-3 pb-10 pt-3`}>
              <span className="relative block aspect-[5/4] overflow-hidden bg-gulabi">
                <Photo src={c.media} alt={c.name} eager={i < 3} move={`photo-festivals-${c.slug}`} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="transition-[scale] duration-700 group-hover:scale-105" />
              </span>
            </span>
            <span className="block pt-5">
              <span className="title-md block font-display font-medium">{c.name}</span>
              <span className="mt-1.5 block text-ash">{c.place}, {c.meta}</span>
              <span className="mt-3 block max-w-[38ch]">{c.text}</span>
              <More />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Traditions as a patchwork. A photo only gets a big patch when its file is big enough. */
function Mosaic({ cards }: { cards: Card[] }) {
  return (
    <ul className="mosaic grid grid-flow-dense grid-cols-1 gap-x-5 gap-y-10 min-[30rem]:grid-cols-2 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
      {cards.map((c, i) => {
        const big = c.wide >= 1000;
        return (
          <li key={c.slug} className={big ? "min-[30rem]:col-span-2 lg:row-span-2" : ""}>
            <Link href={`/traditions/${c.slug}`} className="swatch h-full">
              <span className={`pic block ${big ? "aspect-[4/3] lg:aspect-auto lg:min-h-[26rem] lg:grow" : "aspect-square"}`}>
                <Photo src={c.media} alt={c.name} eager={i < 4} move={`photo-traditions-${c.slug}`} sizes={big ? "(min-width: 1024px) 47vw, 92vw" : "(min-width: 1024px) 23vw, (min-width: 480px) 45vw, 92vw"} />
              </span>
              <span className={`edge pinked-b cloth-${c.cloth}`} aria-hidden="true" />
              <span className="flex flex-col items-start pt-4">
                <span className={`first-letter:uppercase font-display font-medium leading-tight ${big ? "title-md" : "text-[1.45rem]"}`}>{c.name}</span>
                <span className="mt-1.5 leading-snug text-ash">{c.meta}, {c.place}</span>
                <span className="mt-3 max-w-[46ch]">{c.text}</span>
                <More />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
