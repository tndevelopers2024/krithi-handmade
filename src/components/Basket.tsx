"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { openBasket, setQty, useBasket } from "@/lib/basket";
import { rupees } from "@/lib/catalogue";
import { lineTotal, orderMessage, whatsappLink } from "@/lib/whatsapp";
import { Drawer } from "./Drawer";
import { ProductImage } from "./ProductImage";
import { BagIcon, ChatIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/Icons";

export function BasketButton() {
  const count = useBasket().reduce((n, l) => n + l.qty, 0);
  return (
    <button type="button" onClick={openBasket} aria-label={`Basket, ${count} ${count === 1 ? "piece" : "pieces"}`} className="relative flex min-h-11 min-w-11 items-center justify-center gap-1.5 text-sm font-semibold whitespace-nowrap hover:text-zari">
      <BagIcon className="size-6 sm:size-5" />
      <span className="hidden sm:inline">Basket <span className="tabular-nums">({count})</span></span>
      {count > 0 && <span className="absolute top-0.5 right-0 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-maroon px-1 text-xs leading-none text-night tabular-nums sm:hidden">{count}</span>}
    </button>
  );
}

export function BasketDrawer() {
  const ref = useRef<HTMLDialogElement>(null);
  const lines = useBasket();

  useEffect(() => {
    const open = () => { if (!ref.current?.open) ref.current?.showModal(); };
    window.addEventListener("krithi:open-basket", open);
    return () => window.removeEventListener("krithi:open-basket", open);
  }, []);

  const close = () => ref.current?.close();

  return (
    <Drawer ref={ref} title="Your basket">
        {lines.length === 0 ? (
          <div className="p-6">
            <p>Nothing here yet. Add the pieces you like, then send them to us in one WhatsApp message.</p>
            <Link href="/shop" onClick={close} className="btn btn-gold mt-6">Shop all designs</Link>
          </div>
        ) : (
          <>
            <ul className="min-h-0 flex-1 space-y-6 overflow-y-auto p-6">
              {lines.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-4">
                  <ProductImage product={product} className="size-20 shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between gap-3 leading-snug">
                      <span className="font-semibold">{product.name}</span>
                      <span className="tabular-nums">{rupees(product.price * qty)}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1">
                      <button type="button" className="grid size-11 place-items-center hover:text-zari" aria-label={`One less ${product.name}`} onClick={() => setQty(product.slug, qty - 1)}><MinusIcon /></button>
                      <span className="w-6 text-center tabular-nums">{qty}</span>
                      <button type="button" className="grid size-11 place-items-center hover:text-zari" aria-label={`One more ${product.name}`} onClick={() => setQty(product.slug, qty + 1)}><PlusIcon /></button>
                      <button type="button" className="link ml-auto flex min-h-11 items-center gap-1.5 text-base" aria-label={`Remove ${product.name}`} onClick={() => setQty(product.slug, 0)}><TrashIcon />Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-rice/20 p-6">
              <p className="flex justify-between text-base font-semibold"><span>Total</span><span className="tabular-nums">{rupees(lineTotal(lines))}</span></p>
              <p className="mt-1 mb-4 text-base text-muted">We confirm delivery and payment with you on WhatsApp.</p>
              <a href={whatsappLink(orderMessage(lines))} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full"><ChatIcon />Order on WhatsApp</a>
            </div>
          </>
        )}
    </Drawer>
  );
}
