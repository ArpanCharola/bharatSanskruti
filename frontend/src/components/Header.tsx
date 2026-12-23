"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/lib/auth";
import { isCloth } from "@/lib/cloth";

const LINKS = [
  { href: "/states", label: "States and UTs", cloth: "gujarat" },
  { href: "/heritages", label: "Heritage", cloth: "heritage" },
  { href: "/traditions", label: "Traditions", cloth: "traditions" },
  { href: "/festivals", label: "Festivals", cloth: "festivals" },
  { href: "/culture", label: "Culture", cloth: "culture" },
  { href: "/risk", label: "Risk Radar", cloth: "risk" },
  { href: "/about", label: "About", cloth: "west-bengal" },
];

/** The selvedge under the bar is woven in the cloth of the page you are on. */
function clothFor(path: string) {
  const [, section, slug] = path.split("/");
  if (section === "states") return slug && isCloth(slug) ? slug : "gujarat";
  if (section?.startsWith("risk")) return "risk";
  return LINKS.find((l) => l.href === `/${section}`)?.cloth ?? "rajasthan";
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const isHere = (href: string) => path === href || path.startsWith(`${href}/`) || (href === "/risk" && path === "/risk-analytics");

  // Close the menu when the address changes, including with the back button.
  const [shownPath, setShownPath] = useState(path);
  if (shownPath !== path) {
    setShownPath(path);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const main = document.querySelectorAll("main, footer");
    main.forEach((el) => el.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    const wide = window.matchMedia("(min-width: 1100px)");
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      main.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const account = user ? (
    <>
      <Link href="/profile" className="font-semibold">
        <span className="thread">{user.username}</span>
      </Link>
      {user.role === "admin" && (
        <Link href="/admin" className="font-semibold">
          <span className="thread">Admin Dashboard</span>
        </Link>
      )}
      <button type="button" onClick={logout} className="cursor-pointer font-semibold text-manjistha">
        <span className="thread">Logout</span>
      </button>
    </>
  ) : null;

  return (
    <header className="sticky top-0 z-50 bg-chuna" style={{ viewTransitionName: "site-header" }}>
      <div className="wrap flex h-[var(--nav)] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Bharat Sanskriti, Home">
          <Image src="/logo.png" alt="" width={44} height={44} sizes="44px" className="size-11" loading="eager" />
          <span className="font-display w-min text-[1.42rem] font-semibold leading-none">Bharat Sanskriti</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[clamp(1rem,1.75vw,1.9rem)] text-[1.04rem] min-[1100px]:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isHere(l.href) ? "page" : undefined} className="whitespace-nowrap py-2">
              <span className={`thread ${isHere(l.href) ? "![background-position:100%_100%]" : ""}`}>{l.label}</span>
            </Link>
          ))}
          {account ?? (
            <Link href="/login" className="label-btn btn-haldi !min-h-11 whitespace-nowrap !px-5 !py-2 !text-base">
              Log In / Sign Up
            </Link>
          )}
        </nav>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 grid size-12 cursor-pointer place-items-center min-[1100px]:hidden"
        >
          <svg width="30" height="22" viewBox="0 0 30 22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M1 3h28" strokeDasharray="5 2.7" className={`origin-center transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <path d="M1 11h28" strokeDasharray="5 2.7" className={`transition-opacity ${open ? "opacity-0" : ""}`} />
            <path d="M1 19h28" strokeDasharray="5 2.7" className={`origin-center transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </svg>
        </button>
      </div>
      <div className={`cloth-${clothFor(path)} h-[var(--strip)] [--weave:.55]`} aria-hidden="true" />

      <div
        id="menu"
        ref={panel}
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100dvh-var(--nav)-var(--strip))] overflow-y-auto overscroll-contain bg-chuna min-[1100px]:hidden"
      >
        <nav aria-label="Main" className="flex min-h-full flex-col">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={isHere(l.href) ? "page" : undefined} className="flex flex-1 items-stretch gap-5 pr-6">
              <span className={`cloth-${l.cloth} w-14 shrink-0 [--weave:.8]`} aria-hidden="true" />
              <span className="flex min-h-14 items-center font-display text-[1.7rem] font-medium leading-none">{l.label}</span>
            </Link>
          ))}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 px-6 py-6 pr-24 text-lg">
            {account ?? (
              <Link href="/login" onClick={() => setOpen(false)} className="label-btn btn-haldi">
                Log In / Sign Up
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
