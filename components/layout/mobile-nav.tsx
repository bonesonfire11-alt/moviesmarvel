"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const items = [
  { href: "/movies", label: "Movies" },
  { href: "/series", label: "Series" },
  { href: "/franchises", label: "Franchises" },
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
  { href: "/authors", label: "Authors" },
  { href: "/how-we-review", label: "How We Review" },
  { href: "/about", label: "About" },
  { href: "/search", label: "Search" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpen((value) => !value)} className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-200" aria-expanded={open} aria-label="Toggle navigation">
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      {open ? (
        <div className="absolute inset-x-4 top-[4.4rem] z-50 rounded-2xl border border-white/10 bg-zinc-950/98 p-3 shadow-2xl shadow-black/50">
          {items.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-bold text-zinc-200 hover:bg-white/[0.07] hover:text-amber-200">
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
