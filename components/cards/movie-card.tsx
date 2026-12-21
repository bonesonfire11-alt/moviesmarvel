import Link from "next/link";
import type { Movie } from "@/data/movies";
import { getMovieGuidance, recommendationLabels } from "@/data/viewing-guidance";
import { ScoreBadge } from "@/components/ui/score-badge";
import { EditorialArt } from "./editorial-art";

export function MovieCard({ movie }: { movie: Movie }) {
  const guidance = getMovieGuidance(movie.slug);
  return (
    <Link
      href={`/movies/${movie.slug}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.065]"
    >
      <div className="aspect-[16/10] border-b border-white/10">
        <EditorialArt title={movie.title} eyebrow={`${movie.year} · Film`} palette={movie.palette} image={movie.image} compact />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-black leading-tight text-white group-hover:text-cyan-200">{movie.title}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
              {movie.year} · {movie.certificate}
            </p>
            {guidance ? <p className="mt-2 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.13em] text-cyan-200">{recommendationLabels[guidance.recommendation]}</p> : null}
          </div>
          <ScoreBadge score={movie.editorialScore} />
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-400">{movie.logline}</p>
      </div>
    </Link>
  );
}
