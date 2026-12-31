"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { addToBasket } from "@/lib/basket";
import { designBySlug, designName, rupees, setPhoto, setPrice, types, type Design } from "@/lib/catalogue";
import { openQuickView, type QuickTarget } from "@/lib/panels";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Drawer } from "./Drawer";
import { Slider } from "./Slider";
import { BagIcon, ChatIcon, EyeIcon } from "@/components/Icons";

export function QuickViewButton({ design, piece, name }: QuickTarget & { name: string }) {
  return (
    <button type="button" aria-label={`Quick view of ${name}`} onClick={() => openQuickView({ design, piece })} className="absolute right-2 bottom-2 flex size-10 items-center justify-center gap-1.5 rounded-full bg-night/95 text-sm font-semibold hover:text-zari sm:h-auto sm:min-h-9 sm:w-auto sm:px-3">
      <EyeIcon />
      <span className="hidden sm:inline">Quick view</span>
    </button>
  );
}

/** Full photos and details in a side panel, without leaving the page. */
export function QuickView() {
  const ref = useRef<HTMLDialogElement>(null);
  const [target, setTarget] = useState<QuickTarget | null>(null);

  useEffect(() => {
    const open = (e: Event) => {
      setTarget((e as CustomEvent<QuickTarget>).detail);
      if (!ref.current?.open) ref.current?.showModal();
    };
    window.addEventListener("krithi:quick-view", open);
    return () => window.removeEventListener("krithi:quick-view", open);
  }, []);

  const design = target ? designBySlug(target.design) : undefined;

  return (
    <Drawer ref={ref} title={design ? designName(design) : "Details"} wide>
      {target && design && (
        <Details design={design} piece={target.piece} pick={(piece) => setTarget({ ...target, piece })} close={() => ref.current?.close()} />
      )}
    </Drawer>
  );
}

function Details({ design: d, piece, pick, close }: { design: Design; piece: string; pick: (piece: string) => void; close: () => void }) {
  const type = types.find((t) => t.slug === piece);
  const photo = (slug: string) => `/products/${d.slug}-${slug}.jpg`;
  const name = type ? `${d.name} ${type.one}, ${d.colour}` : `${designName(d)}, full set`;
  const slugs = (type ? [type] : types).map((t) => `${d.slug}-${t.slug}`);
  return (
    <>
      <Slider label="Choose a piece" slide="w-auto!" gap={8} edge={24} className="shrink-0 py-3">
        {[{ slug: "set", name: "Full set" }, ...types].map((t) => (
          <button key={t.slug} type="button" aria-pressed={t.slug === piece} onClick={() => pick(t.slug)} className={`min-h-9 rounded-full px-4 text-sm font-semibold whitespace-nowrap ${t.slug === piece ? "bg-maroon text-night" : "bg-night hover:text-zari"}`}>
            {t.name}
          </button>
        ))}
      </Slider>
      <div key={piece} className="min-h-0 flex-1 overflow-y-auto px-6 pb-6">
        {type ? (
          <div className="relative aspect-4/5 overflow-hidden rounded-xl"><Image src={photo(type.slug)} alt={name} fill sizes="(min-width: 640px) 36rem, 100vw" className="object-cover" /></div>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            <div className="relative col-span-3 aspect-square overflow-hidden rounded-xl">
              <Image src={setPhoto(d)} alt="" fill sizes="(min-width: 640px) 36rem, 100vw" className="scale-110 object-cover blur-2xl" />
              <Image src={setPhoto(d)} alt={name} fill sizes="(min-width: 640px) 36rem, 100vw" className="object-contain" />
            </div>
            {types.map((t) => (
              <button key={t.slug} type="button" aria-label={`See the ${t.one}`} onClick={() => pick(t.slug)} className="relative aspect-square overflow-hidden rounded-lg">
                <Image src={photo(t.slug)} alt="" fill sizes="12rem" className="object-cover" />
              </button>
            ))}
          </div>
        )}
        <h3 className="mt-5 text-xl">{name}</h3>
        <p className="mt-2">{type ? type.summary : "One design carried across six pieces, from the desk to the gift envelope."}</p>
        <p className="mt-2 text-muted">{d.line}</p>
        <ul className="mt-4 list-disc space-y-1 pl-5 marker:text-zari">
          {type
            ? type.details.map((x) => <li key={x}>{x}</li>)
            : types.map((t) => <li key={t.slug} className="first-letter:uppercase">{t.one}, {rupees(t.price)}</li>)}
        </ul>
        <div className="mt-3 flex flex-wrap gap-x-6">
          <Link href={type ? `/product/${d.slug}-${type.slug}` : `/design/${d.slug}`} onClick={close} className="link flex min-h-11 items-center">Open the full page</Link>
          <a href={whatsappLink(`Hi ${site.name}, I have a question about the ${name}.`)} target="_blank" rel="noopener noreferrer" className="link flex min-h-11 items-center gap-1.5"><ChatIcon />Ask on WhatsApp</a>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-rice/20 px-6 py-4">
        <p className="font-price text-2xl">{rupees(type ? type.price : setPrice)}</p>
        <button type="button" className="btn btn-gold" onClick={() => { close(); addToBasket(slugs); }}><BagIcon />{type ? "Add to basket" : "Add the full set"}</button>
      </div>
    </>
  );
}
