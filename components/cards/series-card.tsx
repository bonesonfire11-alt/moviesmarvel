import Link from "next/link";
import type { Series } from "@/data/series";
import { getSeriesGuidance, recommendationLabels } from "@/data/viewing-guidance";
import { ScoreBadge } from "@/components/ui/score-badge";
import { EditorialArt } from "./editorial-art";

export function SeriesCard({ item }: { item: Series }) {
  const years = item.endYear ? `${item.startYear}–${item.endYear}` : `${item.startYear}–present`;
  const guidance = getSeriesGuidance(item.slug);
  return (
    <Link
      href={`/series/${item.slug}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.065]"
    >
      <div className="aspect-[16/10] border-b border-white/10">
        <EditorialArt title={item.title} eyebrow={`${years} · Series`} palette={item.palette} image={item.image} compact />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-black leading-tight text-white group-hover:text-amber-200">{item.title}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
              {item.seasons} season{item.seasons === 1 ? "" : "s"} · {item.network}
            </p>
            {guidance ? <p className="mt-2 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.13em] text-cyan-200">{recommendationLabels[guidance.recommendation]}</p> : null}
          </div>
          <ScoreBadge score={item.editorialScore} />
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-400">{item.logline}</p>
      </div>
    </Link>
  );
}
