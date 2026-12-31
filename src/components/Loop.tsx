"use client";
import { Children, useEffect, useRef, type ReactNode } from "react";

const SPEED = 50; // pixels a second

/**
 * A row that drifts along without ever stopping, and can be dragged or swiped either way.
 * The list is laid out twice; on reaching the end of one copy it jumps back by exactly that
 * much, so the join cannot be seen. It only waits while someone is holding it. People who
 * ask for less motion get the same row, still.
 */
export function Loop({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const items = Children.toArray(children);
  // One copy has to be wider than the screen, so a short list is repeated
  const run = Array.from({ length: Math.ceil(9 / items.length) }, () => items).flat();
  const row = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const grab = useRef<number | null>(null);

  useEffect(() => {
    const el = row.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let at = el.scrollLeft, set = at, before = performance.now(), frame = 0;
    const tick = (now: number) => {
      const passed = Math.min(now - before, 50) / 1000;
      before = now;
      // Moved by someone else (a drag, a swipe still gliding, a wheel): carry on from there
      const moved = Math.abs(el.scrollLeft - set) > 1;
      if (moved) at = el.scrollLeft;
      else if (!held.current && !still.matches) at += SPEED * passed;
      const copy = el.scrollWidth / 2;
      const wrapped = at >= copy ? at - copy : at <= 0 ? at + copy : at;
      if (wrapped !== at || (!moved && !held.current && !still.matches)) el.scrollLeft = at = wrapped;
      set = el.scrollLeft;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const release = () => {
    grab.current = null;
    held.current = false;
  };
  return (
    <div ref={row} role="group" aria-label={label}
      className={`cursor-grab overflow-x-auto select-none [scrollbar-width:none] active:cursor-grabbing ${className}`}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return; // fingers scroll the row by themselves
        e.currentTarget.setPointerCapture(e.pointerId);
        grab.current = e.clientX;
        held.current = true;
      }}
      onPointerMove={(e) => {
        if (grab.current === null) return;
        e.currentTarget.scrollLeft -= e.clientX - grab.current;
        grab.current = e.clientX;
      }}
      onPointerUp={release} onLostPointerCapture={release}
      onTouchStart={() => { held.current = true; }} onTouchEnd={release} onTouchCancel={release}>
      <div className="flex w-max">
        {[...run, ...run].map((child, n) => (
          <div key={n} aria-hidden={n >= items.length || undefined} className="w-72 shrink-0 pr-8 lg:w-76">{child}</div>
        ))}
      </div>
    </div>
  );
}
