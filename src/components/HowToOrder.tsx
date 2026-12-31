const steps = [
  ["Pick your pieces", "Add what you like to the basket. Nothing is charged on this site."],
  ["Send it on WhatsApp", "Your list opens as a ready-made message. Add any question or special request before you send it."],
  ["We confirm with you", "We reply about availability, delivery and payment before anything goes ahead."],
];

export function HowToOrder() {
  return (
    <ol className="grid gap-3 md:grid-cols-3 md:gap-6 md:pt-7">
      {steps.map(([t, d], i) => (
        <li key={t} className="relative flex gap-4 rounded-xl border border-zari/50 p-4 md:block md:px-7 md:pt-12 md:pb-8 md:text-center">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-maroon font-display text-lg text-night ring-4 ring-gold/60 md:absolute md:-top-7 md:left-1/2 md:size-14 md:-translate-x-1/2 md:text-2xl" aria-hidden="true">{i + 1}</span>
          <div>
            <h3 className="text-lg md:text-2xl">{t}</h3>
            <p className="mt-1 text-muted md:mt-2">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
