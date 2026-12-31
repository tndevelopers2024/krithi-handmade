"use client";
import { useId, type ReactNode, type RefObject } from "react";
import { CloseIcon } from "@/components/Icons";

/** Right-hand panel on a native dialog, so Escape, focus and the backdrop come with it. */
export function Drawer({ ref, title, wide = false, children }: { ref: RefObject<HTMLDialogElement | null>; title: string; wide?: boolean; children: ReactNode }) {
  const id = useId();
  const close = () => ref.current?.close();
  return (
    <dialog ref={ref} aria-labelledby={id} className={`drawer bg-silk text-rice ${wide ? "drawer-wide" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-4">
          <h2 id={id} className="text-2xl">{title}</h2>
          <button type="button" onClick={close} aria-label="Close" className="grid size-11 place-items-center rounded-full hover:bg-gold/25 hover:text-zari"><CloseIcon className="size-5" /></button>
        </div>
        <div className="zari shrink-0" />
        {children}
      </div>
    </dialog>
  );
}
