import Link from "next/link";
import { designName, designs, types } from "@/lib/catalogue";
import { policies } from "@/lib/policies";
import { shownReviews } from "@/lib/reviews";
import { shows, site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { BasketButton } from "./Basket";
import { HeaderBar } from "./HeaderBar";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { ReviewsButton } from "./Reviews";
import { CameraIcon, ChatIcon } from "@/components/Icons";

const nav = [["/shop", "Shop"], ["/about", "About"], ["/contact", "Contact"]] as const;

const help = [["/#ordering", "How ordering works"], ...(shows("making") ? [["/#making", "How it's made"] as const] : []), ["/#prices", "Price list"], ["/#faq", "Questions"], ["/about", "About"], ["/contact", "Contact"]] as const;

export function Header() {
  return (
    <HeaderBar>
      <div className="wrap flex h-(--header-h) items-center gap-x-3 sm:gap-x-6">
        <Link href="/" aria-label="Krithi Handmade, home" className="mr-auto py-2"><Logo /></Link>
        <nav aria-label="Main" className="hidden gap-6 text-sm sm:flex">
          {nav.map(([href, label]) => <Link key={href} href={href} className="flex min-h-11 items-center hover:text-zari">{label}</Link>)}
        </nav>
        <BasketButton />
        <MobileNav items={nav} />
      </div>
    </HeaderBar>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-silk">
      <div className="zari" />
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:gap-y-10 lg:py-14 lg:grid-cols-[2fr_1fr_1.3fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-muted">Handmade stationery: journals, bookmarks, notepads, note cards, envelopes and desk planners in ten designs.</p>
          <a href={whatsappLink(`Hi ${site.name}, I have a question.`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-5"><ChatIcon />Chat on WhatsApp</a>
        </div>
        <div>
          <h2 className="mb-2 text-xl lg:mb-3">Pieces</h2>
          <ul>{types.map((c) => <li key={c.slug}><Link href={`/shop/${c.slug}`} className="inline-block py-2 lg:py-1 hover:text-zari">{c.name}</Link></li>)}</ul>
        </div>
        <div className="order-last col-span-2 lg:order-none lg:col-span-1">
          <h2 className="mb-2 text-xl lg:mb-3">Designs</h2>
          <ul className="columns-2 gap-x-6 lg:columns-1">{designs.map((d) => <li key={d.slug}><Link href={`/design/${d.slug}`} className="inline-block py-2 leading-snug lg:py-1 lg:leading-[1.65] hover:text-zari">{designName(d)}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-2 text-xl lg:mb-3">Help</h2>
          <ul>
            {help.map(([href, label]) => <li key={href}><Link href={href} className="inline-block py-2 lg:py-1 hover:text-zari">{label}</Link></li>)}
            {shownReviews.length > 0 && <li><ReviewsButton className="py-2 lg:py-1 hover:text-zari" /></li>}
            {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 lg:py-1 hover:text-zari"><CameraIcon />Instagram</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-zari/30">
        <div className="wrap flex flex-wrap items-center justify-center gap-x-6 py-3 text-base text-muted">
          <p className="py-2">© {site.name}</p>
          {shows("policies") && policies.map((p) => <Link key={p.slug} href={`/policies/${p.slug}`} className="py-2 hover:text-zari">{p.title}</Link>)}
        </div>
      </div>
    </footer>
  );
}
