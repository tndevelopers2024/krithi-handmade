import Image from "next/image";
import { steps } from "@/lib/making";
import { shows } from "@/lib/site";
import { Sprig } from "./Flowers";
import { SectionHead } from "./SectionHead";

export function Making() {
  if (!shows("making")) return null;
  return (
    <section id="making" className="relative overflow-hidden bg-silk py-12 md:py-24">
      <Sprig at="tl" /><Sprig at="tr" />
      <div className="wrap">
        <SectionHead title="How it's made" />
        {/* Phones swipe through the steps; the next one peeks in from the side */}
        <ol className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="w-[72%] shrink-0 snap-start text-center sm:w-auto">
              <div className={`relative grid aspect-4/5 place-items-center overflow-hidden rounded-xl bg-night ${s.photo ? "" : "border-2 border-dashed border-zari/60"}`}>
                {s.photo
                  ? <Image src={s.photo} alt={s.title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  : <span className="px-4 text-muted">Your photo here</span>}
              </div>
              <h3 className="mt-4 text-lg sm:text-xl">{i + 1}. {s.title}</h3>
              <p className="mt-1 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
