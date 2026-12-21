import { AlarmClock, CircleGauge, RotateCcw, ShieldCheck } from "lucide-react";
import type { Movie } from "@/data/movies";
import type { Series } from "@/data/series";
import { getDecisionConfidence, getMovieGuidance, getSeriesGuidance, recommendationLabels } from "@/data/viewing-guidance";

export function DecisionBar({ movie, show }: { movie?: Movie; show?: Series }) {
  const guidance = movie ? getMovieGuidance(movie.slug) : show ? getSeriesGuidance(show.slug) : undefined;
  const title = movie?.title ?? show?.title;
  if (!guidance || !title) return null;
  const confidence = getDecisionConfidence(guidance);
  return (
    <section className="rounded-xl border border-cyan-300/20 bg-cyan-300/[0.05] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Quick decision</p>
          <h2 className="mt-1 font-display text-2xl font-black text-white">{title}</h2>
        </div>
        <span className="rounded-full border border-amber-300/35 bg-amber-300/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-amber-200">
          {recommendationLabels[guidance.recommendation]}
        </span>
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-lg border border-white/10 bg-zinc-950/45 p-3">
          <dt className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500"><AlarmClock className="size-3.5 text-cyan-200" aria-hidden /> Time cost</dt>
          <dd className="mt-1 text-sm font-bold text-zinc-200">{guidance.timeCommitment}</dd>
        </div>
        <div className="rounded-lg border border-white/10 bg-zinc-950/45 p-3">
          <dt className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500"><CircleGauge className="size-3.5 text-cyan-200" aria-hidden /> Intensity</dt>
          <dd className="mt-1 text-sm font-bold capitalize text-zinc-200">{guidance.intensity}</dd>
        </div>
        <div className="rounded-lg border border-white/10 bg-zinc-950/45 p-3">
          <dt className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500"><RotateCcw className="size-3.5 text-cyan-200" aria-hidden /> Rewatch</dt>
          <dd className="mt-1 text-sm font-bold capitalize text-zinc-200">{guidance.rewatchValue}</dd>
        </div>
        <div className="rounded-lg border border-white/10 bg-zinc-950/45 p-3">
          <dt className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500"><ShieldCheck className="size-3.5 text-cyan-200" aria-hidden /> Confidence</dt>
          <dd className="mt-1 text-sm font-bold text-zinc-200">{confidence.label}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs leading-5 text-zinc-500">{confidence.explanation} This is an editorial recommendation, not an imported rating or audience average.</p>
    </section>
  );
}
