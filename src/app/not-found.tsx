import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="title">This page isn&apos;t here</h1>
      <p className="mt-4 text-base">The link may have changed. All ten designs are in the shop.</p>
      <Link href="/shop" className="btn btn-gold mt-8">Shop all designs</Link>
    </div>
  );
}
