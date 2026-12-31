import type { Metadata } from "next";
import { HowToOrder } from "@/components/HowToOrder";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "@/components/Icons";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="wrap py-14 md:py-20">
      <h1 className="title">Talk to us on WhatsApp</h1>
      <p className="mt-5 max-w-prose text-base">Ask about a design, a full set or a larger gift order.</p>
      <a href={whatsappLink(`Hi ${site.name}, I have a question.`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8"><ChatIcon />Start a WhatsApp chat</a>
      <ul className="mt-6 space-y-2">
        {site.instagram && <li><a className="link" href={site.instagram} target="_blank" rel="noopener noreferrer">See us on Instagram</a></li>}
        {site.email && <li><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li>}
      </ul>
      <h2 className="mt-12 mb-6 text-2xl sm:mt-20 sm:mb-9 sm:text-3xl">How ordering works</h2>
      <HowToOrder />
    </div>
  );
}
