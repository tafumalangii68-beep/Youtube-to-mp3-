import Link from "next/link";
import { Lightbulb } from "lucide-react";
import type { Block } from "@/lib/blog";

/** Renders **bold**, `code` and [text](/link) inside a string. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("`") && part.endsWith("`"))
          return (
            <code key={i} className="rounded bg-bg-soft px-1 py-0.5 text-[0.9em] text-fg">
              {part.slice(1, -1)}
            </code>
          );
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link key={i} href={href}>{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          );
        }
        return part;
      })}
    </>
  );
}

export function RichText({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "p":
            return <p key={i}><Inline text={b.text} /></p>;
          case "ul":
            return <ul key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ol>;
          case "tip":
            return (
              <div key={i} className="my-6 flex gap-3 rounded-xl border border-terra/30 bg-accent-soft p-4 text-fg">
                <Lightbulb className="mt-1 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
                <p className="!mb-0"><strong>Tip: </strong><Inline text={b.text} /></p>
              </div>
            );
        }
      })}
    </>
  );
}
