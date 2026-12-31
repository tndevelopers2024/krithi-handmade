"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { addToBasket } from "@/lib/basket";
import { designName, designs, rupees, setPhoto, setPrice, types, type Design } from "@/lib/catalogue";
import { openQuickView } from "@/lib/panels";
import { Garland } from "./Flowers";
import { Sequins } from "./Sequins";
import { BagIcon, EyeIcon } from "@/components/Icons";

const cover = (d: Design) => ({ backgroundColor: d.silk }) as CSSProperties;
const HEIGHTS = [100, 93, 97, 90, 100, 94, 98, 91, 96, 92]; // books are never all one size
const from = Math.min(...types.map((t) => t.price));

/** The opened set: the product first, then its price and one button. No design colour in here. */
function Offer({ design: d, preload, className }: { design: Design; preload: boolean; className: string }) {
  const sizes = "(min-width: 1024px) 50vw, 100vw";
  return (
    <div className={`flex-col overflow-hidden rounded-xl bg-night shadow-[0_24px_44px_-24px_rgb(58_10_22/0.55)] ${className}`}>
      <div className="relative aspect-5/4 overflow-hidden lg:aspect-auto lg:min-h-0 lg:flex-1">
        {/* A soft copy fills the space around photos of another shape, so no piece is cut off */}
        <Image src={setPhoto(d)} alt="" fill sizes={sizes} className="scale-110 object-cover blur-2xl" />
        <Image key={d.slug} src={setPhoto(d)} alt={`The ${designName(d)} set`} fill preload={preload} sizes={sizes} className="object-contain" />
      </div>
      {/* Phones show the price card under the heading, so it is not repeated here */}
      <div className="hidden grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 px-4 py-3 lg:grid">
        <p className="text-sm leading-snug font-semibold">{designName(d)}, set of {types.length}</p>
        <button type="button" className="link flex items-center gap-1.5 justify-self-end text-sm" onClick={() => openQuickView({ design: d.slug, piece: "set" })}><EyeIcon />See the pieces</button>
        <p className="font-price text-3xl leading-tight whitespace-nowrap">{rupees(setPrice)}</p>
        <button type="button" className="btn btn-gold justify-self-end whitespace-nowrap" onClick={() => addToBasket(types.map((t) => `${d.slug}-${t.slug}`))}><BagIcon />Add to basket</button>
      </div>
    </div>
  );
}

/** Hero: ten journals stand on a shelf, and the chosen one opens into its set. */
export function ShelfPicker() {
  const [i, setI] = useState(0);
  const d = designs[i];
  return (
    <section style={{ backgroundColor: `color-mix(in srgb, ${d.silk} 11%, #fdf7ec)` }} data-hero className="under-header relative overflow-hidden transition-colors duration-500 motion-reduce:transition-none">
      <Sequins />
      <Garland className="absolute inset-x-0 top-(--header-h)" />
      <div className="wrap relative pt-18 pb-12 sm:pt-28 sm:pb-24 lg:pt-28 lg:pb-28">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <h1 className="text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.15]">Handmade stationery, in ten designs.</h1>
            <p className="mt-3">Journals, bookmarks, cards and planners. Pick a design from the shelf. <Link href="/shop" className="link whitespace-nowrap">Single pieces from {rupees(from)}</Link></p>
          </div>

          <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 rounded-xl border border-gold/70 bg-night px-4 py-3 lg:px-6 lg:py-5">
            <p aria-live="polite" className="text-sm leading-snug font-semibold">{designName(d)}, set of {types.length}</p>
            <button type="button" className="link -my-2 flex items-center gap-1.5 justify-self-end py-2 text-sm" onClick={() => openQuickView({ design: d.slug, piece: "set" })}><EyeIcon />See the pieces</button>
            <p className="font-price text-3xl leading-tight whitespace-nowrap lg:text-4xl">{rupees(setPrice)}</p>
            <button type="button" className="btn btn-gold justify-self-end whitespace-nowrap" onClick={() => addToBasket(types.map((t) => `${d.slug}-${t.slug}`))}><BagIcon />Add to basket</button>
          </div>
        </div>

        {/* Same two columns as above, so the panel sits under the heading and the shelf under the price card */}
        <div className="mt-7 grid gap-6 lg:mt-12 lg:h-(--shelf) lg:grid-cols-2 lg:gap-12 lg:[--shelf:clamp(22rem,50vh,34rem)]">
          <Offer design={d} preload={i === 0} className="flex min-h-0" />
          <div className="flex flex-col lg:min-h-0">
            <div role="group" aria-label="Pick a design" className="grid grid-cols-5 gap-x-3 gap-y-5 lg:flex lg:min-h-0 lg:flex-1 lg:items-end lg:gap-1.5 lg:px-3 lg:pt-3">
              {designs.map((s, n) => (
                <button key={s.slug} type="button" aria-label={designName(s)} aria-pressed={n === i} onClick={() => setI(n)}
                  style={{ ...cover(s), "--h": `${HEIGHTS[n]}%` } as CSSProperties}
                  className={`relative flex h-24 min-w-0 flex-col items-center justify-end gap-3 rounded-md border-y-4 border-gold bg-linear-to-r from-black/25 via-white/15 to-black/30 pb-2 text-night shadow-md transition-transform motion-reduce:transition-none lg:h-(--h) lg:flex-1 lg:rounded-t-lg lg:rounded-b-sm lg:pb-4 ${n === i ? "-translate-y-2 ring-2 ring-rice ring-offset-2 ring-offset-night" : "hover:-translate-y-1"}`}>
                  <span className="hidden font-display whitespace-nowrap [writing-mode:vertical-rl] lg:block">{s.name}</span>
                  <span className="relative aspect-square w-[min(2.5rem,80%)] shrink-0 overflow-hidden rounded-full ring-2 ring-gold">
                    <Image src={`/products/${s.slug}-journal.jpg`} alt="" fill sizes="80px" className="scale-[1.9] object-cover object-[50%_60%]" />
                  </span>
                </button>
              ))}
            </div>
            {/* The shelf */}
            <div aria-hidden="true" className="hidden h-4 rounded-sm bg-linear-to-b from-[#c99a5b] to-[#7a5326] shadow-[0_14px_18px_-10px_rgb(58_10_22/0.55)] lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
