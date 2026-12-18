import { siteConfig } from "@/lib/site-config";

type Network = keyof typeof siteConfig.social;

/* Simple outline brand glyphs (24×24, stroke-based) so they match the Lucide icon style. */
const icons: Record<Network, { label: string; svg: React.ReactNode }> = {
  facebook: { label: "Facebook", svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  x: { label: "X (Twitter)", svg: <><path d="M4 4l11.733 16h4.267l-11.733-16z" /><path d="M4 20l6.768-6.768m2.46-2.46L20 4" /></> },
  instagram: { label: "Instagram", svg: <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><path d="M17.5 6.5h.01" /></> },
  youtube: { label: "YouTube", svg: <><path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></> },
  pinterest: { label: "Pinterest", svg: <><path d="M8 20l4-9" /><path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" /><circle cx="12" cy="12" r="9" /></> },
  linkedin: { label: "LinkedIn", svg: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></> },
  tiktok: { label: "TikTok", svg: <path d="M21 7.917v4.034a9.948 9.948 0 0 1-5-1.951v4.5a6.5 6.5 0 1 1-8-6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" /> },
};

export function socialLinks() {
  return (Object.keys(icons) as Network[])
    .filter((k) => siteConfig.social[k])
    .map((k) => ({ key: k, url: siteConfig.social[k], ...icons[k] }));
}

/**
 * Footer social icons. All networks are always shown; an icon becomes a clickable
 * link as soon as its URL is filled in `siteConfig.social`.
 */
export function SocialIcons() {
  const cls =
    "grid h-10 w-10 xl:h-9 xl:w-9 place-items-center rounded-full bg-[#2e0f03]/60 text-white ring-1 ring-[#E77A35]/70 shadow-[0_0_14px_-4px_rgba(231,122,53,0.6)] transition duration-200";
  // Pinterest is only shown once a link is set; the others are always shown.
  const shown = (Object.keys(icons) as Network[]).filter((k) => k !== "pinterest" || siteConfig.social[k]);
  return (
    <ul className="mt-6 flex flex-wrap gap-2 xl:gap-1.5" aria-label="Follow us">
      {shown.map((key) => {
        const { label, svg } = icons[key];
        const url = siteConfig.social[key];
        const glyph = (
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {svg}
          </svg>
        );
        return (
          <li key={key}>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`${siteConfig.name} on ${label}`}
                title={label}
                className={`${cls} hover:-translate-y-0.5 hover:bg-[#E77A35] hover:ring-[#E77A35]`}
              >
                {glyph}
              </a>
            ) : (
              <span role="img" aria-label={label} title={label} className={cls}>
                {glyph}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
