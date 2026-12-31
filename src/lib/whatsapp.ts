import { rupees, type Product } from "./catalogue";
import { site } from "./site";

export type Line = { product: Product; qty: number };

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const lineTotal = (lines: Line[]) =>
  lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

export function orderMessage(lines: Line[]) {
  return [
    `Hi ${site.name}, I'd like to order:`,
    "",
    ...lines.map((l) => `• ${l.product.name} x ${l.qty} (${rupees(l.product.price * l.qty)})`),
    "",
    `Total: ${rupees(lineTotal(lines))}, before delivery`,
    "",
    "Is this available?",
  ].join("\n");
}
