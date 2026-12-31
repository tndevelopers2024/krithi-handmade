"use client";
import { Children, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import type { Swiper as Core } from "swiper";
import { A11y, FreeMode, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";

/* Every sliding row on the site is one of these two, so they look and behave alike. */

function Arrow({ dir, disabled, onClick, className = "" }: { dir: "back" | "next"; disabled: boolean; onClick: () => void; className?: string }) {
  return (
    <button type="button" aria-label={dir === "back" ? "Previous" : "Next"} disabled={disabled} onClick={onClick}
      className={`grid size-10 place-items-center rounded-full border border-gold bg-night text-rice shadow-md hover:bg-maroon hover:text-night disabled:pointer-events-none disabled:opacity-35 ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-4 ${dir === "back" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 3 5 5-5 5" /></svg>
    </button>
  );
}

/** False while the page is prerendered. Swiper reads the clock as it renders, which a prerender may not. */
const never = () => () => {};
const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

const calm = (s: Core) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) s.params.speed = 0;
};

/** A row you can drag or swipe. Give each slide its width in `slide`, ending in `!`. */
export function Slider({ label, slide, gap = 12, edge = 0, controls = false, className = "", children }: {
  label: string; slide: string; gap?: number; edge?: number; controls?: boolean; className?: string; children: ReactNode;
}) {
  const [swiper, setSwiper] = useState<Core | null>(null);
  const [at, setAt] = useState({ start: true, end: false, progress: 0 });
  const live = useInBrowser();
  const read = (s: Core) => setAt({ start: s.isBeginning, end: s.isEnd, progress: Math.min(1, Math.max(0, s.progress || 0)) });
  return (
    <div role="group" aria-label={label} className={`min-w-0 ${className}`}>
      {live ? (
        <Swiper modules={[A11y, FreeMode, Mousewheel]} slidesPerView="auto" spaceBetween={gap} slidesOffsetBefore={edge} slidesOffsetAfter={edge}
          freeMode={{ enabled: true, sticky: false }} mousewheel={{ forceToAxis: true }} watchOverflow grabCursor
          onSwiper={(s) => { calm(s); setSwiper(s); read(s); }} onProgress={read} onResize={read}>
          {Children.toArray(children).map((child, n) => <SwiperSlide key={n} className={slide}>{child}</SwiperSlide>)}
        </Swiper>
      ) : (
        // The same row before Swiper takes over
        <div className="flex overflow-hidden" style={{ gap, paddingInline: edge }}>
          {Children.toArray(children).map((child, n) => <div key={n} className={`shrink-0 ${slide}`}>{child}</div>)}
        </div>
      )}
      {controls && (
        <div className="wrap mt-6 flex items-center gap-4">
          <div aria-hidden="true" className="h-0.5 flex-1 overflow-hidden rounded-full bg-gold/30">
            <div className="h-full rounded-full bg-zari transition-[width] duration-200" style={{ width: `${12 + at.progress * 88}%` }} />
          </div>
          <Arrow dir="back" disabled={at.start} onClick={() => swiper?.slidePrev()} />
          <Arrow dir="next" disabled={at.end} onClick={() => swiper?.slideNext()} />
        </div>
      )}
    </div>
  );
}

/** One photo at a time, kept in step with whatever picks `index` (such as thumbnails). */
export function Gallery({ label, index, onIndex, className = "", children }: {
  label: string; index: number; onIndex: (n: number) => void; className?: string; children: ReactNode;
}) {
  const [swiper, setSwiper] = useState<Core | null>(null);
  const slides = Children.toArray(children);
  const live = useInBrowser();
  useEffect(() => {
    if (swiper && !swiper.destroyed && swiper.activeIndex !== index) swiper.slideTo(index);
  }, [swiper, index]);
  return (
    <div role="group" aria-label={label} className={`relative ${className}`}>
      {live ? (
        <Swiper modules={[A11y]} className="size-full" grabCursor onSwiper={(s) => { calm(s); setSwiper(s); }} onSlideChange={(s) => onIndex(s.activeIndex)} initialSlide={index}>
          {slides.map((child, n) => <SwiperSlide key={n} className="relative overflow-hidden">{child}</SwiperSlide>)}
        </Swiper>
      ) : (
        <div className="relative size-full overflow-hidden">{slides[index]}</div>
      )}
      <Arrow dir="back" disabled={index === 0} onClick={() => onIndex(index - 1)} className="absolute top-1/2 left-3 z-10 -translate-y-1/2" />
      <Arrow dir="next" disabled={index === slides.length - 1} onClick={() => onIndex(index + 1)} className="absolute top-1/2 right-3 z-10 -translate-y-1/2" />
    </div>
  );
}
