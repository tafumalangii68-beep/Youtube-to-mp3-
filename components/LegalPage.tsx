import Link from "next/link";
import { PageHero } from "./PageHero";
import { siteConfig } from "@/lib/site-config";

export function LegalPage({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  const updated = new Date(siteConfig.legalUpdated + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return (
    <>
      <PageHero crumbs={[{ label: title, href: path }]} title={title} intro={<p>Last updated: {updated}</p>} />
      <article className="container-site max-w-4xl py-10">
        <div className="card prose-site p-6 sm:p-10 [&>h2:first-child]:mt-0">{children}</div>
      </article>
    </>
  );
}

export function ContactLine() {
  return siteConfig.owner.email ? (
    <>by email at <a href={`mailto:${siteConfig.owner.email}`}>{siteConfig.owner.email}</a> or via our <Link href="/contact">contact page</Link></>
  ) : (
    <>via our <Link href="/contact">contact page</Link></>
  );
}
