import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Brand icon: orange play button with a music note (from the official logo artwork). */
export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  return <Image src="/images/logo-icon.webp" alt="" width={179} height={160} priority className={className} />;
}

/** Full logo: icon + "YouTube to MP3" wordmark with an orange "MP3". */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex shrink-0 items-center gap-2.5 ${className}`} aria-label={`${siteConfig.name} home`}>
      <LogoMark />
      <span className="font-display text-lg font-extrabold tracking-tight text-[#fff6ea] sm:text-xl">
        YouTube to{" "}
        <span className="bg-gradient-to-b from-[#ff9a3d] to-[#e8681f] bg-clip-text text-transparent">MP3</span>
      </span>
    </Link>
  );
}
