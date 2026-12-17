import Link from "next/link";
import { ArrowRight, BookOpen, FileText, Wrench } from "lucide-react";
import { relatedFor } from "@/lib/related";

const icons = { Tool: Wrench, Guide: BookOpen, Page: FileText, FAQ: FileText } as const;

/** "Related tools & guides" box with hand-picked internal links for the given page. */
export function RelatedLinks({ path, title = "Related Tools & Guides" }: { path: string; title?: string }) {
  const items = relatedFor(path);
  if (!items.length) return null;
  return (
    <section className="container-site py-10" aria-labelledby={`related-${path}`}>
      <div className="rounded-3xl bg-gradient-to-br from-peach to-beige p-6 sm:p-8 dark:from-accent-soft dark:to-surface">
        <h2 id={`related-${path}`} className="font-display text-xl font-bold text-brown sm:text-2xl dark:text-terra">
          {title}
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {items.map((item) => {
            const Icon = icons[item.type];
            return (
              <li key={item.href}>
                <Link href={item.href} className="card group flex h-full items-start gap-3 p-4 transition hover:-translate-y-0.5 hover:border-terra">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-ember">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-fg group-hover:text-ember">{item.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ember transition group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{item.description}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
