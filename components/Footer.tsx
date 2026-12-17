import Link from "next/link";
import { Logo } from "./Logo";
import { CookieSettingsButton } from "./CookieConsent";
import { SocialIcons } from "./SocialIcons";
import { companyLinks, guideLinks, legalLinks, siteConfig, toolLinks, type NavLink } from "@/lib/site-config";

function Column({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="mb-3 font-display text-sm font-semibold text-white">{title}</h2>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/70 transition hover:text-terra">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 bg-choco text-white dark:bg-[#140c08]">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">{siteConfig.tagline}</p>
          <p className="mt-3 max-w-xs text-xs leading-5 text-white/50">
            Not affiliated with, endorsed by or sponsored by YouTube or Google LLC.
          </p>
          <SocialIcons />
        </div>
        <Column title="Tools" links={toolLinks} />
        <Column title="Guides" links={guideLinks} />
        <Column title="Company" links={companyLinks} />
        <Column title="Legal" links={legalLinks} />
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
          <p>
            © {year} {siteConfig.name} Converter. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/sitemap.xml" className="hover:text-terra">
              Sitemap
            </Link>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
