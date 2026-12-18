import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Layers, ShieldCheck, Target, UserRound } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AuthorBox } from "@/components/AuthorBox";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import { HeroImage } from "@/components/SiteImage";

export const metadata = pageMetadata({
  title: "About Us – Free, Private Audio Tools",
  description: "Learn about YouTube to MP3 and our mission to provide simple, private and free browser-based audio tools for everyone.",
  path: "/about",
});

function InfoCard({ icon: Icon, title, children, id }: { icon: typeof Target; title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="card flex scroll-mt-24 flex-col gap-4 p-6 sm:flex-row sm:p-8">
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-accent-soft text-ember">
        <Icon className="h-9 w-9" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <div className="text-[15px] leading-7 text-muted">
        <h2 className="font-display text-xl font-bold text-fg">{title}</h2>
        <div className="mt-1 space-y-3">{children}</div>
      </div>
    </section>
  );
}

export default function Page() {
  const { name } = siteConfig.owner;
  return (
    <>
      <PageHero
        crumbs={[{ label: "About", href: "/about" }]}
        title="About Us"
        intro={<p>Learn more about YouTube to MP3 and our mission to provide simple, useful, and free audio tools for everyone.</p>}
        illustration={<HeroImage name="about" />}
      />
      <div className="container-site max-w-4xl space-y-5 py-10">
        <InfoCard icon={Target} title="Our Mission">
          <p>
            Our mission is to make audio conversion simple, fast, and accessible for everyone. We provide easy-to-use tools
            like YouTube to MP3, MP4 to MP3, and more, all available online for free.
          </p>
        </InfoCard>
        <InfoCard icon={Layers} title="What We Offer">
          <p>A collection of free, browser-based audio tools to convert, extract, and manage audio files with a focus on speed, quality, and user privacy:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li><Link className="text-ember hover:underline" href="/mp4-to-mp3">MP4 to MP3</Link>, <Link className="text-ember hover:underline" href="/wav-to-mp3">WAV to MP3</Link> and <Link className="text-ember hover:underline" href="/m4a-to-mp3">M4A to MP3</Link> converters</li>
            <li>A general <Link className="text-ember hover:underline" href="/audio-converter">audio converter</Link> with MP3 and WAV output</li>
            <li><Link className="text-ember hover:underline" href="/youtube-to-wav">YouTube to WAV</Link> and <Link className="text-ember hover:underline" href="/mp3-to-ogg">MP3 to OGG</Link> converters</li>
            <li>An <Link className="text-ember hover:underline" href="/audio-compressor">audio compressor</Link> and an <Link className="text-ember hover:underline" href="/audio-merger">audio merger</Link></li>
            <li>An <Link className="text-ember hover:underline" href="/audio-file-size-calculator">audio file size calculator</Link>, an <Link className="text-ember hover:underline" href="/mp3-bitrate-guide">MP3 bitrate guide</Link> and our <Link className="text-ember hover:underline" href="/blog">blog</Link> with practical tutorials</li>
          </ul>
        </InfoCard>
        <InfoCard icon={ShieldCheck} title="Privacy & Usability First">
          <p>
            Every conversion happens inside your web browser. Your files are never uploaded, stored or seen by us. There are no
            accounts, no watermarks and no artificial limits. The site works on phones, tablets and computers, supports dark
            mode, and is built to be keyboard and screen-reader friendly.
          </p>
          <p>
            We respect creators: we don’t download from YouTube or any other platform, and we never bypass copy protection.
            Read our <Link className="text-ember hover:underline" href="/copyright-policy">copyright policy</Link>.
          </p>
        </InfoCard>
        <div id="author" className="scroll-mt-24">
          {name ? (
            <AuthorBox heading="Meet the Author" showLink={false} />
          ) : (
            <InfoCard icon={UserRound} title="Who Runs This Site">
              <p>
                {siteConfig.name} is an independent project. Questions or feedback are welcome via our{" "}
                <Link className="text-ember hover:underline" href="/contact">contact page</Link>.
              </p>
            </InfoCard>
          )}
        </div>
        <p className="text-center text-sm text-muted">
          Questions or feedback? Reach us via our <Link className="text-ember hover:underline" href="/contact">contact page</Link>.{" "}
          {siteConfig.name} is not affiliated with, endorsed by or sponsored by YouTube or Google LLC.
        </p>
      </div>
      <RelatedLinks path="/about" title="Explore the Site" />
    </>
  );
}
