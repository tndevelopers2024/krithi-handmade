import Image from "next/image";
import { note } from "@/lib/note";
import { shows } from "@/lib/site";

export function MakerNote() {
  if (!shows("note")) return null;
  return (
    <section id="note" className="py-16 md:py-24">
      <div className="wrap grid max-w-5xl items-center gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
        <div className="relative mx-auto aspect-4/5 w-full max-w-sm overflow-hidden rounded-xl border border-zari/50">
          {note.video
            ? <video controls preload="none" poster={note.photo} src={note.video} className="size-full object-cover" />
            : <Image src={note.photo} alt="Illustration of hands holding a maroon journal with a gold paisley" fill sizes="(min-width: 768px) 384px, 100vw" className="object-cover" />}
        </div>
        <div>
          <h2 className="title">{note.title}</h2>
          <div className="mt-5 space-y-4 text-base">{note.lines.map((line) => <p key={line}>{line}</p>)}</div>
          <p className="mt-6 font-display text-xl text-zari">{note.sign}</p>
        </div>
      </div>
    </section>
  );
}
