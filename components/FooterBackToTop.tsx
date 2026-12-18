"use client";

import { ArrowUp } from "lucide-react";

/** Circular orange "back to top" button shown in the footer's bottom bar. */
export function FooterBackToTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E77A35] text-white shadow-[0_6px_16px_-6px_rgba(231,122,53,0.7)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E77A35]"
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}
