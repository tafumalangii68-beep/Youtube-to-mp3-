import { ChevronDown } from "lucide-react";
import type { Faq } from "@/lib/seo";
import { slugify } from "@/lib/slug";
import { Inline } from "./blog/RichText";

export function FaqAccordion({ faqs, compact = false }: { faqs: Faq[]; compact?: boolean }) {
  return (
    <div className="card divide-y divide-line overflow-hidden">
      {faqs.map((f) => (
        <details key={f.q} id={slugify(f.q)} className="group scroll-mt-24">
          <summary
            className={`flex cursor-pointer items-center justify-between gap-4 font-semibold text-fg transition hover:bg-accent-soft/60 ${
              compact ? "px-4 py-3 text-sm" : "px-5 py-4 text-[15px]"
            }`}
          >
            {f.q}
            <ChevronDown className="faq-chevron h-4 w-4 shrink-0 text-ember transition-transform" aria-hidden="true" />
          </summary>
          <p className={`text-sm leading-6 text-muted [&_a]:font-semibold [&_a]:text-ember [&_a]:hover:underline ${compact ? "px-4 pb-4" : "px-5 pb-5"}`}>
            <Inline text={f.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
