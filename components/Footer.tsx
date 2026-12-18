import Link from "next/link";
import { BookOpen, ChevronRight, Cookie, Headphones, Network, ShieldCheck, Users, Wrench, type LucideIcon } from "lucide-react";
import { Logo } from "./Logo";
import { CookieSettingsButton } from "./CookieConsent";
import { SocialIcons } from "./SocialIcons";
import { FooterBackToTop } from "./FooterBackToTop";
import { companyLinks, guideLinks, legalLinks, siteConfig, toolLinks, type NavLink } from "@/lib/site-config";

const wrap = "mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8";
const linkCls = "text-[#F3DED2] transition-colors duration-200 hover:text-[#E77A35] focus-visible:text-[#E77A35]";

/** Thin vertical divider used between footer columns on desktop. */
const divider =
  "xl:relative xl:before:absolute xl:before:top-14 xl:before:bottom-2 xl:before:-left-4 xl:before:w-px xl:before:bg-gradient-to-b xl:before:from-[#E77A35]/60 xl:before:via-[#E77A35]/25 xl:before:to-transparent 2xl:before:-left-6";

function Heading({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2 className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#E77A35]/60 bg-gradient-to-b from-[#6b2a0e]/80 to-[#3f1505]/80 py-1.5 pr-4 pl-3 font-display text-sm font-bold text-white shadow-[0_0_18px_-6px_rgba(231,122,53,0.55)]">
      <Icon className="h-4 w-4 text-[#E77A35]" aria-hidden="true" />
      {children}
    </h2>
  );
}

function LinkList({ links, chevrons = false }: { links: NavLink[]; chevrons?: boolean }) {
  return (
    <ul className="space-y-2 text-sm">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={`group inline-flex items-center gap-2 xl:whitespace-nowrap ${linkCls}`}>
            {chevrons && <ChevronRight className="h-3 w-3 shrink-0 text-[#D6C2B9] transition group-hover:translate-x-0.5 group-hover:text-[#E77A35]" aria-hidden="true" />}
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Small decorative waveform used in the bottom bar. */
function MiniWave() {
  const bars = [3, 6, 4, 9, 5, 12, 7, 4, 10, 6, 14, 8, 5, 11, 6, 9, 4, 7, 3, 5];
  return (
    <span className="hidden items-center gap-[3px] lg:flex" aria-hidden="true">
      {bars.map((h, i) => (
        <span key={i} className="w-[3px] rounded-full bg-[#E77A35]/80" style={{ height: `${Math.round(h * 1.5)}px` }} />
      ))}
    </span>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const half = Math.ceil(toolLinks.length / 2);

  return (
    <footer className="relative mt-12 overflow-hidden bg-[#461804] text-white">
      {/* Decorative top band: glowing wave, play tile, waveform and headphones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-[url('/images/footer-wave.webp')] bg-cover bg-top sm:h-[min(5.5vw,96px)] sm:bg-[length:100%_auto] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(231,122,53,0.12),transparent_60%)]" />

      <div className={`${wrap} relative grid grid-cols-2 gap-x-6 gap-y-8 pt-16 pb-7 sm:pt-[max(4.5rem,min(6vw,104px))] md:grid-cols-4 xl:grid-cols-[minmax(0,1fr)_auto_auto_auto_auto] xl:gap-x-8 2xl:gap-x-12`}>
        {/* Brand */}
        <div className="col-span-2 md:col-span-4 xl:col-span-1">
          <Logo className="[&_img]:h-9 [&>span]:text-xl [&>span]:whitespace-nowrap" />
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#F3DED2]">{siteConfig.tagline}</p>
          <p className="mt-3 flex max-w-sm items-start gap-2 text-xs leading-5 text-[#D6C2B9]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#E77A35]" aria-hidden="true" />
            Not affiliated with, endorsed by or sponsored by YouTube or Google LLC.
          </p>
          <SocialIcons />
        </div>

        {/* Tools (two sub-columns) */}
        <nav aria-label="Tools" className={`col-span-2 xl:col-span-1 ${divider}`}>
          <Heading icon={Wrench}>Tools</Heading>
          <div className="grid grid-cols-2 gap-x-6">
            <LinkList links={toolLinks.slice(0, half)} chevrons />
            <div className="relative before:absolute before:top-1 before:bottom-1 before:-left-3 before:w-px before:bg-[#E77A35]/25">
              <LinkList links={toolLinks.slice(half)} chevrons />
            </div>
          </div>
        </nav>

        <nav aria-label="Guides" className={`col-span-2 md:col-span-2 xl:col-span-1 ${divider}`}>
          <Heading icon={BookOpen}>Guides</Heading>
          <LinkList links={guideLinks} />
        </nav>

        <nav aria-label="Company" className={`md:col-span-2 xl:col-span-1 ${divider}`}>
          <Heading icon={Users}>Company</Heading>
          <LinkList links={companyLinks} />
        </nav>

        <nav aria-label="Legal" className={`md:col-span-2 xl:col-span-1 ${divider}`}>
          <Heading icon={ShieldCheck}>Legal</Heading>
          <LinkList links={legalLinks} />
        </nav>
      </div>

      {/* Bottom bar */}
      <div className={`${wrap} relative pb-6`}>
        <div className="relative flex flex-col items-center gap-3 rounded-3xl border border-[#E77A35]/50 bg-gradient-to-r from-[#7a2a08]/70 via-[#4d1b05]/80 to-[#6b2508]/70 px-5 py-4 shadow-[0_0_22px_-8px_rgba(231,122,53,0.55)] sm:rounded-full sm:px-6 md:flex-row md:justify-between md:py-2.5 md:pr-16">
          <div className="flex items-center gap-3 text-center md:text-left">
            <Headphones className="hidden h-6 w-6 shrink-0 text-[#E77A35] sm:block" aria-hidden="true" />
            <p className="text-[13px] text-[#F3DED2] sm:text-sm">
              © {year} {siteConfig.name} Converter. All rights reserved.
            </p>
          </div>
          <MiniWave />
          <div className="flex items-center gap-4 text-[13px] sm:text-sm">
            <Link href="/sitemap.xml" className={`inline-flex items-center gap-2 ${linkCls}`}>
              <Network className="h-4 w-4 text-[#E77A35]" aria-hidden="true" /> Sitemap
            </Link>
            <span className="h-5 w-px bg-[#E77A35]/40" aria-hidden="true" />
            <span className="inline-flex items-center gap-2">
              <Cookie className="h-4 w-4 text-[#E77A35]" aria-hidden="true" />
              <CookieSettingsButton className={linkCls} />
            </span>
          </div>
          <div className="md:absolute md:top-1/2 md:right-1.5 md:-translate-y-1/2">
            <FooterBackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
