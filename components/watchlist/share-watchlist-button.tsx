"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import type { WatchlistEntry } from "./watchlist-button";

export function ShareWatchlistButton({ entries }: { entries: WatchlistEntry[] }) {
  const [state, setState] = useState<"idle" | "sharing" | "done" | "error">("idle");
  const [url, setUrl] = useState("");

  async function share() {
    setState("sharing");
    try {
      const r = await fetch("/api/watchlist-share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error();
      const full = `${window.location.origin}${data.url}`;
      setUrl(full);
      try {
        await navigator.clipboard.writeText(full);
      } catch {
        // clipboard is best-effort; the visible link is the fallback
      }
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <span className="inline-flex flex-wrap items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5 font-black text-emerald-200">
          <Check className="size-3.5" aria-hidden /> Link copied
        </span>
        <a href={url} className="break-all font-bold text-amber-300 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-200">{url}</a>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={share}
      disabled={state === "sharing"}
      className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-xs font-black text-amber-200 transition hover:border-amber-300/60 disabled:opacity-50"
    >
      {state === "error" ? <><Link2 className="size-3.5" aria-hidden /> Failed — retry</> : <><Share2 className="size-3.5" aria-hidden /> {state === "sharing" ? "Sharing…" : "Share list"}</>}
    </button>
  );
}
