import { PageHero } from "@/components/PageHero";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/blog/PostCard";
import { sortedPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { HeroImage } from "@/components/SiteImage";

const description = "Tutorials and tips about MP3 conversion, audio quality, bitrates and file formats from the YouTube to MP3 team.";

export const metadata = pageMetadata({ title: "Blog – MP3 & Audio Conversion Tips", description, path: "/blog" });

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${siteConfig.name} Blog`,
          description,
          url: absoluteUrl("/blog"),
          blogPost: sortedPosts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(`/blog/${p.slug}`), datePublished: p.date })),
        }}
      />
      <PageHero
        crumbs={[{ label: "Blog", href: "/blog" }]}
        title="Blog"
        intro={<p>Practical tutorials and tips to help you convert, compress and get the best sound from your audio files.</p>}
        illustration={<HeroImage name="blog" />}
      />
      <section className="container-site py-10" aria-label="Articles">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedPosts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </section>
      <RelatedLinks path="/blog" title="Popular Tools" />
    </>
  );
}
