import Link from "next/link";
import { productBySlug } from "@/lib/catalogue";
import { ProductImage } from "./ProductImage";
import { Slider } from "./Slider";

const items = ["peacock-orange-journal", "lamps-gold-bookmark", "flower-pink-envelope", "checks-green-journal", "paisley-black-planner", "yali-purple-journal", "flower-maroon-card", "peacock-violet-journal", "paisley-maroon-bookmark", "lamps-gold-journal"].map((s) => productBySlug(s)!);

export function PhotoRail() {
  return (
    <section aria-label="Photos from the collection" className="sandal py-10">
      <Slider label="Photos, swipe for more" slide="w-56! sm:w-72!" gap={16} edge={20} controls>
        {items.map((p) => (
          <Link key={p.slug} href={`/product/${p.slug}`} className="block"><ProductImage product={p} sizes="288px" className="aspect-4/5 rounded-xl" /></Link>
        ))}
      </Slider>
    </section>
  );
}
