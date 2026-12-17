"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, UserRound, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SearchButton } from "./SearchDialog";
import { guideLinks, siteConfig, toolLinks, type NavLink } from "@/lib/site-config";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("");
}

function AuthorBox() {
  const { name, role, image } = siteConfig.owner;
  return (
    <Link
      href="/about#author"
      className="hidden items-center gap-2 rounded-full bg-white/10 py-1 pr-3 pl-1 text-left transition hover:bg-white/20 xl:flex"
      aria-label={name ? `About the author, ${name}` : "About the author"}
    >
      {image ? (
        <Image src={image} alt="" width={28} height={28} className="h-7 w-7 rounded-full object-cover ring-2 ring-terra" />
      ) : (
        <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-b from-terra to-ember text-xs font-bold text-white">
          {name ? initials(name) : <UserRound className="h-4 w-4" aria-hidden="true" />}
        </span>
      )}
      <span className="leading-tight">
        <span className="block text-xs font-semibold text-white">{name || "Author"}</span>
        <span className="block text-[10px] text-white/70">{role || "About the site"}</span>
      </span>
    </Link>
  );
}

function Dropdown({ label, links, active }: { label: string; links: NavLink[]; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/10 ${
          active ? "text-terra" : "text-white"
        }`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2 ${links.length > 6 ? "w-[36rem]" : "w-72"}`}>
          <ul className={`card p-2 ${links.length > 6 ? "grid grid-cols-2 gap-x-1" : ""}`}>
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 transition hover:bg-accent-soft"
                >
                  <span className="block text-sm font-semibold text-fg">{l.label}</span>
                  {l.description && <span className="block text-xs text-muted">{l.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  // Switch to the floating navbar once the page is scrolled past 50px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const linkCls = (href: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-white/10 ${isActive(href) ? "text-terra" : "text-white"}`;

  return (
    // Outer header keeps a constant 64px height so the page never jumps when the bar floats.
    <header className="sticky top-0 z-40 h-16">
      <div
        className={`mx-auto bg-choco/95 backdrop-blur transition-all duration-300 ease-out supports-[backdrop-filter]:bg-choco/90 motion-reduce:transition-none dark:bg-[#140c08]/95 ${
          scrolled
            ? "mt-2 w-[92%] rounded-[20px] border border-white/10 shadow-[0_10px_30px_-10px_rgba(48,32,24,0.55)]"
            : "mt-0 w-full rounded-none border border-transparent shadow-md"
        }`}
      >
      <div
        className={`container-site flex items-center justify-between gap-3 transition-[height] duration-300 ease-out motion-reduce:transition-none ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          <Link href="/" className={linkCls("/")}>
            Home
          </Link>
          <Dropdown label="Tools" links={toolLinks} active={toolLinks.some((l) => l.href !== "/" && isActive(l.href))} />
          <Dropdown label="Guides" links={guideLinks} active={guideLinks.some((l) => isActive(l.href))} />
          <Link href="/blog" className={linkCls("/blog")}>
            Blog
          </Link>
          <Link href="/faq" className={linkCls("/faq")}>
            FAQ
          </Link>
          <Link href="/about" className={linkCls("/about")}>
            About
          </Link>
          <Link href="/contact" className={linkCls("/contact")}>
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <AuthorBox />
          <SearchButton />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 lg:hidden">
          <div className="container-site grid gap-1 py-4 text-white">
            <Link href="/" className="rounded-lg px-3 py-2 font-medium hover:bg-white/10">
              Home
            </Link>
            <p className="mt-2 px-3 text-xs font-semibold tracking-wider text-white/60 uppercase">Tools</p>
            {toolLinks.slice(1).map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 hover:bg-white/10">
                {l.label}
              </Link>
            ))}
            <p className="mt-2 px-3 text-xs font-semibold tracking-wider text-white/60 uppercase">Guides</p>
            {guideLinks.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 hover:bg-white/10">
                {l.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-white/10 pt-2" />
            {[
              ["/blog", "Blog"],
              ["/faq", "FAQ"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="rounded-lg px-3 py-2 font-medium hover:bg-white/10">
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
      </div>
    </header>
  );
}
