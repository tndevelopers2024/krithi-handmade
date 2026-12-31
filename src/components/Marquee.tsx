const words = ["Peacock", "Yali", "Lotus", "Paisley", "Flowering tree", "Gold checks", "Hanging lamps", "Temple arch"];

export function Marquee() {
  return (
    <div className="overflow-hidden bg-gold py-3 text-rice" aria-hidden="true">
      <div className="marquee flex w-max">
        {[0, 1, 2, 3].map((n) => (
          <ul key={n} className="flex shrink-0">
            {words.map((w) => <li key={w} className="flex items-center gap-6 pr-6 text-lg font-semibold whitespace-nowrap"><span>{w}</span><span className="size-2 rotate-45 bg-rice" /></li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
