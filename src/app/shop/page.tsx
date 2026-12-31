import type { Metadata } from "next";
import { DesignGrid } from "@/components/DesignGrid";
import { ShopTabs } from "@/components/ShopTabs";

export const metadata: Metadata = { title: "Shop" };

export default function Shop() {
  return (
    <div className="wrap py-12 md:py-16">
      <h1 className="title">Ten designs, six pieces in each</h1>
      <p className="mt-3 text-base text-muted">Open a design to buy one piece or the whole set.</p>
      <ShopTabs />
      <DesignGrid />
    </div>
  );
}
