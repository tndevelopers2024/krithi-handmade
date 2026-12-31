import { Kalam } from "next/font/google";
import Link from "next/link";
import { Mark } from "./Logo";

const hand = Kalam({ subsets: ["latin"], weight: ["400", "700"] });

const habits = [
  { title: "Write it down.", text: "One line about today. Neat handwriting not needed.", to: "/shop/journal", link: "Journals" },
  { title: "Mark your place.", text: "So tomorrow opens where today stopped.", to: "/shop/bookmark", link: "Bookmarks" },
  { title: "Send it on.", text: "A few words on a card say more than a forward.", to: "/shop/card", link: "Note cards" },
];

/* A page: ruled one --line apart from its top edge, and all spacing is in lines, so the writing sits on them.
   Phones get closer lines to keep the book short.
   The shadows underneath are the edges of the pages below it. */
const page = "relative bg-[#fdf8ea] bg-[repeating-linear-gradient(transparent_0_calc(var(--line)-1px),rgb(74_110_140/0.22)_calc(var(--line)-1px)_var(--line))] py-(--line) [--line:2rem] md:[--line:2.5rem] pr-8 pl-13 shadow-[0_3px_0_-1px_#efe4cc,0_6px_0_-2px_#fdf8ea,0_9px_0_-3px_#e8dbc0] md:min-h-160 md:pr-12 md:pl-20";

/** The red rule down the left of a writing page. */
const Margin = () => <span aria-hidden="true" className="absolute inset-y-0 left-10 w-px bg-[#c4545c]/55 md:left-14" />;

/** An open journal on the table: the habits on the left page, the reason for paper on the right. */
export function WhyPaper() {
  return (
    <section className="wrap max-w-6xl py-14 md:py-28">
      {/* The cloth cover, showing around the pages */}
      <div className="relative rounded-[1.25rem] bg-maroon bg-[repeating-linear-gradient(45deg,rgb(255_255_255/0.05)_0_1px,transparent_1px_4px),repeating-linear-gradient(-45deg,rgb(0_0_0/0.14)_0_1px,transparent_1px_4px)] p-3 shadow-[0_50px_60px_-35px_rgb(58_10_22/0.65),0_12px_20px_-12px_rgb(58_10_22/0.5)] md:p-5">
        <div className={`grid rounded-md text-[1.05rem] md:grid-cols-2 md:text-[1.2rem] ${hand.className}`}>
          <div className={`${page} rounded-t-md md:rounded-l-md md:rounded-tr-none`}>
            <Margin />
            <h2 className={`${hand.className} text-[1.35rem] leading-(--line) font-bold md:text-3xl`}>What did today feel like?</h2>
            <ul>
              {habits.map((h) => (
                <li key={h.title} className="relative mt-(--line) leading-(--line)">
                  <Mark className="absolute top-1.5 -left-9 h-5 md:top-2.5 w-auto text-zari md:-left-10" flower="#fdf8ea" />
                  <strong>{h.title}</strong> {h.text} <Link href={h.to} className="link whitespace-nowrap">{h.link}</Link>
                </li>
              ))}
            </ul>
            {/* The page curves down into the spine */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 bg-linear-to-l from-[rgb(96_66_24/0.3)] via-[rgb(96_66_24/0.07)] to-transparent md:block" />
          </div>

          <div className={`${page} rounded-b-md md:rounded-r-md md:rounded-bl-none`}>
            <Margin />
            <h3 className={`${hand.className} text-[1.35rem] leading-(--line) font-bold md:text-3xl`}>A phone asks for your attention. Paper waits for it.</h3>
            <p className="mt-(--line) leading-(--line)">Open a phone to note one thing and five others are calling. A notepad has nothing on it except what you put there.</p>
            <p className="mt-(--line) leading-(--line)">A message scrolls away. A page you wrote by hand stays in the drawer for years.</p>
            <Link href="/shop" className="link mt-(--line) inline-block leading-(--line)">Shop all designs</Link>
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 bg-linear-to-r from-[rgb(96_66_24/0.26)] via-[rgb(255_255_255/0.35)] to-transparent md:block" />
          </div>
        </div>

        {/* The satin marker, slipping out from the spine as it does on a real journal */}
        <svg aria-hidden="true" viewBox="0 0 60 90" className="pointer-events-none absolute top-[calc(100%-1.25rem)] left-1/2 h-24 w-16 -translate-x-2 overflow-visible drop-shadow-[0_4px_3px_rgb(58_10_22/0.35)]">
          <path d="M6 0C8 24 4 38 18 52S34 68 30 84L35 80L40 86C45 66 34 56 24 45S15 22 15 0Z" fill="#b8862f" />
          <path d="M10 0C11 24 9 37 21 50S38 68 35 80" fill="none" stroke="#f1d996" strokeWidth="2" strokeOpacity="0.7" />
        </svg>
      </div>
    </section>
  );
}
