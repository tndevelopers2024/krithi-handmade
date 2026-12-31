import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddButton } from "@/components/AddButton";
import { DesignGrid } from "@/components/DesignGrid";
import { ProductGrid } from "@/components/ProductCard";
import { designBySlug, designName, designs, products, rupees, setPhoto, setPrice } from "@/lib/catalogue";

export const generateStaticParams = () => designs.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: PageProps<"/design/[slug]">): Promise<Metadata> {
  const d = designBySlug((await params).slug);
  return { title: d && designName(d), description: d?.line, openGraph: d && { images: [setPhoto(d)] } };
}

export default async function DesignPage({ params }: PageProps<"/design/[slug]">) {
  const design = designBySlug((await params).slug);
  if (!design) notFound();
  const pieces = products.filter((p) => p.design.slug === design.slug);
  const at = designs.findIndex((d) => d.slug === design.slug);
  const others = [1, 2].map((n) => designs[(at + n) % designs.length]);
  return (
    <>
      <section data-hero className="under-header" style={{ backgroundColor: `color-mix(in srgb, ${design.silk} 11%, #fdf7ec)` }}>
        <div className="wrap grid items-center gap-8 py-10 md:py-14 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <div>
            <h1 className="title">{designName(design)}</h1>
            <p className="mt-4 max-w-prose text-base">{design.line}</p>
            <p className="mt-6 text-base">All six pieces: <strong>{rupees(setPrice)}</strong></p>
            <div className="mt-4"><AddButton slugs={pieces.map((p) => p.slug)} name={designName(design)} label="Add the full set" /></div>
          </div>
          <div className="relative aspect-5/4 overflow-hidden"><Image src={setPhoto(design)} alt={`The ${designName(design)} set`} fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" /></div>
        </div>
      </section>
      <div className="zari" />
      <section className="wrap py-10 md:py-20">
        <h2 className="mb-6 text-2xl sm:mb-9 sm:text-3xl">Or choose single pieces</h2>
        <ProductGrid items={pieces} />
      </section>
      <section className="wrap pb-12 md:pb-20">
        <h2 className="mb-6 text-2xl sm:mb-9 sm:text-3xl">Other designs</h2>
        <DesignGrid items={others} />
      </section>
    </>
  );
}
