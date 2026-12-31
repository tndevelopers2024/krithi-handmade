"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { addToBasket, openBasket, useBasket, type Added } from "@/lib/basket";
import { designName, productBySlug, rupees } from "@/lib/catalogue";
import { BagIcon } from "@/components/Icons";

/** Which pieces to suggest after each one, best match first. */
const MATCH: Record<string, string[]> = {
  journal: ["bookmark", "notepad"],
  bookmark: ["journal", "notepad"],
  notepad: ["bookmark", "planner"],
  card: ["envelope", "journal"],
  envelope: ["card", "bookmark"],
  planner: ["notepad", "journal"],
};

function subscribe(fn: () => void) {
  window.addEventListener("scroll", fn, { passive: true });
  window.addEventListener("resize", fn);
  return () => {
    window.removeEventListener("scroll", fn);
    window.removeEventListener("resize", fn);
  };
}

/** Past the first screen, and not yet at the footer. */
function between() {
  const footer = document.querySelector("footer");
  return window.scrollY > 560 && !(footer && footer.getBoundingClientRect().top < window.innerHeight);
}

/** Everything pinned to the bottom of the screen: the "added" bar, or else the floating order button. */
export function Dock() {
  const path = usePathname();
  const lines = useBasket();
  const scrolled = useSyncExternalStore(subscribe, between, () => false);
  const [added, setAdded] = useState<(Added & { path: string; id: number }) | null>(null);

  useEffect(() => {
    const show = (e: Event) => setAdded({ ...(e as CustomEvent<Added>).detail, path: window.location.pathname, id: e.timeStamp });
    const hide = () => setAdded(null);
    window.addEventListener("krithi:added", show);
    window.addEventListener("krithi:open-basket", hide);
    return () => {
      window.removeEventListener("krithi:added", show);
      window.removeEventListener("krithi:open-basket", hide);
    };
  }, []);

  const bar = added?.path === path ? added : null;
  const first = bar ? productBySlug(bar.slugs[0]) : undefined;
  const single = bar?.slugs.length === 1;
  const suggestion = first && single
    ? MATCH[first.type.slug].map((t) => productBySlug(`${first.design.slug}-${t}`)!).find((p) => !lines.some((l) => l.product.slug === p.slug))
    : undefined;
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.product.price * l.qty, 0);
  const fan = bar?.slugs.slice(0, 3) ?? [];
  const float = "btn btn-gold fixed right-3 bottom-3 z-30 rounded-full shadow-lg ring-2 ring-gold";

  return (
    <>
      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-end p-2 sm:p-3">
        {bar && first && (
          // Keyed so that the entrance plays again for every new addition
          <div key={bar.id} className="dock pointer-events-auto relative flex w-full max-w-80 items-stretch sm:max-w-md rounded-2xl border-2 border-gold bg-night shadow-[0_24px_50px_-18px_rgb(58_10_22/0.6)]">
            <div aria-hidden="true" style={{ backgroundColor: first.design.silk }} className="relative [--spread:0.6rem] sm:[--spread:1rem] w-14 shrink-0 rounded-l-[0.85rem] sm:w-24">
              {fan.map((slug, n) => {
                const spread = n - (fan.length - 1) / 2;
                return (
                  <span key={slug} style={{ rotate: `${spread * 13}deg`, translate: `calc(var(--spread) * ${spread}) ${Math.abs(spread) * 0.2}rem`, animationDelay: `${0.15 + n * 0.08}s` }}
                    className="fan absolute -top-2 left-1/2 -ml-4 block h-10 w-8 sm:-top-3 sm:-ml-6 sm:h-15 sm:w-12 overflow-hidden rounded-lg border-2 border-night bg-night shadow-lg">
                    <Image src={`/products/${slug}.jpg`} alt="" fill sizes="128px" className="object-cover" />
                  </span>
                );
              })}
              <span className="absolute inset-x-0 bottom-0 h-2 rounded-bl-[0.85rem] bg-gold" />
            </div>
            <button type="button" aria-label="Close" onClick={() => setAdded(null)} className="absolute top-1 right-1 grid size-8 place-items-center rounded-full text-muted hover:bg-gold/25 hover:text-rice">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m3 3 10 10M13 3 3 13" /></svg>
            </button>
            <div className="min-w-0 flex-1 px-2.5 py-1.5 sm:px-3 sm:py-2">
              <p className="pr-8 text-xs leading-snug font-semibold sm:text-sm">
                {bar.added === 0
                  ? "Your basket already has the most one order takes. Message us for more."
                  : `${bar.qty > 1 ? `${bar.qty} × ` : ""}${single ? first.name : `${designName(first.design)} set`} added`}
              </p>
              <p className="text-xs text-muted">{count} {count === 1 ? "piece" : "pieces"} so far, <span className="font-price text-base text-rice">{rupees(total)}</span></p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 sm:gap-x-4">
                <button type="button" onClick={openBasket} className="btn btn-gold btn-small whitespace-nowrap"><BagIcon />Go to basket</button>
              </div>
              {suggestion && (
                <button type="button" onClick={() => addToBasket([suggestion.slug])} className="link min-h-8 text-left text-xs">
                  Add the matching {suggestion.type.one}, {rupees(suggestion.price)}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {!bar && scrolled && (count > 0
        ? <button type="button" onClick={openBasket} className={float}><BagIcon />Order now ({count})</button>
        : !path.startsWith("/shop") && <Link href="/shop" className={float}>Shop all designs</Link>)}
    </>
  );
}
