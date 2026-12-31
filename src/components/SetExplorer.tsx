"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { designBySlug, rupees, setPhoto, setPrice, types } from "@/lib/catalogue";
import { Slider } from "./Slider";

const design = designBySlug("yali-purple")!;

export function SetExplorer() {
  const [pick, setPick] = useState("all");
  const type = types.find((t) => t.slug === pick);
  const view = type
    ? { title: type.name, text: type.summary, points: [...type.details], price: `${rupees(type.price)} each`, href: `/shop/${type.slug}`, link: `See ${type.name.toLowerCase()} in all ten designs`, photo: `/products/${design.slug}-${type.slug}.jpg` }
    : { title: "The full set", text: "One design carried across six pieces, from the desk to the gift envelope.", points: types.map((t) => t.name), price: `${rupees(setPrice)} for all six`, href: `/design/${design.slug}`, link: "See this set", photo: setPhoto(design) };
  return (
    <div className="mt-12 rounded-2xl border border-zari/50 bg-silk p-3 sm:p-6">
      <Slider label="Pieces in the set" slide="w-[5.25rem]! sm:w-[calc((100%-4.5rem)/7)]!" gap={12}>
        {[{ slug: "all", name: "Everything" }, ...types].map((t) => (
          <button key={t.slug} type="button" aria-pressed={pick === t.slug} onClick={() => setPick(t.slug)}
            className={`w-full rounded-lg border-2 p-1 text-sm leading-tight font-semibold sm:text-base ${pick === t.slug ? "border-zari bg-night" : "border-transparent hover:border-rice/40"}`}>
            <span className="relative mb-1.5 block aspect-square overflow-hidden rounded-md">
              <Image src={t.slug === "all" ? setPhoto(design) : `/products/${design.slug}-${t.slug}.jpg`} alt="" fill sizes="150px" className="object-cover" />
            </span>
            {t.name}
          </button>
        ))}
      </Slider>
      <div className="mt-6 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-xl">
          {/* The whole photo is shown; a soft copy fills whatever space its shape leaves */}
          <Image src={view.photo} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="scale-110 object-cover blur-2xl" />
          <Image key={view.photo} src={view.photo} alt={`${view.title}, yali and lotus design`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
        </div>
        <div aria-live="polite" className="px-2 pb-3">
          <h3 className="text-2xl sm:text-3xl">{view.title}</h3>
          <p className="mt-3 text-base">{view.text}</p>
          <ul className="mt-5 list-disc space-y-1 pl-5 marker:text-zari">{view.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="mt-6 font-price text-2xl text-zari">{view.price}</p>
          <Link href={view.href} className="btn btn-gold mt-5">{view.link}</Link>
        </div>
      </div>
    </div>
  );
}
