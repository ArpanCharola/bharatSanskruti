"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** A silent background film. The still shows at once; the film loads after the page, and not at all on slow or saving connections. */
export function ClothVideo({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || net?.saveData || /2g|3g/.test(net?.effectiveType ?? "")) return;
    const play = () => {
      el.src = src;
      el.play().then(() => (el.style.opacity = "1"), () => {});
    };
    if (document.readyState === "complete") play();
    else window.addEventListener("load", play, { once: true });
    // Out of sight, the film rests.
    const seen = new IntersectionObserver(([e]) => {
      if (!el.src) return;
      if (e.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    seen.observe(el);
    return () => {
      window.removeEventListener("load", play);
      seen.disconnect();
    };
  }, [src]);

  return (
    <>
      <Image src={poster} alt="" fill preload quality={72} sizes="100vw" className="object-cover" />
      <video ref={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000" />
    </>
  );
}
