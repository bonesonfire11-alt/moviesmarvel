"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Scale, Star, TrendingUp } from "lucide-react";
import { useMyRatings } from "@/lib/use-my-ratings";
import { EditorialArt } from "@/components/cards/editorial-art";
import type { Movie } from "@/data/movies";
import type { Series } from "@/data/series";

type Props = { movies: Movie[]; series: Series[] };

export function TasteProfile({ movies, series }: Props) {
  const { mine, globalAvg, globalCount, consensus, loaded } = useMyRatings();

  const profile = useMemo(() => {
    if (mine.length === 0) return null;
    const entityOf = (type: string, slug: string) =>
      type === "movie" ? movies.find((m) => m.slug === slug) : series.find((s) => s.slug === slug);

    const rated = mine
      .map((r) => ({ ...r, entity: entityOf(r.type, r.slug) }))
      .filter((r) => r.entity);

    const myAvg = rated.reduce((s, r) => s + r.rating, 0) / rated.length;

    const genreWeight = new Map<string, number>();
    for (const r of rated) {
      for (const g of r.entity!.genres) genreWeight.set(g, (genreWeight.get(g) ?? 0) + r.rating);
    }
    const topGenres = [...genreWeight.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([g]) => g);

    // divergence: where the reader departed most from the crowd (3+ votes needed for consensus)
    const divergences = rated
      .map((r) => {
        const c = consensus.find((x) => x.type === r.type && x.slug === r.slug);
        return c ? { ...r, crowdAvg: c.avg, delta: r.rating - c.avg } : null;
      })
      .filter((d): d is NonNullable<typeof d> => Boolean(d))
      .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));

    const harshest = divergences.filter((d) => d.delta < 0).slice(0, 3);
    const mostGenerous = divergences.filter((d) => d.delta > 0).slice(0, 3);

    // hidden gems: rated 4-5 by this reader but editorially under-seen (low consensus or reader score below theirs)
    const gems = rated
      .filter((r) => r.rating >= 4)
      .map((r) => {
        const c = consensus.find((x) => x.type === r.type && x.slug === r.slug);
        return c && c.avg < r.rating ? { ...r, crowdAvg: c.avg } : null;
      })
      .filter((g): g is NonNullable<typeof g> => Boolean(g))
      .slice(0, 3);

    return { rated, myAvg, topGenres, harshest, mostGenerous, gems };
  }, [mine, consensus, movies, series]);

  if (!loaded) {
    return <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center text-sm text-zinc-500">Reading your ratings…</div>;
  }

  if (!profile) {
    return (
      <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-10 text-center">
        <Star className="mx-auto size-8 text-amber-300" aria-hidden />
        <h2 className="mt-4 font-display text-2xl font-black text-white">No ratings yet — the page is waiting for you</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-400">
          Rate any movie or series with the star widget on its page and this profile comes alive: your genres, your disagreements with the crowd, your hidden gems. No account — just your votes.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/movies" className="rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-amber-200 hover:border-amber-300/70">Rate a movie</Link>
          <Link href="/series" className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-zinc-300 hover:border-white/40">Rate a series</Link>
        </div>
      </div>
    );
  }

  const { rated, myAvg, topGenres, harshest, mostGenerous, gems } = profile;
  const harshDelta = globalAvg > 0 ? myAvg - globalAvg : 0;
  const harsher = harshDelta < -0.15;
  const kinder = harshDelta > 0.15;

  return (
    <div className="space-y-10">
      {/* headline stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Titles rated</p>
          <p className="mt-2 font-display text-4xl font-black text-white">{rated.length}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Your average</p>
          <p className="mt-2 font-display text-4xl font-black text-amber-300">{myAvg.toFixed(1)}<span className="text-lg text-zinc-500"> / 5</span></p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Against the crowd</p>
          {globalCount >= 5 ? (
            <div className="mt-2 flex items-center gap-2">
              {harsher ? <ArrowDown className="size-6 text-red-400" aria-hidden /> : kinder ? <ArrowUp className="size-6 text-emerald-400" aria-hidden /> : <Scale className="size-6 text-cyan-300" aria-hidden />}
              <p className="font-display text-xl font-black text-white">
                {harsher ? "Harsher than most" : kinder ? "More generous than most" : "Right in line"}
              </p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-zinc-500">Not enough crowd data yet — be an early voice.</p>
          )}
          {globalCount >= 5 ? <p className="mt-1 text-xs text-zinc-500">You average {myAvg.toFixed(1)} vs readers&apos; {globalAvg.toFixed(1)}</p> : null}
        </div>
      </div>

      {/* genres */}
      {topGenres.length > 0 && (
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-black text-white"><TrendingUp className="size-5 text-cyan-300" aria-hidden /> Your genres, ranked by enthusiasm</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {topGenres.map((g, i) => (
              <Link key={g} href={`/genres/${g}`} className="rounded-full border border-cyan-300/25 bg-cyan-300/[0.08] px-4 py-2 text-sm font-bold capitalize text-cyan-100 transition hover:border-cyan-300/60">
                {i + 1}. {g.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* divergences */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DivergenceCard title="Harsher than the crowd" empty="Rate a few popular titles and your contrarian takes will surface here." rows={harshest} direction="down" />
        <DivergenceCard title="More generous than the crowd" empty="Your defenses of underrated titles will surface here." rows={mostGenerous} direction="up" />
      </div>

      {/* hidden gems */}
      {gems.length > 0 && (
        <div>
          <h2 className="font-display text-xl font-black text-white">Your hidden gems — you rated them above the crowd</h2>
          <p className="mt-1 text-sm text-zinc-500">These are the takes worth defending in the comments.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {gems.map((g) => (
              <Link key={`${g.type}-${g.slug}`} href={`/${g.type === "movie" ? "movies" : "series"}/${g.slug}`} className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-amber-300/40">
                <div className="aspect-[16/9] border-b border-white/10">
                  <EditorialArt title={g.entity!.title} eyebrow={g.type === "movie" ? "Film" : "Series"} palette={g.entity!.palette} image={g.entity!.image} compact />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-black text-white group-hover:text-amber-200">{g.entity!.title}</h3>
                  <p className="mt-1 text-xs text-zinc-500">You: {g.rating}★ · Crowd: {g.crowdAvg.toFixed(1)}★</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs leading-5 text-zinc-600">
        Privacy note: this profile is derived from ratings tied to an anonymous device fingerprint (a salted hash — no account, no email, no identity). Clearing your browser footprint or switching devices starts a fresh profile.
      </p>
    </div>
  );
}

function DivergenceCard({ title, empty, rows, direction }: {
  title: string;
  empty: string;
  rows: { type: string; slug: string; rating: number; crowdAvg: number; delta: number; entity?: { title: string } }[];
  direction: "up" | "down";
}) {
  const Icon = direction === "down" ? ArrowDown : ArrowUp;
  const color = direction === "down" ? "text-red-400" : "text-emerald-400";
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h3 className={`flex items-center gap-2 font-display text-lg font-black text-white`}><Icon className={`size-4 ${color}`} aria-hidden /> {title}</h3>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-zinc-500">{empty}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map((r) => (
            <li key={`${r.type}-${r.slug}`} className="flex items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2.5">
              <Link href={`/${r.type === "movie" ? "movies" : "series"}/${r.slug}`} className="text-sm font-bold text-zinc-200 hover:text-amber-200">
                {r.entity?.title ?? r.slug}
              </Link>
              <span className="shrink-0 text-xs font-bold text-zinc-500">
                you {r.rating}★ · crowd {r.crowdAvg.toFixed(1)}★ · <span className={color}>{r.delta > 0 ? "+" : ""}{r.delta.toFixed(1)}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
