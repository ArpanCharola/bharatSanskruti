import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogue, CatalogueFirstPage } from "@/components/Catalogue";
import { ListHero } from "@/components/ListHero";
import { traditionCard } from "@/lib/cards";
import { getTraditions } from "@/lib/data";
import { placeIn } from "@/lib/places";

export const metadata: Metadata = { title: "Indian Traditions" };

export default async function Page() {
  const cards = (await getTraditions()).map(traditionCard);
  const options = [...new Set(cards.flatMap((c) => c.tags))].filter((t) => placeIn(t)).sort();
  const list = { kind: "traditions", cards, options, allLabel: "States and UTs" } as const;

  return (
    <>
      <ListHero title="Indian Traditions" dye="bg-rani text-chuna" cloth="traditions" />
      <Suspense fallback={<CatalogueFirstPage {...list} />}>
        <Catalogue {...list} />
      </Suspense>
    </>
  );
}
