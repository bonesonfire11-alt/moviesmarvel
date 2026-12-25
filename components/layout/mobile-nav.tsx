"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const items = [
  { href: "/movies", label: "Movies" },
  { href: "/series", label: "Series" },
  { href: "/franchises", label: "Franchises" },
  { href: "/genres", label: "Genres" },
  { href: "/streaming", label: "Streaming" },
  { href: "/latest", label: "Latest" },
  { href: "/tonight", label: "Tonight" },
  { href: "/choose", label: "Choose For Me" },
  { href: "/watchlist", label: "Watchlist" },
  { href: "/essentials", label: "Essentials" },
  { href: "/awards", label: "Awards" },
  { href: "/reviews", label: "Reviews" },
  { href: "/best", label: "Best Of" },
  { href: "/compare", label: "Compare" },
  { href: "/explainers", label: "Explainers" },
  { href: "/guides", label: "Guides" },
  { href: "/articles", label: "Articles" },
  { href: "/authors", label: "Authors" },
  { href: "/how-we-review", label: "How We Review" },
  { href: "/about", label: "About" },
  { href: "/search", label: "Search" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-200"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      {open ? (
        <div id="mobile-navigation" className="absolute inset-x-3 top-[4.4rem] z-50 max-h-[calc(100dvh-5.4rem)] overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950 p-2.5 shadow-2xl shadow-black/60">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1">
            {items.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-[13px] font-bold leading-5 text-zinc-200 hover:bg-white/[0.07] hover:text-amber-200">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
