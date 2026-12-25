"use client";

import { useState } from "react";
import { BookmarkPlus, Check } from "lucide-react";
import { readWatchlist, writeWatchlist, type WatchlistEntry } from "./watchlist-button";

type SharedEntry = Omit<WatchlistEntry, "palette" | "meta"> & { palette?: [string, string, string]; meta?: string };

export function CopyWatchlistButton({ entries }: { entries: SharedEntry[] }) {
  const [state, setState] = useState<"idle" | "done">("idle");

  function copy() {
    const mine = readWatchlist();
    const keys = new Set(mine.map((e) => `${e.type}-${e.slug}`));
    const fresh = entries
      .filter((e) => !keys.has(`${e.type}-${e.slug}`))
      .map((e) => ({ ...e, palette: e.palette ?? ["#fbbf24", "#0c0f16", "#67e8f9"], meta: e.meta ?? "" }));
    writeWatchlist([...mine, ...fresh]);
    setState("done");
  }

  return (
    <button
      type="button"
      onClick={copy}
      disabled={state === "done"}
      className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-black uppercase tracking-[0.15em] text-zinc-950 transition hover:bg-amber-300 disabled:opacity-70"
    >
      {state === "done" ? <><Check className="size-4" aria-hidden /> Copied to your watchlist</> : <><BookmarkPlus className="size-4" aria-hidden /> Copy this list</>}
    </button>
  );
}
