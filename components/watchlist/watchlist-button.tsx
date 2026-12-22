"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { Bookmark, BookmarkCheck } from "lucide-react";

export interface WatchlistEntry {
  type: "movie" | "series";
  slug: string;
  title: string;
  href: string;
  image?: string;
  palette: [string, string, string];
  meta: string;
  score: number;
}

export const watchlistStorageKey = "moviesmarvel-watchlist-v1";

export function readWatchlist(): WatchlistEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(watchlistStorageKey) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.slug === "string" && typeof item.title === "string") : [];
  } catch {
    return [];
  }
}

export function writeWatchlist(entries: WatchlistEntry[]) {
  window.localStorage.setItem(watchlistStorageKey, JSON.stringify(entries));
  window.dispatchEvent(new Event("moviesmarvel-watchlist-changed"));
}

export function WatchlistButton({ entry }: { entry: WatchlistEntry }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(readWatchlist().some((item) => item.type === entry.type && item.slug === entry.slug));
    sync();
    window.addEventListener("moviesmarvel-watchlist-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("moviesmarvel-watchlist-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, [entry.type, entry.slug]);

  const toggle = () => {
    const entries = readWatchlist();
    const exists = entries.some((item) => item.type === entry.type && item.slug === entry.slug);
    writeWatchlist(exists ? entries.filter((item) => !(item.type === entry.type && item.slug === entry.slug)) : [entry, ...entries]);
    track(exists ? "watchlist_removed" : "watchlist_saved", { type: entry.type, slug: entry.slug });
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={saved} className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-black transition ${saved ? "border-amber-300/45 bg-amber-300/15 text-amber-200 hover:bg-amber-300/20" : "border-white/10 bg-white/[0.05] text-zinc-200 hover:border-amber-300/35 hover:text-amber-200"}`}>
      {saved ? <BookmarkCheck className="size-4" aria-hidden /> : <Bookmark className="size-4" aria-hidden />}
      {saved ? "Saved to watchlist" : "Save to watchlist"}
    </button>
  );
}
