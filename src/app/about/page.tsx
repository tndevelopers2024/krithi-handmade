import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

// DRAFT COPY: replace with the real story (who makes the pieces, where, since when).
export default function About() {
  return (
    <div className="wrap grid items-center gap-12 py-14 md:grid-cols-2 md:py-20">
      <div className="max-w-prose text-base">
        <h1 className="title mb-7">Krithi means something created.</h1>
        <div className="space-y-5">
          <p>The word comes from Sanskrit. In Carnatic music, a krithi is a composition: a fixed tune that every singer still makes their own.</p>
          <p>Our designs begin the same way, with something handed down. Peacocks, yalis, paisleys and gold checks have been drawn and redrawn here for generations.</p>
          <p>We put them on things you use every day: a journal, a bookmark, the card that goes with a gift.</p>
        </div>
        <Link href="/shop" className="btn btn-gold mt-9">Shop all designs</Link>
      </div>
      <div className="relative aspect-4/5 w-full overflow-hidden"><Image src="/products/yali-purple-journal.jpg" alt="Purple journal with two gold yalis over a lotus" fill preload sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
    </div>
  );
}
