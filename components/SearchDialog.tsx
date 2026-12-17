"use client";

import { useRouter } from "next/navigation";
import { CornerDownLeft, FileText, CircleHelp, Search, Wrench, BookOpen, X } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { popularSearches, searchSite, type SearchItem } from "@/lib/search-index";

const typeIcon = { Tool: Wrench, Guide: BookOpen, Page: FileText, FAQ: CircleHelp } as const;

function Highlight({ text, query }: { text: string; query: string }) {
  const terms = query.trim().split(/\s+/).filter(Boolean).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!terms.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${terms.join("|")})`, "gi"));
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded bg-peach px-0.5 text-ember dark:bg-accent-soft">
            {p}
          </mark>
        ) : (
          p
        ),
      )}
    </>
  );
}

export function SearchButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        title="Search (Ctrl+K)"
        className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <Search className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>
      {/* Portal to <body>: the sticky header's backdrop-filter would otherwise trap `position: fixed`. */}
      {open && createPortal(<SearchDialog onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => (query.trim() ? searchSite(query) : popularSearches), [query]);

  useEffect(() => {
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = useCallback(
    (item: SearchItem) => {
      onClose();
      const [path, hash] = item.href.split("#");
      // Same page + anchor: set the hash directly so `hashchange` listeners (FAQ opener) fire.
      if (hash && path === window.location.pathname) window.location.hash = hash;
      else router.push(item.href);
    },
    [onClose, router],
  );

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 p-4 pt-[10vh] backdrop-blur-sm" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the site"
        className="card w-full max-w-xl overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls={`${id}-list`}
            aria-activedescendant={results[active] ? `${id}-opt-${active}` : undefined}
            aria-autocomplete="list"
            placeholder="Search tools, guides and FAQs…"
            className="h-14 w-full min-w-0 bg-transparent text-base text-fg outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="rounded-md p-1 text-muted hover:text-fg">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <p className="px-3 pt-2 pb-1 text-xs font-semibold tracking-wider text-muted uppercase">
            {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular"}
          </p>
          {results.length ? (
            <ul ref={listRef} id={`${id}-list`} role="listbox" aria-label="Search results">
              {results.map((r, i) => {
                const Icon = typeIcon[r.type];
                return (
                  <li
                    key={`${r.href}-${r.title}`}
                    id={`${id}-opt-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={i === active}
                    onMouseMove={() => setActive(i)}
                    onClick={() => go(r)}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 transition ${i === active ? "bg-accent-soft" : ""}`}
                  >
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-b from-terra to-ember text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="truncate font-semibold text-fg">
                          <Highlight text={r.title} query={query} />
                        </span>
                        <span className="shrink-0 rounded-full border border-line px-1.5 text-[10px] font-semibold text-muted">{r.type}</span>
                      </span>
                      <span className="line-clamp-2 text-sm text-muted">{r.description}</span>
                    </span>
                    {i === active && <CornerDownLeft className="mt-1 hidden h-4 w-4 shrink-0 text-muted sm:block" aria-hidden="true" />}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="px-3 py-8 text-center text-sm text-muted">
              No results for “{query}”. Try “MP4”, “bitrate” or “privacy”.
            </p>
          )}
        </div>

        <div className="hidden items-center gap-4 border-t border-line px-4 py-2 text-[11px] text-muted sm:flex">
          <span><kbd className="rounded border border-line px-1">↑</kbd> <kbd className="rounded border border-line px-1">↓</kbd> navigate</span>
          <span><kbd className="rounded border border-line px-1">Enter</kbd> open</span>
          <span><kbd className="rounded border border-line px-1">Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
