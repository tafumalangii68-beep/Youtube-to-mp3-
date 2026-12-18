"use client";

import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Cookie & storage consent.
 *
 * This site currently sets NO tracking or advertising cookies. It only uses
 * localStorage for your theme and for this consent choice. If you later add
 * analytics or ads, load them only when `hasConsent("analytics")` /
 * `hasConsent("advertising")` returns true.
 */
export type ConsentCategory = "analytics" | "advertising";
type Consent = { v: 1; analytics: boolean; advertising: boolean; date: string };

const KEY = "cookie-consent";
const OPEN_EVENT = "open-cookie-settings";

function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

export function hasConsent(category: ConsentCategory) {
  return readConsent()?.[category] === true;
}

export function CookieSettingsButton({ className = "hover:text-terra" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie Settings
    </button>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange?: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={!onChange}
      onClick={() => onChange?.(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:opacity-60 ${checked ? "bg-ember" : "bg-line"}`}
    >
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}

export function CookieConsent() {
  const [mode, setMode] = useState<"hidden" | "banner" | "settings">("hidden");
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setAdvertising(existing.advertising);
    } else {
      setMode("banner");
    }
    const open = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setAdvertising(c?.advertising ?? false);
      setMode("settings");
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  function save(a: boolean, ad: boolean) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, analytics: a, advertising: ad, date: new Date().toISOString() } satisfies Consent));
    } catch {
      /* storage unavailable — choice applies to this visit only */
    }
    setAnalytics(a);
    setAdvertising(ad);
    setMode("hidden");
  }

  if (mode === "hidden") return null;

  return (
    <div
      role="dialog"
      aria-modal={mode === "settings"}
      aria-labelledby="cookie-title"
      className={mode === "settings" ? "fixed inset-0 z-50 grid place-items-end bg-black/40 p-4 sm:place-items-center" : "pointer-events-none fixed inset-x-0 bottom-0 z-50 p-3 sm:p-4"}
    >
      <div className={`card pointer-events-auto mx-auto w-full p-5 ${mode === "settings" ? "max-w-lg" : "max-w-3xl"}`}>
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
          <div className="flex-1">
            <h2 id="cookie-title" className="font-display font-bold text-fg">
              {mode === "settings" ? "Cookie Settings" : "Your privacy"}
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              We use only essential browser storage (your theme and this choice). We do not currently use analytics or
              advertising cookies. Your files are never uploaded. <Link href="/privacy-policy" className="font-medium text-ember underline">Privacy Policy</Link>
            </p>
          </div>
          {mode === "settings" && (
            <button type="button" aria-label="Close" onClick={() => setMode("hidden")} className="text-muted hover:text-fg">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {mode === "settings" && (
          <ul className="mt-4 divide-y divide-line rounded-xl border border-line">
            <li className="flex items-center justify-between gap-4 p-3">
              <div>
                <p className="text-sm font-semibold text-fg">Essential</p>
                <p className="text-xs text-muted">Theme preference and consent choice. Always on.</p>
              </div>
              <Toggle checked label="Essential storage (always on)" />
            </li>
            <li className="flex items-center justify-between gap-4 p-3">
              <div>
                <p className="text-sm font-semibold text-fg">Analytics</p>
                <p className="text-xs text-muted">Anonymous usage statistics, if enabled by the site in future.</p>
              </div>
              <Toggle checked={analytics} onChange={setAnalytics} label="Analytics cookies" />
            </li>
            <li className="flex items-center justify-between gap-4 p-3">
              <div>
                <p className="text-sm font-semibold text-fg">Advertising</p>
                <p className="text-xs text-muted">Personalised ads, if enabled by the site in future.</p>
              </div>
              <Toggle checked={advertising} onChange={setAdvertising} label="Advertising cookies" />
            </li>
          </ul>
        )}

        <div className="mt-4 flex flex-wrap justify-end gap-2">
          {mode === "banner" ? (
            <>
              <button type="button" className="btn-secondary text-sm" onClick={() => setMode("settings")}>
                Settings
              </button>
              <button type="button" className="btn-secondary text-sm" onClick={() => save(false, false)}>
                Essential only
              </button>
              <button type="button" className="btn-primary px-4 py-2.5 text-sm" onClick={() => save(true, true)}>
                Accept all
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn-secondary text-sm" onClick={() => save(false, false)}>
                Reject optional
              </button>
              <button type="button" className="btn-primary px-4 py-2.5 text-sm" onClick={() => save(analytics, advertising)}>
                Save preferences
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
