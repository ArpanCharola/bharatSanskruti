// src/components/ScrollToTop.jsx
// Resets scroll position to the top whenever the route changes.
// Without this, react-router preserves the previous page's scroll offset,
// making new pages appear to "start from the bottom".
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? "auto" : "instant",
    });
  }, [pathname]);

  return null;
}
