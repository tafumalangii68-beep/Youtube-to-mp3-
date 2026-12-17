import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { FaqHashOpener } from "@/components/FaqHashOpener";
import { faqPageFaqs } from "@/lib/faqs";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { HeroImage, SiteImage } from "@/components/SiteImage";

export const metadata = pageMetadata({
  title: "FAQ – YouTube to MP3 Converter Questions Answered",
  description: "Answers to common questions about our YouTube to MP3 converter: supported formats, MP3 quality, privacy, file size limits, mobile support and copyright.",
  path: "/faq",
});

export default function Page() {
  return (
    <>
      <JsonLd data={faqSchema(faqPageFaqs.flatMap((c) => c.items))} />
      <FaqHashOpener />
      <PageHero
        crumbs={[{ label: "FAQ", href: "/faq" }]}
        title="Frequently Asked Questions"
        intro={<p>Find answers to the most common questions about our YouTube to MP3 converter and audio tools.</p>}
        illustration={<HeroImage name="faq" />}
      />
      <div className="container-site max-w-4xl space-y-10 py-10">
        {faqPageFaqs.map((c) => (
          <section key={c.category}>
            <h2 className="mb-4 font-display text-xl font-bold text-fg">{c.category}</h2>
            <FaqAccordion faqs={c.items} />
          </section>
        ))}
        <div className="card flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
          <SiteImage name="mascot" sizes="120px" className="max-w-28 shrink-0 rounded-xl" />
          <div>
            <h2 className="font-display text-xl font-bold text-fg">Still have a question?</h2>
            <p className="mt-1 text-sm text-muted">
              We’re happy to help. <Link href="/contact" className="font-semibold text-ember hover:underline">Contact us</Link> and we’ll get back to you.
            </p>
          </div>
        </div>
      </div>
      <RelatedLinks path="/faq" title="Popular Tools & Guides" />
    </>
  );
}
