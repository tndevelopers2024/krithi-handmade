import Link from "next/link";
import { BuyCards } from "@/components/BuyCards";
import { Faq } from "@/components/Faq";
import { Sprig } from "@/components/Flowers";
import { WhyPaper } from "@/components/WhyPaper";
import { HowToOrder } from "@/components/HowToOrder";
import { Making } from "@/components/Making";
import { Marquee } from "@/components/Marquee";
import { PhotoRail } from "@/components/PhotoRail";
import { PriceList } from "@/components/PriceList";
import { ProductImage } from "@/components/ProductImage";
import { SectionHead } from "@/components/SectionHead";
import { SetExplorer } from "@/components/SetExplorer";
import { ShelfPicker } from "@/components/ShelfPicker";
import { Voices } from "@/components/Voices";
import { designs, productBySlug } from "@/lib/catalogue";

const moments = [
  { when: "A day you want to remember", what: "Journal", photo: "paisley-maroon-journal" },
  { when: "Halfway through a novel", what: "Bookmark", photo: "lamps-gold-bookmark" },
  { when: "The list before the wedding", what: "Notepad", photo: "flower-pink-notepad" },
  { when: "A thank you for the host", what: "Note card", photo: "flower-maroon-card" },
  { when: "Moi for the couple", what: "Envelope", photo: "checks-green-envelope" },
  { when: "A week with too much in it", what: "Desk planner", photo: "paisley-black-planner" },
];

export default function Home() {
  return (
    <>
      <ShelfPicker />
      <Marquee />

      <section id="inside" className="wrap relative py-12 md:py-24">
        <Sprig at="tl" />
        <SectionHead title="What's in a set" text="Tap a piece to see it up close." />
        <SetExplorer />
      </section>

      <Making />

      <div className="sandal relative overflow-hidden">
      <Sprig at="tl" /><Sprig at="tr" />
      <section className="wrap py-12 md:py-24">
        <SectionHead title="Small things for ordinary days" text="On your desk, in your bag, inside a gift." />
        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:gap-6 lg:grid-cols-3">
          {moments.map((m) => {
            const p = productBySlug(m.photo)!;
            return (
              <li key={m.when}>
                <Link href={`/shop/${p.type.slug}`} className="group relative block h-full overflow-hidden rounded-xl border border-gold/60 bg-night">
                  <ProductImage product={p} className="aspect-4/5" />
                  <span className="block px-3 py-2.5 md:absolute md:inset-x-0 md:bottom-0 md:bg-linear-to-t md:from-night md:via-night/90 md:to-transparent md:px-6 md:pt-16 md:pb-6">
                    <span className="block font-display text-base leading-tight md:text-2xl">{m.when}</span>
                    <span className="mt-1 block text-sm text-zari md:text-base">{m.what}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      </div>

      <WhyPaper />

      <PhotoRail />

      <section className="relative overflow-hidden bg-silk py-12 md:py-24">
        <Sprig at="tl" /><Sprig at="tr" />
        <div className="wrap">
          <SectionHead title="Two ways to start" />
          <BuyCards />
        </div>
      </section>


      <div className="sandal">
      <section className="wrap py-12 md:py-24">
        <span id="ordering" />
        <SectionHead title="How ordering works" />
        <div className="mt-8"><HowToOrder /></div>
      </section>
      </div>

      <section id="prices" className="bg-silk py-12 md:py-24">
        <div className="wrap max-w-4xl">
          <SectionHead title="Price list" text="The same price in every design. Delivery is extra." />
          <PriceList />
        </div>
      </section>

      <section className="wrap py-12 md:py-24">
        <SectionHead title="All ten designs" />
        <ul className="mt-12 grid text-center grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-5">
          {designs.map((d) => (
            <li key={d.slug}>
              <Link href={`/design/${d.slug}`} className="group block">
                <ProductImage product={productBySlug(`${d.slug}-journal`)!} sizes="(min-width: 640px) 20vw, 50vw" className="aspect-4/5" />
                <h3 className="mt-3 text-lg group-hover:text-zari">{d.name}</h3>
                <p className="text-muted first-letter:uppercase">{d.colour}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Voices />

      <div className="sandal">
      <section className="wrap relative max-w-4xl py-12 md:py-24">
        <Sprig at="tr" />
        <span id="faq" />
        <SectionHead title="Before you order" />
        <Faq />
      </section>
      </div>


      <section className="wrap relative py-12 text-center md:py-24">
        <Sprig at="tl" /><Sprig at="tr" />
        <h2 className="title">Which design is yours?</h2>
        <Link href="/shop" className="btn btn-gold mt-7">Shop all designs</Link>
      </section>
    </>
  );
}
