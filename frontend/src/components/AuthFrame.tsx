import type { ReactNode } from "react";
import atlas from "@/data/atlas.json";

/** Sign-in pages: a patchwork of all 36 cloths beside a plain form. */
export function AuthFrame({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="grid lg:min-h-[calc(100svh-var(--nav)-var(--strip))] lg:grid-cols-[1.15fr_1fr]">
      <div className="grid grid-cols-12 lg:grid-cols-6" aria-hidden="true">
        {atlas.map((p, i) => (
          <span key={p.slug} className={`cloth-${p.slug} relative min-h-8 outline-2 -outline-offset-4 outline-dashed outline-chuna/70 [--weave:.62] lg:[--weave:1.05] ${i >= 24 ? "max-lg:hidden" : ""}`} />
        ))}
      </div>
      <div className="grid content-center px-[var(--gutter)] py-14 lg:px-[clamp(3rem,6vw,7rem)]">
        <div className="w-full max-w-[27rem]">
          <h1 className="title-lg">{title}</h1>
          <p className="lede mt-4 text-ash">{intro}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
