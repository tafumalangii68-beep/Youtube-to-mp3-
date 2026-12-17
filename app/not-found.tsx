import Link from "next/link";
import type { Metadata } from "next";
import { Home } from "lucide-react";
import { ToolsGrid } from "@/components/sections";
import { SiteImage } from "@/components/SiteImage";

export const metadata: Metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <section className="container-site py-16 text-center">
        <SiteImage name="404" priority className="mx-auto mb-6 max-w-sm rounded-2xl shadow-card ring-1 ring-line" />
        <p className="font-display text-6xl font-extrabold text-terra sm:text-7xl">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-fg sm:text-3xl">This track skipped</h1>
        <p className="mx-auto mt-2 max-w-md text-muted">The page you’re looking for doesn’t exist or has moved. Try one of our tools below.</p>
        <Link href="/" className="btn-primary mt-6">
          <Home className="h-4 w-4" aria-hidden="true" /> Back to the converter
        </Link>
      </section>
      <ToolsGrid title="Popular Tools" subtitle="Free audio tools that run in your browser." />
    </>
  );
}
