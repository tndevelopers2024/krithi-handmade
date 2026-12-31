"use client";
import { useEffect, useRef } from "react";
import { openReviews } from "@/lib/panels";
import { shownReviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Drawer } from "./Drawer";
import { ChatIcon } from "@/components/Icons";

export function ReviewsButton({ className }: { className: string }) {
  return <button type="button" onClick={openReviews} className={className}>Reviews</button>;
}

/** The reviews panel, opened from the footer. */
export function Reviews() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => { if (!ref.current?.open) ref.current?.showModal(); };
    window.addEventListener("krithi:open-reviews", open);
    return () => window.removeEventListener("krithi:open-reviews", open);
  }, []);

  if (shownReviews.length === 0) return null;

  return (
    <Drawer ref={ref} title="Reviews">
      <ul className="min-h-0 flex-1 space-y-4 overflow-y-auto p-6">
        {shownReviews.map((r, i) => (
          <li key={i} className="rounded-xl border border-zari/50 bg-night p-4">
            <div className="flex items-center justify-between gap-3">
              <p role="img" aria-label={`${r.stars} out of 5 stars`} className="text-zari">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</p>
            </div>
            <p className="mt-2">{r.text}</p>
            <p className="mt-3 font-semibold">{r.name}</p>
            <p className="text-sm text-muted">{r.about}</p>
          </li>
        ))}
      </ul>
      <div className="border-t border-rice/20 p-6">
        <a href={whatsappLink(`Hi ${site.name}, here is my review:\n\n`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full"><ChatIcon />Send your review on WhatsApp</a>
        <p className="mt-3 text-sm text-muted">We ask before showing your name or your words here.</p>
      </div>
    </Drawer>
  );
}
