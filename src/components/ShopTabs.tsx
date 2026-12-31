"use client";
import Link from "next/link";
import { types } from "@/lib/catalogue";

export function ShopTabs({ current }: { current?: string }) {
  const tabs = [{ href: "/shop", name: "All designs", on: !current }, ...types.map((t) => ({ href: `/shop/${t.slug}`, name: t.name, on: t.slug === current }))];
  // Bring the chosen filter into the line when it starts off to the side
  const show = (el: HTMLAnchorElement | null) => {
    const row = el?.parentElement;
    if (!el || !row) return;
    const left = el.offsetLeft - row.offsetLeft;
    // Centre it, only if it does not already show in full
    if (left + el.offsetWidth > row.clientWidth) row.scrollLeft = left - (row.clientWidth - el.offsetWidth) / 2;
  };
  return (
    <nav aria-label="Shop by piece" className="-mx-5 mt-6 mb-8 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:mt-8 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0">
      {tabs.map((t) => <Link key={t.href} ref={t.on ? show : undefined} href={t.href} aria-current={t.on ? "page" : undefined} className={`flex min-h-11 shrink-0 items-center rounded-full px-4 font-semibold whitespace-nowrap ${t.on ? "bg-maroon text-night" : "text-muted hover:bg-silk hover:text-rice"}`}>{t.name}</Link>)}
    </nav>
  );
}
