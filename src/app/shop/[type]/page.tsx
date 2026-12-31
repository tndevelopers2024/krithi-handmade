import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/ProductCard";
import { ShopTabs } from "@/components/ShopTabs";
import { products, typeBySlug, types } from "@/lib/catalogue";

export const generateStaticParams = () => types.map((t) => ({ type: t.slug }));

export async function generateMetadata({ params }: PageProps<"/shop/[type]">): Promise<Metadata> {
  const t = typeBySlug((await params).type);
  return { title: t?.name, description: t?.summary };
}

export default async function TypePage({ params }: PageProps<"/shop/[type]">) {
  const type = typeBySlug((await params).type);
  if (!type) notFound();
  return (
    <div className="wrap py-12 md:py-16">
      <h1 className="title">{type.name}</h1>
      <p className="mt-3 text-base text-muted">{type.summary}</p>
      <ShopTabs current={type.slug} />
      <ProductGrid items={products.filter((p) => p.type.slug === type.slug)} />
    </div>
  );
}
