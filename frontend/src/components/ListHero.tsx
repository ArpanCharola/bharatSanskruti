import type { ReactNode } from "react";

/** The top of a section: one solid dye, and a length of the section's cloth seen up close. */
export function ListHero({ title, dye, cloth, children }: { title: string; dye: string; cloth: string; children?: ReactNode }) {
  return (
    <header className={`on-dye relative overflow-clip ${dye}`}>
      <div className={`cloth-${cloth} absolute inset-y-0 right-0 w-[34%] [--weave:5] max-md:hidden`} aria-hidden="true" />
      <div className={`cloth-${cloth} h-24 [--weave:3] md:hidden`} aria-hidden="true" />
      <div className="wrap relative py-14 md:w-[66%] md:py-24 lg:py-26">
        <h1 className="title-xl">{title}</h1>
        {children}
      </div>
    </header>
  );
}
