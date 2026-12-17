import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E98A4B" />
          <stop offset="1" stopColor="#C65B24" />
        </linearGradient>
      </defs>
      <rect x="1" y="4" width="30" height="24" rx="7" fill="url(#logo-g)" />
      <path d="M13 10.5v11l9-5.5z" fill="#fff" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex shrink-0 items-center gap-2 ${className}`} aria-label={`${siteConfig.name} home`}>
      <LogoMark />
      <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">{siteConfig.name}</span>
    </Link>
  );
}
