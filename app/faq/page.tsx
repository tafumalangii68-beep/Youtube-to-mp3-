import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { QuestionIllustration } from "@/components/illustrations";
import { FaqHashOpener } from "@/components/FaqHashOpener";
import { faqPageFaqs } from "@/lib/faqs";
import { faqSchema, pageMetadata } from "@/lib/seo";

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
        illustration={<QuestionIllustration className="w-full" />}
      />
      <div className="container-site max-w-4xl space-y-10 py-10">
        {faqPageFaqs.map((c) => (
          <section key={c.category}>
            <h2 className="mb-4 font-display text-xl font-bold text-fg">{c.category}</h2>
            <FaqAccordion faqs={c.items} />
          </section>
        ))}
        <p className="text-center text-sm text-muted">
          Still have a question? <Link href="/contact" className="font-semibold text-ember hover:underline">Contact us</Link>.
        </p>
      </div>
    </>
  );
}
