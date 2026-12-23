import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogue, CatalogueFirstPage } from "@/components/Catalogue";
import { ListHero } from "@/components/ListHero";
import { heritageCard } from "@/lib/cards";
import { getHeritages } from "@/lib/data";

export const metadata: Metadata = { title: "Indian Heritage Sites" };

export default async function Page() {
  const cards = (await getHeritages()).map(heritageCard);
  const options = [...new Set(cards.flatMap((c) => c.tags))].sort();
  const list = { kind: "heritages", cards, options, allLabel: "States and UTs" } as const;

  return (
    <>
      <ListHero title="Indian Heritage Sites" dye="bg-neel text-chuna" cloth="heritage" />
      <Suspense fallback={<CatalogueFirstPage {...list} />}>
        <Catalogue {...list} />
      </Suspense>
    </>
  );
}
