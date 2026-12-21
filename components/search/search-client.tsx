"use client";

import Link from "next/link";
import { Film, Search, Newspaper, Tv } from "lucide-react";
import { useMemo, useState } from "react";

export interface SearchItem {
  type: "movie" | "series" | "article";
  title: string;
  href: string;
  description: string;
  meta: string;
  haystack: string;
}

export function SearchClient({ items, initialQuery }: { items: SearchItem[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;
    const terms = normalized.split(/\s+/).filter(Boolean);
    return items.filter((item) => terms.every((term) => item.haystack.includes(term)));
  }, [items, query]);

  return (
    <div>
      <label htmlFor="site-search" className="text-sm font-black uppercase tracking-[0.16em] text-zinc-400">Search titles, topics, directors, and articles</label>
      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 focus-within:border-amber-300/40">
        <Search className="size-5 shrink-0 text-amber-300" aria-hidden />
        <input
          id="site-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try Dune, Nolan, sci-fi, ending explained..."
          className="h-13 w-full bg-transparent text-base text-white outline-none placeholder:text-zinc-600"
        />
      </div>
      <p className="mt-3 text-sm text-zinc-500">{results.length} result{results.length === 1 ? "" : "s"}</p>
      <div className="mt-7 grid gap-4">
        {results.map((item) => (
          <Link key={`${item.type}-${item.href}`} href={item.href} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-amber-300/35 hover:bg-white/[0.065]">
            <div className="flex items-start gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-amber-300">
                {item.type === "movie" ? <Film className="size-5" aria-hidden /> : item.type === "series" ? <Tv className="size-5" aria-hidden /> : <Newspaper className="size-5" aria-hidden />}
              </span>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-zinc-500">{item.meta}</p>
                <h2 className="mt-1 font-display text-xl font-black text-white group-hover:text-amber-200">{item.title}</h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-400">{item.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
