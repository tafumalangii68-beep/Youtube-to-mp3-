import { PageHero } from "./PageHero";
import { RelatedLinks } from "@/components/RelatedLinks";
import { FaqAccordion } from "./FaqAccordion";
import { JsonLd } from "./JsonLd";
import { HowItWorks, SectionHeading, ToolsGrid, type Step } from "./sections";
import { Converter, type ConverterProps } from "./tools/Converter";
import { faqSchema, webAppSchema, type Faq } from "@/lib/seo";

/** Shared layout for single-purpose converter pages. Content is unique per page. */
export function ToolPage({
  path,
  label,
  title,
  intro,
  illustration,
  converter,
  tool,
  howTitle,
  steps,
  content,
  faqs,
}: {
  path: string;
  label: string;
  title: string;
  intro: string;
  illustration: React.ReactNode;
  converter?: ConverterProps;
  /** Custom tool UI to render instead of the standard converter. */
  tool?: React.ReactNode;
  howTitle: string;
  steps: Step[];
  content: React.ReactNode;
  faqs: Faq[];
}) {
  return (
    <>
      <JsonLd data={[webAppSchema(title, intro, path), faqSchema(faqs)]} />
      <PageHero crumbs={[{ label, href: path }]} title={title} intro={<p>{intro}</p>} illustration={illustration} />
      <div className="container-site -mt-2 pt-8">
        {tool ?? <Converter compact {...converter} />}
      </div>
      <HowItWorks title={howTitle} subtitle="It takes less than a minute — no software, no account." steps={steps} />
      <section className="container-site">
        <div className="card prose-site p-6 sm:p-8 [&>h2:first-child]:mt-0">{content}</div>
      </section>
      <section className="container-site py-12">
        <SectionHeading title="Frequently Asked Questions" />
        <div className="mx-auto max-w-3xl">
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
      <RelatedLinks path={path} />
      <ToolsGrid exclude={path} />
    </>
  );
}
