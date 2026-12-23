import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogue, CatalogueFirstPage } from "@/components/Catalogue";
import { ListHero } from "@/components/ListHero";
import { festivalCard } from "@/lib/cards";
import { getFestivals } from "@/lib/data";

export const metadata: Metadata = { title: "Festivals of India" };

export default async function Page() {
  const cards = (await getFestivals()).map(festivalCard);
  const options = ["Winter", "Spring", "Summer", "Monsoon", "Autumn"];
  const list = { kind: "festivals", cards, options, allLabel: "Time of Year", chips: true } as const;

  return (
    <>
      <ListHero title="Festivals of India" dye="bg-haldi text-kajal" cloth="festivals" />
      <Suspense fallback={<CatalogueFirstPage {...list} />}>
        <Catalogue {...list} />
      </Suspense>
    </>
  );
}
