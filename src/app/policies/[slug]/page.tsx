import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { policies } from "@/lib/policies";
import { shows, site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "@/components/Icons";

export const generateStaticParams = () => policies.map((p) => ({ slug: p.slug }));
const find = (slug: string) => (shows("policies") ? policies.find((p) => p.slug === slug) : undefined);

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const policy = find((await params).slug);
  return { title: policy?.title, description: policy?.intro };
}

export default async function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  const policy = find((await params).slug);
  if (!policy) notFound();
  return (
    <article className="wrap max-w-3xl py-14 md:py-20">
      <h1 className="title">{policy.title}</h1>
      <p className="mt-6 text-base">{policy.intro}</p>
      {policy.sections.map(([heading, text]) => (
        <section key={heading} className="mt-8">
          <h2 className="mb-2 text-xl">{heading}</h2>
          <p className="text-muted">{text}</p>
        </section>
      ))}
      <a href={whatsappLink(`Hi ${site.name}, I have a question about ${policy.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-10"><ChatIcon />Ask us on WhatsApp</a>
    </article>
  );
}
