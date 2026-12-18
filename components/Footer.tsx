import Link from "next/link";
import { Logo } from "./Logo";
import { CookieSettingsButton } from "./CookieConsent";
import { SocialIcons } from "./SocialIcons";
import { FooterBackToTop } from "./FooterBackToTop";
import { posts } from "@/lib/blog";
import { companyLinks, guideLinks, legalLinks, siteConfig, toolLinks, type NavLink } from "@/lib/site-config";

/** Short footer labels for blog articles (falls back to the full title for new posts). */
const shortTitles: Record<string, string> = {
  "convert-your-own-youtube-videos-to-mp3": "Your YouTube Videos to MP3",
  "128-vs-320-kbps-mp3": "128 vs 320 kbps MP3",
  "convert-iphone-voice-memos-to-mp3": "iPhone Voice Memos to MP3",
  "what-is-the-speed-of-voice": "What Is the Speed of Voice?",
};

const guideAndArticleLinks: NavLink[] = [
  ...guideLinks,
  ...posts.map((p) => ({ href: `/blog/${p.slug}`, label: shortTitles[p.slug] ?? p.title })),
];

const linkCls = "text-[#D6C2B9] transition-colors duration-200 hover:text-[#E77A35] focus-visible:text-[#E77A35]";

function Column({ title, links, className = "" }: { title: string; links: NavLink[]; className?: string }) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="mb-4 font-display text-[15px] font-semibold tracking-wide text-white">{title}</h2>
      <ul className="space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={linkCls}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 bg-[#542719] text-white">
      <div className="container-site grid grid-cols-2 gap-x-8 gap-y-10 py-12 sm:py-14 lg:grid-cols-[1.7fr_1.1fr_1.1fr_0.75fr_0.9fr] lg:gap-x-6 xl:gap-x-10">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#D6C2B9]">{siteConfig.tagline}</p>
          <p className="mt-3 max-w-xs text-xs leading-5 text-[#D6C2B9]/70">
            Not affiliated with, endorsed by or sponsored by YouTube or Google LLC.
          </p>
          <SocialIcons />
        </div>

        <Column title="Tools" links={toolLinks} />
        <Column title="Guides" links={guideAndArticleLinks} />
        <Column title="Company" links={companyLinks} />
        <Column title="Legal" links={legalLinks} />
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center gap-4 py-5 text-[13px] sm:flex-row sm:justify-between">
          <p className="text-center text-[#D6C2B9]/85 sm:text-left">
            © {year} {siteConfig.name} Converter. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-[#D6C2B9]">
            <Link href="/sitemap.xml" className={linkCls}>
              Sitemap
            </Link>
            <CookieSettingsButton className={linkCls} />
            <FooterBackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
