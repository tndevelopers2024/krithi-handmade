import Link from "next/link";
import { rupees, type Product } from "@/lib/catalogue";
import { AddButton } from "./AddButton";
import { ProductImage } from "./ProductImage";
import { QuickViewButton } from "./QuickView";

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-y-10 md:grid-cols-3 md:gap-x-7">
      {items.map((p) => (
        <li key={p.slug} className="flex flex-col">
          <div className="relative">
            <Link href={`/product/${p.slug}`} tabIndex={-1} aria-hidden="true" className="block">
              <ProductImage product={p} className="aspect-4/5" />
            </Link>
            <QuickViewButton design={p.design.slug} piece={p.type.slug} name={p.name} />
          </div>
          <Link href={`/product/${p.slug}`} className="group block">
            <h3 className="mt-3 text-base group-hover:text-zari sm:mt-4 sm:text-xl">{p.name}</h3>
          </Link>
          <div className="mt-auto flex items-center justify-between gap-2">
            <p className="font-price text-lg">{rupees(p.price)}</p>
            <AddButton slugs={[p.slug]} name={p.name} />
          </div>
        </li>
      ))}
    </ul>
  );
}
