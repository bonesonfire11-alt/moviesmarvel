import type { ReactNode } from "react";
import { AlarmClock, Check, CircleGauge, Eye, HeartHandshake, Minus, RotateCcw, ShieldAlert, Sparkles, X } from "lucide-react";
import { getDecisionConfidence, recommendationLabels, type SeriesCommitment, type ViewingGuidance } from "@/data/viewing-guidance";
import { cn } from "@/lib/cn";

const recommendationStyles: Record<ViewingGuidance["recommendation"], string> = {
  essential: "border-amber-300/40 bg-amber-300/12 text-amber-200",
  recommended: "border-emerald-300/35 bg-emerald-300/10 text-emerald-200",
  conditional: "border-cyan-300/35 bg-cyan-300/10 text-cyan-200",
  skip: "border-rose-300/35 bg-rose-300/10 text-rose-200",
  "fans-only": "border-violet-300/35 bg-violet-300/10 text-violet-200",
};

function GuidanceList({ title, items, positive }: { title: string; items: string[]; positive: boolean }) {
  const Icon = positive ? Check : X;
  return (
    <div className={cn("rounded-xl border p-4", positive ? "border-emerald-300/15 bg-emerald-300/[0.045]" : "border-rose-300/15 bg-rose-300/[0.04]")}>
      <h3 className={cn("text-xs font-black uppercase tracking-[0.18em]", positive ? "text-emerald-300" : "text-rose-300")}>{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-6 text-zinc-300">
            <Icon className={cn("mt-1 size-4 shrink-0", positive ? "text-emerald-300" : "text-rose-300")} aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Meta({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-950/45 p-3.5">
      <p className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-zinc-500">{icon}{label}</p>
      <p className="mt-1.5 text-sm font-bold capitalize text-zinc-200">{value}</p>
    </div>
  );
}

export function ViewingGuidancePanel({ guidance, compact = false, commitment }: { guidance: ViewingGuidance; compact?: boolean; commitment?: SeriesCommitment }) {
  const confidence = getDecisionConfidence(guidance);
  return (
    <section className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.045] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-200"><Eye className="size-4" aria-hidden /> Quick viewing decision</p>
          <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white">Should you watch it?</h2>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <span className={cn("rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[0.16em]", recommendationStyles[guidance.recommendation])}>
            {recommendationLabels[guidance.recommendation]}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-zinc-400">{confidence.label}</span>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Meta icon={<CircleGauge className="size-3.5 text-cyan-200" aria-hidden />} label="Intensity" value={guidance.intensity} />
        <Meta icon={<AlarmClock className="size-3.5 text-cyan-200" aria-hidden />} label="Time commitment" value={guidance.timeCommitment} />
        <Meta icon={<RotateCcw className="size-3.5 text-cyan-200" aria-hidden />} label="Rewatch value" value={guidance.rewatchValue} />
        <Meta icon={<ShieldAlert className="size-3.5 text-cyan-200" aria-hidden />} label="Content notes" value={guidance.contentNotes.slice(0, 2).join(", ")} />
      </div>

      {!compact ? (
        <>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <GuidanceList title="Watch it if" items={guidance.watchIf} positive />
            <GuidanceList title="Skip it if" items={guidance.skipIf} positive={false} />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {guidance.mood.map((mood) => (
              <span key={mood} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 text-xs font-bold capitalize text-zinc-300">
                <Sparkles className="size-3 text-amber-300" aria-hidden /> {mood}
              </span>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          {guidance.mood.map((mood) => (
            <span key={mood} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 text-xs font-bold capitalize text-zinc-300">
              <HeartHandshake className="size-3 text-amber-300" aria-hidden /> {mood}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-3">
        <p className="rounded-lg border border-white/10 bg-white/[0.035] p-3 text-xs leading-5 text-zinc-400"><span className="font-black uppercase tracking-[0.13em] text-cyan-200">Decision confidence:</span> {confidence.explanation}</p>
        {commitment ? (
          <p className="rounded-lg border border-white/10 bg-white/[0.035] p-3 text-xs leading-5 text-zinc-400"><span className="font-black uppercase tracking-[0.13em] text-amber-300">{commitment.label}:</span> {commitment.note}</p>
        ) : null}
        {guidance.versionNote ? (
          <p className="rounded-lg border border-violet-300/20 bg-violet-300/[0.05] p-3 text-xs leading-5 text-zinc-400"><span className="font-black uppercase tracking-[0.13em] text-violet-200">Best version:</span> {guidance.versionNote}</p>
        ) : null}
      </div>

      <p className="mt-5 flex gap-2 text-xs leading-5 text-zinc-500">
        <Minus className="mt-0.5 size-3 shrink-0" aria-hidden />
        This is a MoviesMarvel editorial recommendation, not an aggregated critic score, imported rating, or audience average.
      </p>
    </section>
  );
}
