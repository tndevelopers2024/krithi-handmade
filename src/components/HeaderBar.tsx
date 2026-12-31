"use client";
import { useSyncExternalStore, type ReactNode } from "react";

function subscribe(fn: () => void) {
  window.addEventListener("scroll", fn, { passive: true });
  return () => window.removeEventListener("scroll", fn);
}

/** The header's strip. Over a banner it is see-through until the page scrolls (see globals.css). */
export function HeaderBar({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 8, () => false);
  return <header data-scrolled={scrolled || undefined} className="site-header sticky top-0 z-20 border-b border-gold/40 bg-night">{children}</header>;
}
