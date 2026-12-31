const faqs = [
  ["How do I order?", "Add what you like to the basket and tap Order on WhatsApp. Your list opens as a message, ready to send to us."],
  ["How do I pay?", "Not on this site. We share the payment details on WhatsApp once we have confirmed your order."],
  ["What does delivery cost, and how long does it take?", "It depends on where you live and what you order. We tell you both on WhatsApp before you pay."],
  ["Can I buy one piece instead of the set?", "Yes. Every piece is sold on its own, and you can mix designs in one basket."],
  ["Do you take large orders for weddings or return gifts?", "Message us with the design, the number of pieces and your date, and we'll tell you what is possible."],
];

export function Faq() {
  return (
    <div className="mt-10 space-y-3">
      {faqs.map(([q, a]) => (
        <details key={q} className="group rounded-xl border border-zari/50 px-5 sm:px-7">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold sm:text-xl hover:text-zari [&::-webkit-details-marker]:hidden">
            {q}<span aria-hidden="true" className="text-2xl text-zari group-open:rotate-45 motion-safe:transition-transform">+</span>
          </summary>
          <p className="max-w-prose pb-5 text-base text-muted sm:pb-6 sm:text-lg">{a}</p>
        </details>
      ))}
    </div>
  );
}
