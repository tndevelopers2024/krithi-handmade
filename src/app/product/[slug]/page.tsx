import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddButton } from "@/components/AddButton";
import { ProductGrid } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { designName, productBySlug, products, rupees } from "@/lib/catalogue";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return { title: p?.name, description: p?.type.summary, openGraph: p && { images: [p.photo] } };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = productBySlug((await params).slug);
  if (!product) notFound();
  const { type, design } = product;
  const sameDesign = products.filter((p) => p.design.slug === design.slug && p.slug !== product.slug);
  const sameType = products.filter((p) => p.type.slug === type.slug);
  return (
    <div className="wrap py-5 md:py-14">
      <div className="grid gap-5 md:gap-8 md:grid-cols-2 md:gap-14">
        <ProductImage product={product} priority sizes="(min-width: 768px) 50vw, 100vw" className="aspect-4/5" />
        <div className="md:pt-4">
          <Link href={`/design/${design.slug}`} className="link -my-2 inline-block py-2">{designName(design)}</Link>
          <h1 className="title mt-3">{product.name}</h1>
          <p className="mt-3 font-price text-2xl">{rupees(product.price)}</p>
          <p className="mt-5 max-w-prose text-base">{type.summary}</p>
          <p className="mt-3 max-w-prose">{design.line}</p>
          <ul className="mt-5 list-disc space-y-1 pl-5 marker:text-zari">{type.details.map((d) => <li key={d}>{d}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <AddButton slugs={[product.slug]} name={product.name} label="Add to basket" />
            <a className="btn btn-line" target="_blank" rel="noopener noreferrer" href={whatsappLink(`Hi ${site.name}, I have a question about the ${product.name}.`)}>Ask about this piece</a>
          </div>
          <h2 className="mt-10 mb-3 text-xl">Other designs</h2>
          <ul className="grid max-w-md grid-cols-5 gap-2">
            {sameType.map((p) => (
              <li key={p.slug}><Link href={`/product/${p.slug}`} aria-current={p.slug === product.slug ? "page" : undefined} className={`block border-2 ${p.slug === product.slug ? "border-zari" : "border-transparent hover:border-rice/60"}`}><ProductImage product={p} sizes="90px" className="aspect-4/5" /></Link></li>
            ))}
          </ul>
        </div>
      </div>
      <section className="mt-12 md:mt-20">
        <h2 className="mb-6 text-2xl sm:mb-8 sm:text-3xl">Goes with</h2>
        <ProductGrid items={sameDesign.slice(0, 3)} />
      </section>
    </div>
  );
}
