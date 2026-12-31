import type { MetadataRoute } from "next";
import { designs, products, types } from "@/lib/catalogue";
import { policies } from "@/lib/policies";
import { shows, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/shop", "/about", "/contact",
    ...(shows("policies") ? policies.map((p) => `/policies/${p.slug}`) : []),
    ...types.map((t) => `/shop/${t.slug}`),
    ...designs.map((d) => `/design/${d.slug}`),
    ...products.map((p) => `/product/${p.slug}`),
  ].map((path) => ({ url: siteUrl + path }));
}
