import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import festivalsFile from "@/data/festivals.json";
import heritagesFile from "@/data/heritages.json";
import traditionsFile from "@/data/traditions.json";
import { API_BASE_URL } from "./api";
import type { Festival, Heritage, Tradition } from "./types";

type Kind = "heritages" | "festivals" | "traditions";

const WAKE_UP_MS = 45_000;
const QUIET_MS = 3 * 60_000;
let quietUntil = 0;

/** The live records, or null when the API is asleep, down or empty. */
async function live<T>(kind: Kind): Promise<T[] | null> {
  // A build renders 500 pages; after one failure, stop asking for a while.
  if (Date.now() < quietUntil) return null;
  try {
    const res = await fetch(`${API_BASE_URL}/api/${kind}`, { signal: AbortSignal.timeout(WAKE_UP_MS) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) throw new Error("no records");
    return rows.filter((r) => r?.slug && r?.name);
  } catch (error) {
    quietUntil = Date.now() + QUIET_MS;
    console.warn(`[api] ${kind}: ${error instanceof Error ? error.message : error}. Showing the saved copy.`);
    return null;
  }
}

async function load<T>(kind: Kind, saved: T[]): Promise<T[]> {
  const rows = await live<T>(kind);
  return rows ?? saved;
}

export async function getHeritages(): Promise<Heritage[]> {
  "use cache";
  cacheTag("heritages");
  cacheLife({ stale: 300, revalidate: 900, expire: 60 * 60 * 24 * 365 });
  return load<Heritage>("heritages", heritagesFile);
}

export async function getFestivals(): Promise<Festival[]> {
  "use cache";
  cacheTag("festivals");
  cacheLife({ stale: 300, revalidate: 900, expire: 60 * 60 * 24 * 365 });
  return load<Festival>("festivals", festivalsFile);
}

/**
 * Nine traditions are recorded twice under one address. They become one entry
 * here, and the detail page shows the text of both, so no writing is lost.
 */
export async function getTraditions(): Promise<(Tradition & { more: Tradition[] })[]> {
  "use cache";
  cacheTag("traditions");
  cacheLife({ stale: 300, revalidate: 900, expire: 60 * 60 * 24 * 365 });
  const bySlug = new Map<string, Tradition & { more: Tradition[] }>();
  for (const row of await load<Tradition>("traditions", traditionsFile)) {
    const seen = bySlug.get(row.slug);
    if (seen) seen.more.push(row);
    else bySlug.set(row.slug, { ...row, more: [] });
  }
  return [...bySlug.values()];
}
