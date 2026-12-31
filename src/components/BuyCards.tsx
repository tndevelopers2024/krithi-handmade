"use client";
import Image from "next/image";
import { useState } from "react";
import { addToBasket, MAX } from "@/lib/basket";
import { designName, designs, rupees, setPhoto, setPrice, types } from "@/lib/catalogue";
import { openQuickView } from "@/lib/panels";
import { Gallery, Slider } from "./Slider";
import { BagIcon, EyeIcon, MinusIcon, PlusIcon } from "@/components/Icons";

function BuyCard({ full, start }: { full: boolean; start: number }) {
  const [i, setI] = useState(start);
  const [shot, setShot] = useState(0);
  const [qty, setCount] = useState(1);
  const d = designs[i];
  const journal = types[0];
  const slugs = (full ? types : [journal]).map((t) => `${d.slug}-${t.slug}`);
  const piece = (slug: string) => `/products/${d.slug}-${slug}.jpg`;
  const photos = full
    ? [{ src: setPhoto(d), name: "full set" }, ...types.map((t) => ({ src: piece(t.slug), name: t.one }))]
    : [{ src: piece("journal"), name: "journal" }, { src: setPhoto(d), name: "journal with its set" }];
  const step = "grid size-11 place-items-center rounded-full border border-zari/60 text-xl hover:border-zari disabled:cursor-default disabled:opacity-40";
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-zari/50 bg-night">
      <Gallery key={d.slug} label={`Photos of the ${full ? "set" : "journal"}, swipe for more`} index={shot} onIndex={setShot} className="aspect-square">
        {/* The whole photo is shown; a soft copy fills whatever space its shape leaves */}
        {photos.map((p) => (
          <div key={p.name} className="relative size-full">
            <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="scale-110 object-cover blur-2xl" />
            <Image src={p.src} alt={`${designName(d)}, ${p.name}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
          </div>
        ))}
      </Gallery>
      <Slider label="Choose a photo" slide="w-14!" gap={8} edge={24} className="pt-3 pb-1">
        {photos.map((p, n) => (
          <button key={p.name} type="button" aria-label={`Show the ${p.name}`} aria-pressed={n === shot} onClick={() => setShot(n)} className={`relative block size-14 overflow-hidden rounded-md border-2 ${n === shot ? "border-zari" : "border-transparent hover:border-rice/40"}`}>
            <Image src={p.src} alt="" fill sizes="56px" className="object-cover" />
          </button>
        ))}
      </Slider>
      <div className="flex flex-1 flex-col p-6 pt-4 sm:px-8 sm:pb-8">
        <h3 className="text-2xl">{full ? "The full set" : "Just the journal"}</h3>
        <p className="mt-2 font-price text-2xl">{rupees(full ? setPrice : journal.price)}</p>
        <p className="mt-3 text-muted">{full ? "Journal, bookmark, notepad, note card, envelope and desk planner, all in one design." : journal.summary}</p>
        <p aria-live="polite" className="mt-6 font-semibold">{designName(d)}</p>
        <div role="group" aria-label={`Design for the ${full ? "set" : "journal"}`} className="mt-2 flex flex-wrap gap-1">
          {designs.map((s, n) => (
            <button key={s.slug} type="button" aria-label={designName(s)} aria-pressed={n === i} onClick={() => setI(n)} className="grid size-11 place-items-center">
              <span style={{ backgroundColor: s.silk }} className={`size-9 border-2 ${n === i ? "border-zari" : "border-rice/40"}`} />
            </button>
          ))}
        </div>
        <details className="group mt-5 border-y border-zari/30">
          <summary className="flex min-h-12 list-none items-center justify-between font-semibold hover:text-zari [&::-webkit-details-marker]:hidden">
            {full ? "Everything in the set" : "About the journal"}
            <span aria-hidden="true" className="text-2xl text-zari group-open:rotate-45 motion-safe:transition-transform">+</span>
          </summary>
          <ul className="list-disc space-y-1 pb-4 pl-5 marker:text-zari">
            {full
              ? types.map((t) => <li key={t.slug} className="first-letter:uppercase">{t.one}, {rupees(t.price)}</li>)
              : [...journal.details, d.line].map((x) => <li key={x}>{x}</li>)}
          </ul>
        </details>
        <button type="button" onClick={() => openQuickView({ design: d.slug, piece: full ? "set" : "journal" })} className="link mt-2 flex min-h-11 items-center gap-1.5 self-start"><EyeIcon />Full details and photos</button>
        <div className="mt-auto pt-3">
          <div role="group" aria-label={full ? "Number of sets" : "Number of journals"} className="flex items-center gap-2">
            <span className="mr-2 font-semibold">{full ? "Sets" : "Journals"}</span>
            <button type="button" aria-label="One fewer" disabled={qty === 1} onClick={() => setCount(qty - 1)} className={step}><MinusIcon /></button>
            <span aria-live="polite" className="w-8 text-center tabular-nums">{qty}</span>
            <button type="button" aria-label="One more" disabled={qty === MAX} onClick={() => setCount(qty + 1)} className={step}><PlusIcon /></button>
          </div>
          <button type="button" onClick={() => addToBasket(slugs, qty)} className="btn btn-gold mt-4 w-full"><BagIcon />{full ? "Add the full set" : "Add the journal"}</button>
        </div>
      </div>
    </article>
  );
}

export function BuyCards() {
  return <div className="mt-12 grid gap-7 lg:grid-cols-2"><BuyCard full start={2} /><BuyCard full={false} start={4} /></div>;
}
