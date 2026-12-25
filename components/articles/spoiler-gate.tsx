"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const PREF_KEY = "moviesmarvel-spoiler-open";

function readPref(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(PREF_KEY) === "1";
  } catch {
    return false;
  }
}

export function SpoilerGate({ children, label = "Reveal spoiler analysis" }: { children: ReactNode; label?: string }) {
  const [revealed, setRevealed] = useState(readPref);
  const [remembered, setRemembered] = useState(readPref);

  function reveal(remember: boolean) {
    setRevealed(true);
    if (remember) {
      try {
        window.localStorage.setItem(PREF_KEY, "1");
      } catch {
        // storage unavailable — preference simply isn't saved
      }
      setRemembered(true);
    }
  }

  function forget() {
    try {
      window.localStorage.removeItem(PREF_KEY);
    } catch {
      // ignore
    }
    setRemembered(false);
  }

  if (revealed) {
    return (
      <div>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setRevealed(false)} className="inline-flex items-center gap-2 rounded-full border border-rose-300/30 bg-rose-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.15em] text-rose-200 transition hover:border-rose-300/50">
            <EyeOff className="size-4" aria-hidden /> Hide spoilers again
          </button>
          {remembered && (
            <button type="button" onClick={forget} className="text-xs font-bold text-zinc-500 underline decoration-zinc-700 underline-offset-4 hover:text-zinc-300">
              Stop auto-revealing spoilers
            </button>
          )}
        </div>
        {children}
      </div>
    );
  }
  return (
    <div className="relative overflow-hidden rounded-2xl border border-rose-300/25 bg-rose-300/[0.045]">
      <div className="pointer-events-none max-h-72 select-none overflow-hidden opacity-25 blur-md [mask-image:linear-gradient(to_bottom,black_30%,transparent_95%)]" aria-hidden="true">{children}</div>
      <div className="absolute inset-0 flex items-center justify-center bg-zinc-950/72 p-6 backdrop-blur-sm">
        <div className="max-w-md text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-rose-200">Spoiler boundary</p>
          <h2 className="mt-2 font-display text-2xl font-black text-white">Ending and plot analysis ahead</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-400">The following sections discuss story turns, endings, or final-episode revelations. Continue only if you have watched or do not mind spoilers.</p>
          <button type="button" onClick={() => reveal(false)} className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-300 px-5 py-2.5 text-xs font-black uppercase tracking-[0.15em] text-zinc-950 transition hover:bg-rose-200">
            <Eye className="size-4" aria-hidden /> {label}
          </button>
          <button type="button" onClick={() => reveal(true)} className="mt-3 block w-full text-xs font-bold text-zinc-500 underline decoration-zinc-700 underline-offset-4 hover:text-zinc-300">
            Always reveal spoilers on this device
          </button>
        </div>
      </div>
    </div>
  );
}
