"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import type { Kind } from "./Catalogue";
import { ArrowIcon } from "./icons";

/** Goes back to the list as it was left: same page, same search, same filter. */
export function BackLink({ kind, children }: { kind: Kind; children: ReactNode }) {
  const router = useRouter();
  return (
    <Link
      href={`/${kind}`}
      className="inline-flex items-center gap-2 py-2 font-semibold"
      onClick={(e) => {
        const saved = sessionStorage.getItem(`list:${kind}`);
        if (!saved || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        router.push(`/${kind}${saved}`);
      }}
    >
      <ArrowIcon size={18} className="rotate-180" />
      <span className="thread">{children}</span>
    </Link>
  );
}
