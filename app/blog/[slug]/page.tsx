import type { Metadata } from "next";
import { RelatedLinks } from "@/components/RelatedLinks";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { AuthorBox } from "@/components/AuthorBox";
import { RichText } from "@/components/blog/RichText";
import { PostCard, PostCover } from "@/components/blog/PostCard";
import { SectionHeading } from "@/components/sections";
import { formatDate, getPost, posts, readingMinutes } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = pageMetadata({ title: post.seoTitle ?? post.title, description: post.description, path: `/blog/${post.slug}`, absoluteTitle: true });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date, modifiedTime: post.updated ?? post.date, authors: siteConfig.owner.name ? [siteConfig.owner.name] : undefined },
  };
}

export default async function Page({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const { name, image, role } = siteConfig.owner;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const url = absoluteUrl(`/blog/${post.slug}`);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
          ...(name ? { author: { "@type": "Person", name, url: absoluteUrl("/about"), ...(image ? { image: absoluteUrl(image) } : {}) } } : {}),
        }}
      />
      <article>
        <header className="border-b border-line bg-gradient-to-br from-surface-2 via-bg to-accent-soft">
          <div className="container-site max-w-4xl py-8 sm:py-10">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
            <span className="mt-5 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-ember">{post.category}</span>
            <h1 className="mt-3 font-display text-3xl leading-tight font-extrabold text-brown sm:text-4xl dark:text-terra">{post.title}</h1>
            <p className="mt-3 text-[15px] leading-7 text-muted sm:text-base">{post.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              {name && (
                <span className="flex items-center gap-2">
                  {image && <Image src={image} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />}
                  <span>
                    By <span className="font-semibold text-fg">{name}</span>
                    {role && <span className="hidden sm:inline"> · {role}</span>}
                  </span>
                </span>
              )}
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden="true" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden="true" />{readingMinutes(post)} min read</span>
            </div>
          </div>
        </header>
        <div className="container-site max-w-4xl py-8">
          <PostCover post={post} className="mb-8 h-48 rounded-2xl sm:h-64" />
          <div className="card prose-site p-6 sm:p-10 [&>h2:first-child]:mt-0">
            <RichText blocks={post.body} />
          </div>
          <div className="mt-6">
            <AuthorBox />
          </div>
        </div>
      </article>
      <RelatedLinks path={`/blog/${post.slug}`} title="Try These Tools" />
      {related.length > 0 && (
        <section className="container-site max-w-4xl pb-6">
          <SectionHeading title="Keep Reading" />
          <ul className="grid gap-6 sm:grid-cols-2">
            {related.map((p) => (
              <li key={p.slug}><PostCard post={p} as="h3" /></li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
