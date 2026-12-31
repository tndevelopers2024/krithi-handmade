/** The mark: a mango paisley holding one flower. Leaf uses the text colour. */
export function Mark({ className, flower = "var(--color-night)" }: { className?: string; flower?: string }) {
  return (
    <svg viewBox="10 1 48 68" className={className} aria-hidden="true">
      <path fill="currentColor" d="M30 3C16 3 9 13 13 22c3 7 13 6 13-1 0-4-5-5-6-2 0-6 9-7 11 0 3 11-21 14-21 31 0 12 10 20 22 20s23-9 23-23C55 26 47 3 30 3z" />
      <g transform="translate(33 47)" fill={flower}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cy="-9" rx="3.2" ry="6" transform={`rotate(${a})`} />)}
        <circle r="2.6" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-display leading-none">
      <Mark className="h-7 w-auto text-zari sm:h-8" />
      <span className="text-xl whitespace-nowrap sm:text-2xl">Krithi <span className="text-sm text-zari sm:text-base">handmade</span></span>
    </span>
  );
}
