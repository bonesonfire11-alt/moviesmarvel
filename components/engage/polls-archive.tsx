"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Vote } from "lucide-react";

type ArchivePoll = {
  slug: string;
  question: string;
  options: string[];
  active: boolean;
  createdAt: string;
  results: { optionIndex: number; count: number }[];
  total: number;
  mine: number | null;
};

export function PollsArchive() {
  const [polls, setPolls] = useState<ArchivePoll[] | null>(null);

  useEffect(() => {
    fetch("/api/polls/archive")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setPolls(d?.polls ?? []))
      .catch(() => setPolls([]));
  }, []);

  async function vote(slug: string, optionIndex: number) {
    try {
      const r = await fetch("/api/polls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, optionIndex }),
      });
      if (!r.ok) return;
      const data = await r.json();
      setPolls((ps) =>
        (ps ?? []).map((p) =>
          p.slug === slug
            ? { ...p, results: data.results.map((x: { option_index: number; count: number }) => ({ optionIndex: x.option_index, count: x.count })), total: data.total, mine: data.mine }
            : p
        )
      );
    } catch {
      // vote failure is silent — the UI simply doesn't update
    }
  }

  if (polls === null) return <p className="text-sm text-zinc-500">Loading polls…</p>;
  if (polls.length === 0) return <p className="text-sm text-zinc-500">No polls yet — the first one is being drafted.</p>;

  const active = polls.filter((p) => p.active);
  const closed = polls.filter((p) => !p.active);

  return (
    <div className="space-y-12">
      {active.length > 0 && (
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-white"><Vote className="size-5 text-amber-300" aria-hidden /> Open now</h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {active.map((p) => <PollCard key={p.slug} poll={p} onVote={vote} />)}
          </div>
        </div>
      )}
      {closed.length > 0 && (
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-white"><CheckCircle2 className="size-5 text-zinc-500" aria-hidden /> Final verdicts</h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {closed.map((p) => <PollCard key={p.slug} poll={p} onVote={vote} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function PollCard({ poll, onVote }: { poll: ArchivePoll; onVote: (slug: string, i: number) => void }) {
  const voted = poll.mine !== null;
  const leader = poll.results.reduce<{ optionIndex: number; count: number } | null>(
    (best, r) => (r.count > (best?.count ?? -1) ? r : best),
    null
  );
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-black leading-snug text-white">{poll.question}</h3>
        {!poll.active && <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-zinc-500">Closed</span>}
      </div>
      {!poll.active && leader !== null && poll.total > 0 && (
        <p className="mt-2 text-sm text-amber-200/90">
          Verdict: <strong>{poll.options[leader.optionIndex]}</strong> took it with {Math.round((leader.count / poll.total) * 100)}% of {poll.total} votes.
        </p>
      )}
      <div className="mt-4 space-y-2">
        {poll.options.map((opt, i) => {
          const count = poll.results.find((r) => r.optionIndex === i)?.count ?? 0;
          const pct = poll.total > 0 ? Math.round((count / poll.total) * 100) : 0;
          const isMine = poll.mine === i;
          const showBars = voted || !poll.active;
          return showBars ? (
            <div key={opt} className="relative overflow-hidden rounded-lg border border-white/10">
              <div className="absolute inset-y-0 left-0 bg-amber-400/20 transition-all" style={{ width: `${pct}%` }} />
              <div className="relative flex items-center justify-between px-3 py-2 text-sm">
                <span className={isMine ? "font-bold text-amber-200" : "text-zinc-300"}>{opt} {isMine && "✓"}</span>
                <span className="text-xs font-bold text-zinc-400">{pct}%</span>
              </div>
            </div>
          ) : (
            <button
              key={opt}
              type="button"
              onClick={() => onVote(poll.slug, i)}
              className="w-full rounded-lg border border-white/10 px-3 py-2 text-left text-sm font-bold text-zinc-200 transition hover:border-amber-300/40 hover:bg-amber-400/10"
            >
              {opt}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-zinc-500">{poll.total} {poll.total === 1 ? "vote" : "votes"}</p>
    </div>
  );
}
