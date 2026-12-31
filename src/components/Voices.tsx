import { StarIcon, ChatIcon } from "@/components/Icons";
import { designs } from "@/lib/catalogue";
import { shownReviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { SectionHead } from "./SectionHead";
import { Loop } from "./Loop";

/** Customers' words, each on its own bookmark. Shows nothing until there is something to show. */
export function Voices() {
  if (shownReviews.length === 0) return null;
  const real = shownReviews.filter((r) => !r.sample);
  const average = real.reduce((n, r) => n + r.stars, 0) / real.length;
  return (
    <section className="bg-silk py-12 md:py-24">
      <div className="wrap">
      <SectionHead title="What people write back" text={real.length ? `${average.toFixed(1)} out of 5, from ${real.length} ${real.length === 1 ? "review" : "reviews"}.` : undefined} />

      </div>

      {/* The padding leaves room for the pins above and the shadows below */}
      <Loop label="Reviews" className="mt-10 pt-3 pb-10">
        {shownReviews.map((r, n) => {
          const colour = designs[(n * 2) % designs.length].silk;
          return (
            <div key={n} className="relative h-full pt-8">
              {/* Tassel cord through the hole at the top of the bookmark */}
              <span aria-hidden="true" className="absolute top-0 left-1/2 z-10 h-14 w-0.5 -translate-x-1/2 bg-gold" />
              <span aria-hidden="true" className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-gold" />
              <figure style={{ borderTopColor: colour }} className="flex h-full min-h-80 flex-col rounded-t-3xl border border-t-[3.5rem] border-gold/60 bg-night px-6 pt-5 pb-8 text-center shadow-[0_22px_36px_-26px_rgb(58_10_22/0.6)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-1.25rem),0_100%)]">
                <p role="img" aria-label={`${r.stars} out of 5 stars`} className="flex justify-center gap-0.5 text-zari">
                  {[1, 2, 3, 4, 5].map((s) => <StarIcon key={s} className={`size-4 ${s <= r.stars ? "fill-current" : ""}`} />)}
                </p>
                <blockquote className="mt-4">{r.text}</blockquote>
                <figcaption className="mt-auto pt-5">
                  <span className="block font-semibold">{r.name}</span>
                  <span className="block text-sm text-muted">{r.about}</span>
                </figcaption>
              </figure>
              {/* The punched hole */}
              <span aria-hidden="true" className="absolute top-12 left-1/2 size-3 -translate-x-1/2 rounded-full bg-night ring-2 ring-gold" />
            </div>
          );
        })}
      </Loop>

      <div className="wrap text-center">
        <a href={whatsappLink(`Hi ${site.name}, here is my review:\n\n`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold"><ChatIcon />Send your review</a>
      </div>
    </section>
  );
}
