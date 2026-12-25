"use client";

import { useCallback, useEffect, useState } from "react";

type State = { count: number; average: number; mine: number | null };

export function StarRating({ type, slug, editorialScore }: { type: "movie" | "series"; slug: string; editorialScore?: number }) {
  const [state, setState] = useState<State | null>(null);
  const [hover, setHover] = useState(0);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/ratings?type=${type}&slug=${slug}`);
      if (!r.ok) throw new Error();
      setState(await r.json());
    } catch {
      setError(true);
    }
  }, [type, slug]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate async data fetching
    load();
  }, [load]);

  async function vote(rating: number) {
    try {
      const r = await fetch("/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, slug, rating }),
      });
      if (!r.ok) throw new Error();
      setState(await r.json());
    } catch {
      setError(true);
    }
  }

  if (error) return null;
  const display = hover || state?.mine || 0;
  const oursFive = editorialScore ? editorialScore / 2 : null;
  const divergence = oursFive != null && state && state.count > 0 ? state.average - oursFive : 0;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-sm font-black uppercase tracking-wider text-white">Rate this {type}</h3>
        {state && state.count > 0 && (
          <span className="text-xs font-bold text-amber-300">
            {state.average.toFixed(1)}/5 · {state.count} {state.count === 1 ? "rating" : "ratings"}
          </span>
        )}
      </div>
      {oursFive != null && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-xs">
          <span className="font-bold text-zinc-300">MoviesMarvel <span className="text-amber-300">★ {oursFive.toFixed(1)}</span></span>
          <span className="font-bold text-zinc-300">Readers {state && state.count > 0 ? <span className="text-cyan-300">★ {state.average.toFixed(1)}</span> : <span className="text-zinc-500">— be first</span>}</span>
          {Math.abs(divergence) >= 0.75 && (
            <span className="text-zinc-500">{divergence > 0 ? "Readers kinder than us — disagree below" : "Readers harsher than us — defend it below"}</span>
          )}
        </div>
      )}
      <div className="mt-3 flex items-center gap-1" role="radiogroup" aria-label="Your rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={state?.mine === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            onClick={() => vote(n)}
            className="p-1 text-2xl leading-none transition hover:scale-110"
          >
            <span className={n <= display ? "text-amber-400" : "text-zinc-700"}>★</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-zinc-500">
        {state?.mine ? `You rated ${state.mine}/5 — tap to change` : state && state.count > 0 ? "Add your rating" : "Be the first to rate"}
      </p>
    </div>
  );
}
