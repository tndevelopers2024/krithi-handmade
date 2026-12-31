"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/Icons";

/** Phones: the page links sit behind one button, so the header stays a single row. */
export function MobileNav({ items }: { items: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const back = () => setOpen(false);
    window.addEventListener("keydown", key);
    window.addEventListener("popstate", back);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("popstate", back);
    };
  }, [open]);

  return (
    <div className="sm:hidden">
      <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="-mr-2 grid size-11 place-items-center hover:text-zari">
        {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
      </button>
      {open && (
        <>
          {/* The dimmed page: a tap on it closes the menu */}
          <div aria-hidden="true" onClick={close} className="absolute inset-x-0 top-full -z-10 h-dvh bg-rice/35" />
          <nav aria-label="Main" className="absolute inset-x-0 top-full border-b border-gold/60 bg-night py-2 shadow-lg">
            {items.map(([href, label]) => <Link key={href} href={href} onClick={close} className="wrap flex min-h-12 items-center text-base font-semibold hover:text-zari">{label}</Link>)}
          </nav>
        </>
      )}
    </div>
  );
}
