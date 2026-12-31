"use client";
import { addToBasket } from "@/lib/basket";
import { BagIcon } from "@/components/Icons";

export function AddButton({ slugs, name, label }: { slugs: string[]; name: string; label?: string }) {
  return (
    <button
      type="button"
      aria-label={label ? undefined : `Add ${name} to basket`}
      onClick={() => addToBasket(slugs)}
      className={label ? "btn btn-gold" : "flex min-h-11 items-center gap-1.5 px-2 -mr-2 font-semibold text-zari hover:text-rice"}
    >
      <BagIcon />
      {label ?? "Add"}
    </button>
  );
}
