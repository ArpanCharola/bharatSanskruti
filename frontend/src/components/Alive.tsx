"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const HELLO_MS = 2600;

/** Sews its picture together when it scrolls into view, rests when it is out of view, and waves when pointed at or tapped. */
export function Alive({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const box = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [hello, setHello] = useState(false);

  // Classes are set by hand here, so that without JavaScript the finished picture simply shows.
  useEffect(() => {
    const el = box.current!;
    if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("unsewn");
    const watch = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("resting", !entry.isIntersecting);
        if (entry.intersectionRatio >= 0.3 && el.classList.contains("unsewn")) el.classList.replace("unsewn", "sewn-in");
      },
      { threshold: [0, 0.3] },
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  const wave = () => {
    clearTimeout(timer.current);
    setHello(true);
    timer.current = setTimeout(() => setHello(false), HELLO_MS);
  };

  return (
    <button ref={box} type="button" aria-label={label} data-hello={hello || undefined} onPointerEnter={wave} onClick={wave} className={`alive ${className}`}>
      {children}
    </button>
  );
}
