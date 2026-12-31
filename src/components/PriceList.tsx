import Link from "next/link";
import { designs, products, rupees, setPrice, types } from "@/lib/catalogue";

const facts = [
  [String(designs.length), "designs"],
  [String(types.length), "pieces in each"],
  [String(products.length), "pieces to choose from"],
  [rupees(Math.min(...types.map((t) => t.price))), "is where prices start"],
];

export function PriceList() {
  return (
    <>
      <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {facts.map(([n, label]) => (
          <div key={label} className="flex flex-col-reverse rounded-xl border border-zari/50 bg-night px-4 py-4 text-center sm:py-6">
            <dt className="text-muted">{label}</dt>
            <dd className="font-display text-3xl text-zari sm:text-4xl">{n}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 rounded-2xl border border-zari/50 bg-night px-4 sm:px-8">
        {types.map((t) => (
          <li key={t.slug} className="border-b border-zari/30">
            <Link href={`/shop/${t.slug}`} className="group flex items-center justify-between gap-4 py-4">
              <span>
                <span className="block font-display text-xl group-hover:text-zari">{t.name}</span>
                <span className="block text-base text-muted">{t.summary}</span>
              </span>
              <span className="font-price text-xl whitespace-nowrap">{rupees(t.price)}</span>
            </Link>
          </li>
        ))}
        <li className="flex justify-between gap-4 py-5 font-display text-xl"><span>Full set, all six in one design</span><span className="font-price text-xl whitespace-nowrap">{rupees(setPrice)}</span></li>
      </ul>
    </>
  );
}
