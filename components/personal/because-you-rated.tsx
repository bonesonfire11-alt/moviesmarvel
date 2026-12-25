"use client";

import { useMemo } from "react";
import { Sparkles } from "lucide-react";
import { useMyRatings } from "@/lib/use-my-ratings";
import { MovieCard } from "@/components/cards/movie-card";
import { SeriesCard } from "@/components/cards/series-card";
import type { Movie } from "@/data/movies";
import type { Series } from "@/data/series";

type Props = { movies: Movie[]; series: Series[] };

/** Personalized "Because you rated…" rail. Renders nothing until the reader has rated something. */
export function BecauseYouRated({ movies, series }: Props) {
  const { mine, loaded } = useMyRatings();

  const picks = useMemo(() => {
    if (mine.length === 0) return [];
    const strong = mine.filter((r) => r.rating >= 4);
    if (strong.length === 0) return [];
    const ratedKeys = new Set(mine.map((r) => `${r.type}-${r.slug}`));
    // genres the reader demonstrably loves, weighted by enthusiasm
    const genreWeight = new Map<string, number>();
    for (const r of strong) {
      const entity = r.type === "movie" ? movies.find((m) => m.slug === r.slug) : series.find((s) => s.slug === r.slug);
      if (!entity) continue;
      for (const g of entity.genres) genreWeight.set(g, (genreWeight.get(g) ?? 0) + r.rating);
    }
    const candidates: { kind: "movie" | "series"; entity: Movie | Series; weight: number }[] = [];
    for (const m of movies) {
      if (ratedKeys.has(`movie-${m.slug}`)) continue;
      const weight = m.genres.reduce((sum, g) => sum + (genreWeight.get(g) ?? 0), 0);
      if (weight > 0) candidates.push({ kind: "movie", entity: m, weight });
    }
    for (const s of series) {
      if (ratedKeys.has(`series-${s.slug}`)) continue;
      const weight = s.genres.reduce((sum, g) => sum + (genreWeight.get(g) ?? 0), 0);
      if (weight > 0) candidates.push({ kind: "series", entity: s, weight });
    }
    return candidates.sort((a, b) => b.weight - a.weight || b.entity.editorialScore - a.entity.editorialScore).slice(0, 4);
  }, [mine, movies, series]);

  if (!loaded || picks.length === 0) return null;

  const anchor = mine.find((r) => r.rating >= 4);
  const anchorEntity = anchor ? (anchor.type === "movie" ? movies.find((m) => m.slug === anchor.slug) : series.find((s) => s.slug === anchor.slug)) : null;

  return (
    <section className="mt-14">
      <div className="flex items-center gap-3">
        <Sparkles className="size-5 text-amber-300" aria-hidden />
        <div>
          <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
            Because you rated {anchorEntity ? <span className="text-amber-300">{anchorEntity.title}</span> : "what you love"}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">Built from your own ratings — no account, no tracking beyond your votes.</p>
        </div>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {picks.map((p) =>
          p.kind === "movie" ? (
            <MovieCard key={`m-${p.entity.slug}`} movie={p.entity as Movie} />
          ) : (
            <SeriesCard key={`s-${p.entity.slug}`} item={p.entity as Series} />
          )
        )}
      </div>
    </section>
  );
}
