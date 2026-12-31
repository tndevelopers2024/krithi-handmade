import Image from "next/image";
import type { Product } from "@/lib/catalogue";

export function ProductImage({ product, className = "", priority = false, sizes = "(min-width: 768px) 33vw, 50vw" }: { product: Product; className?: string; priority?: boolean; sizes?: string }) {
  return (
    <div className={`relative overflow-hidden bg-silk ${className}`}>
      <Image src={product.photo} alt={product.name} fill preload={priority} sizes={sizes} className="object-cover" />
    </div>
  );
}
