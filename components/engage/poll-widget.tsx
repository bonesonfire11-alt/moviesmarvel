"use client";

import { useCallback, useEffect, useState } from "react";

type Result = { option_index: number; count: number };
type State = {
  poll: { slug: string; question: string; options: string[] };
  results: Result[];
  total: number;
  mine: number | null;
};

export function PollWidget({ slug }: { slug: string }) {
  const [state, setState] = useState<State | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/polls?slug=${slug}`);
      if (!r.ok) throw new Error();
      setState(await r.json());
    } catch {
      setError(true);
    }
  }, [slug]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate async data fetching
    load();
  }, [load]);

  async function vote(optionIndex: number) {
    try {
      const r = await fetch("/api/polls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, optionIndex }),
      });
      if (!r.ok) throw new Error();
      const data = await r.json();
      setState((s) => (s ? { ...s, results: data.results, total: data.total, mine: data.mine } : s));
    } catch {
      setError(true);
    }
  }

  if (error || !state) return null;
  const { poll, results, total, mine } = state;
  const voted = mine !== null;

  return (
    <div className="rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-400/[0.07] to-transparent p-5">
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-300/80">Reader poll</p>
      <h3 className="mt-1 font-display text-lg font-black leading-snug text-white">{poll.question}</h3>
      <div className="mt-4 space-y-2">
        {poll.options.map((opt, i) => {
          const count = results.find((r) => r.option_index === i)?.count ?? 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          const isMine = mine === i;
          return voted ? (
            <div key={opt} className="relative overflow-hidden rounded-lg border border-white/10">
              <div className="absolute inset-y-0 left-0 bg-amber-400/20 transition-all" style={{ width: `${pct}%` }} />
              <div className="relative flex items-center justify-between px-3 py-2 text-sm">
                <span className={isMine ? "font-bold text-amber-200" : "text-zinc-300"}>
                  {opt} {isMine && "✓"}
                </span>
                <span className="text-xs font-bold text-zinc-400">{pct}%</span>
              </div>
            </div>
          ) : (
            <button
              key={opt}
              type="button"
              onClick={() => vote(i)}
              className="w-full rounded-lg border border-white/10 px-3 py-2 text-left text-sm font-bold text-zinc-200 transition hover:border-amber-300/40 hover:bg-amber-400/10"
            >
              {opt}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-zinc-500">
        {total} {total === 1 ? "vote" : "votes"}{voted ? " — tap again to change your vote" : ""}
      </p>
    </div>
  );
}
