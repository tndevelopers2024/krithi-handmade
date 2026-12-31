"use client";
import { useMemo, useSyncExternalStore } from "react";
import { productBySlug } from "./catalogue";
import type { Line } from "./whatsapp";

const KEY = "krithi-basket";
export const MAX = 20;
export type Added = { slugs: string[]; qty: number; added: number };
const listeners = new Set<() => void>();
let memory = "{}"; // used when localStorage is blocked

function read() {
  try {
    return localStorage.getItem(KEY) ?? "{}";
  } catch {
    return memory;
  }
}

function parse(raw: string): Record<string, number> {
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}

export function setQty(slug: string, qty: number) {
  const next = parse(read());
  if (qty <= 0) delete next[slug];
  else next[slug] = Math.min(qty, MAX);
  memory = JSON.stringify(next);
  try {
    localStorage.setItem(KEY, memory);
  } catch {}
  listeners.forEach((fn) => fn());
}

/** Adds the pieces and announces it, for the "added to your basket" bar. */
export function addToBasket(slugs: string[], qty = 1) {
  const total = () => slugs.reduce((n, s) => n + (Number(parse(read())[s]) || 0), 0);
  const before = total();
  for (const slug of slugs) setQty(slug, (Number(parse(read())[slug]) || 0) + qty);
  window.dispatchEvent(new CustomEvent<Added>("krithi:added", { detail: { slugs, qty, added: total() - before } }));
}

export function useBasket(): Line[] {
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  return useMemo(
    () =>
      Object.entries(parse(raw)).flatMap(([slug, q]) => {
        const product = productBySlug(slug);
        const qty = Math.floor(Number(q));
        return product && qty > 0 ? [{ product, qty: Math.min(qty, MAX) }] : [];
      }),
    [raw],
  );
}

export const openBasket = () => window.dispatchEvent(new Event("krithi:open-basket"));
