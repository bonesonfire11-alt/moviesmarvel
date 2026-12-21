import Link from "next/link";
import { ArrowRight, MonitorPlay, Popcorn } from "lucide-react";
import type { DiscoveryPick } from "@/data/discovery";
import { movies } from "@/data/movies";
import { series } from "@/data/series";
import { getMovieGuidance, getSeriesGuidance, recommendationLabels } from "@/data/viewing-guidance";
import { formatRuntime } from "@/lib/content";
import { EditorialArt } from "./editorial-art";

export function resolveDiscoveryPick(pick: DiscoveryPick) {
  if (pick.type === "movie") {
    const movie = movies.find((item) => item.slug === pick.slug);
    if (!movie) return null;
    const guidance = getMovieGuidance(movie.slug);
    return {
      href: `/movies/${movie.slug}`,
      title: movie.title,
      image: movie.image,
      palette: movie.palette,
      eyebrow: `${movie.year} · ${formatRuntime(movie.runtimeMinutes)}`,
      score: movie.editorialScore,
      recommendation: guidance ? recommendationLabels[guidance.recommendation] : undefined,
      kind: "Movie",
    };
  }
  const item = series.find((entry) => entry.slug === pick.slug);
  if (!item) return null;
  const guidance = getSeriesGuidance(item.slug);
  const years = item.endYear ? `${item.startYear}–${item.endYear}` : `${item.startYear}–present`;
  return {
    href: `/series/${item.slug}`,
    title: item.title,
    image: item.image,
    palette: item.palette,
    eyebrow: `${years} · ${item.seasons} season${item.seasons === 1 ? "" : "s"}`,
    score: item.editorialScore,
    recommendation: guidance ? recommendationLabels[guidance.recommendation] : undefined,
    kind: "Series",
  };
}

export function DiscoveryPickCard({ pick }: { pick: DiscoveryPick }) {
  const item = resolveDiscoveryPick(pick);
  if (!item) return null;
  const Icon = pick.type === "movie" ? Popcorn : MonitorPlay;
  return (
    <Link href={item.href} className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.065]">
      <div className="aspect-[16/9] border-b border-white/10">
        <EditorialArt title={item.title} eyebrow={item.eyebrow} palette={item.palette} image={item.image} compact />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.15em] text-zinc-500">
          <span className="inline-flex items-center gap-1.5 text-amber-300"><Icon className="size-3.5" aria-hidden /> {item.kind}</span>
          {item.recommendation ? <span className="rounded-full border border-white/10 px-2 py-0.5 text-zinc-400">{item.recommendation}</span> : null}
          <span className="ml-auto text-zinc-300">{item.score.toFixed(1)}/10</span>
        </div>
        <h3 className="mt-3 font-display text-xl font-black leading-tight text-white transition group-hover:text-amber-200">{item.title}</h3>
        {pick.meta ? <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-cyan-200/80">{pick.meta}</p> : null}
        <p className="mt-3 text-sm leading-6 text-zinc-400">{pick.reason}</p>
        <p className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-black text-amber-300">
          Open decision page <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
        </p>
      </div>
    </Link>
  );
}
