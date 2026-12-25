"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BookmarkX, Compass, Trash2 } from "lucide-react";
import { EditorialArt } from "@/components/cards/editorial-art";
import { readWatchlist, writeWatchlist, type WatchlistEntry } from "./watchlist-button";
import { ShareWatchlistButton } from "./share-watchlist-button";

export function WatchlistClient() {
  const [entries, setEntries] = useState<WatchlistEntry[] | null>(null);

  useEffect(() => {
    const sync = () => setEntries(readWatchlist());
    sync();
    window.addEventListener("moviesmarvel-watchlist-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("moviesmarvel-watchlist-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (entries === null) {
    return <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-sm text-zinc-400">Loading your local watchlist…</div>;
  }

  if (!entries.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <h2 className="font-display text-3xl font-black text-white">Your watchlist is empty</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
          Save movies or series from their decision pages. The list stays in this browser through local storage; there are no accounts, fake social counts, or hidden sync claims.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/tonight" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-2.5 text-xs font-black uppercase tracking-[0.15em] text-zinc-950 transition hover:bg-amber-200"><Compass className="size-4" aria-hidden /> Find something tonight</Link>
          <Link href="/movies" className="rounded-full border border-white/10 px-5 py-2.5 text-xs font-black uppercase tracking-[0.15em] text-zinc-200 transition hover:border-amber-300/40 hover:text-amber-200">Browse movies</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
        <p className="text-sm text-zinc-400"><span className="font-black text-white">{entries.length}</span> saved title{entries.length === 1 ? "" : "s"} in this browser</p>
        <ShareWatchlistButton entries={entries} />
        <button type="button" onClick={() => writeWatchlist([])} className="inline-flex items-center gap-2 rounded-full border border-rose-300/25 px-3 py-1.5 text-xs font-black text-rose-200 transition hover:border-rose-300/50">
          <Trash2 className="size-3.5" aria-hidden /> Clear list
        </button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <article key={`${entry.type}-${entry.slug}`} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
            <Link href={entry.href} className="group block">
              <div className="aspect-[16/9] border-b border-white/10">
                <EditorialArt title={entry.title} eyebrow={entry.type === "movie" ? "Movie" : "Series"} palette={entry.palette} image={entry.image} compact />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-black text-white transition group-hover:text-amber-200">{entry.title}</h2>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{entry.meta}</p>
                  </div>
                  <span className="text-sm font-black text-amber-300">{entry.score.toFixed(1)}</span>
                </div>
              </div>
            </Link>
            <div className="border-t border-white/10 p-4">
              <button type="button" onClick={() => writeWatchlist(readWatchlist().filter((item) => !(item.type === entry.type && item.slug === entry.slug)))} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-zinc-400 transition hover:text-rose-200">
                <BookmarkX className="size-4" aria-hidden /> Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
