"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { Movie } from "@/data/movies";
import type { Series } from "@/data/series";
import { getMovieGuidance, getSeriesGuidance, recommendationLabels } from "@/data/viewing-guidance";
import { getGenre } from "@/data/genres";
import { MovieCard } from "./cards/movie-card";
import { SeriesCard } from "./cards/series-card";

type TitleItem = Movie | Series;

function isMovie(item: TitleItem): item is Movie {
  return "runtimeMinutes" in item;
}

function timeBucket(item: TitleItem) {
  if (isMovie(item)) {
    if (item.runtimeMinutes < 130) return "short";
    if (item.runtimeMinutes <= 160) return "standard";
    return "long";
  }
  if (item.seasons <= 2) return "short";
  if (item.seasons <= 5) return "standard";
  return "long";
}

function decadeOf(item: TitleItem) {
  const year = isMovie(item) ? item.year : item.startYear;
  return `${Math.floor(year / 10) * 10}s`;
}

function guidanceFor(item: TitleItem) {
  return isMovie(item) ? getMovieGuidance(item.slug) : getSeriesGuidance(item.slug);
}

export function TitleFilterGrid({ kind, items }: { kind: "movie" | "series"; items: TitleItem[] }) {
  const [genre, setGenre] = useState("all");
  const [recommendation, setRecommendation] = useState("all");
  const [intensity, setIntensity] = useState("all");
  const [mood, setMood] = useState("all");
  const [time, setTime] = useState("all");
  const [decade, setDecade] = useState("all");

  const options = useMemo(() => {
    const values = {
      genres: new Set<string>(),
      recommendations: new Set<string>(),
      intensities: new Set<string>(),
      moods: new Set<string>(),
      times: new Set<string>(),
      decades: new Set<string>(),
    };
    for (const item of items) {
      const guidance = guidanceFor(item);
      item.genres.forEach((value) => values.genres.add(value));
      if (guidance) {
        values.recommendations.add(guidance.recommendation);
        values.intensities.add(guidance.intensity);
        guidance.mood.forEach((value) => values.moods.add(value));
      }
      values.times.add(timeBucket(item));
      values.decades.add(decadeOf(item));
    }
    return {
      genres: [...values.genres].sort(),
      recommendations: [...values.recommendations].sort(),
      intensities: [...values.intensities].sort(),
      moods: [...values.moods].sort(),
      times: [...values.times].sort(),
      decades: [...values.decades].sort(),
    };
  }, [items]);

  const filtered = useMemo(() => items.filter((item) => {
    const guidance = guidanceFor(item);
    if (genre !== "all" && !item.genres.includes(genre)) return false;
    if (recommendation !== "all" && guidance?.recommendation !== recommendation) return false;
    if (intensity !== "all" && guidance?.intensity !== intensity) return false;
    if (mood !== "all" && !guidance?.mood.includes(mood)) return false;
    if (time !== "all" && timeBucket(item) !== time) return false;
    if (decade !== "all" && decadeOf(item) !== decade) return false;
    return true;
  }), [items, genre, recommendation, intensity, mood, time, decade]);

  const hasFilters = [genre, recommendation, intensity, mood, time, decade].some((value) => value !== "all");
  const reset = () => {
    setGenre("all");
    setRecommendation("all");
    setIntensity("all");
    setMood("all");
    setTime("all");
    setDecade("all");
  };

  const selectClass = "w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm font-semibold text-zinc-200 outline-none transition focus:border-cyan-300/50";

  return (
    <div>
      <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-cyan-200"><SlidersHorizontal className="size-4" aria-hidden /> Decision filters</h2>
          {hasFilters ? (
            <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-black text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200">
              <X className="size-3.5" aria-hidden /> Reset
            </button>
          ) : null}
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <label className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">
            Genre
            <select value={genre} onChange={(event) => setGenre(event.target.value)} className={`${selectClass} mt-2`}>
              <option value="all">All genres</option>
              {options.genres.map((value) => <option key={value} value={value}>{getGenre(value)?.name ?? value}</option>)}
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">
            Recommendation
            <select value={recommendation} onChange={(event) => setRecommendation(event.target.value)} className={`${selectClass} mt-2`}>
              <option value="all">All labels</option>
              {options.recommendations.map((value) => <option key={value} value={value}>{recommendationLabels[value as keyof typeof recommendationLabels]}</option>)}
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">
            Intensity
            <select value={intensity} onChange={(event) => setIntensity(event.target.value)} className={`${selectClass} mt-2 capitalize`}>
              <option value="all">All levels</option>
              {options.intensities.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">
            Mood
            <select value={mood} onChange={(event) => setMood(event.target.value)} className={`${selectClass} mt-2 capitalize`}>
              <option value="all">All moods</option>
              {options.moods.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">
            Time cost
            <select value={time} onChange={(event) => setTime(event.target.value)} className={`${selectClass} mt-2`}>
              <option value="all">Any length</option>
              {options.times.map((value) => <option key={value} value={value}>{value === "short" ? (kind === "movie" ? "Under ~2h10" : "1–2 seasons") : value === "standard" ? (kind === "movie" ? "Standard length" : "3–5 seasons") : (kind === "movie" ? "Long commitment" : "6+ seasons")}</option>)}
            </select>
          </label>
          <label className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">
            Decade
            <select value={decade} onChange={(event) => setDecade(event.target.value)} className={`${selectClass} mt-2`}>
              <option value="all">All decades</option>
              {options.decades.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
        </div>
      </section>

      <div className="mt-7 flex items-center justify-between gap-4">
        <p className="text-sm font-bold text-zinc-400">Showing <span className="text-white">{filtered.length}</span> of {items.length} curated {kind === "movie" ? "movies" : "series"}</p>
      </div>
      {filtered.length ? (
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (kind === "movie" ? <MovieCard key={item.slug} movie={item as Movie} /> : <SeriesCard key={item.slug} item={item as Series} />))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-center">
          <h2 className="font-display text-2xl font-black text-white">No titles match that combination</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-400">Try removing one constraint. Decision-first filtering is intentionally selective, so some combinations can be empty.</p>
        </div>
      )}
    </div>
  );
}
