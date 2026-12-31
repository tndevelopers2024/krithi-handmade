import Image from "next/image";
import Link from "next/link";
import { designs, setPhoto, type Design } from "@/lib/catalogue";

export function DesignGrid({ items = designs }: { items?: readonly Design[] }) {
  return (
    <ul className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
      {items.map((d) => (
        <li key={d.slug}>
          <Link href={`/design/${d.slug}`} className="group block">
            <span className="relative block aspect-5/4 overflow-hidden bg-silk"><Image src={setPhoto(d)} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" /></span>
            <h3 className="mt-4 text-2xl group-hover:text-zari">{d.name} in {d.colour}</h3>
            <p className="mt-1 text-muted">{d.line}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
