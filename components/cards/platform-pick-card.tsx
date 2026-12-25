import Link from "next/link";
import type { PlatformPick } from "@/data/platforms";
import { getMovie } from "@/data/movies";
import { getSeries } from "@/data/series";
import { EditorialArt } from "./editorial-art";

export function PlatformPickCard({
  pick,
  accent,
  palette,
}: {
  pick: PlatformPick;
  accent: string;
  palette: [string, string, string] | string[];
}) {
  const href = pick.entitySlug ? `/${pick.entityType === "movie" ? "movies" : "series"}/${pick.entitySlug}` : null;
  const entity = pick.entitySlug
    ? pick.entityType === "movie"
      ? getMovie(pick.entitySlug)
      : getSeries(pick.entitySlug)
    : undefined;
  const entityImage = entity?.image;
  const entityPalette = entity?.palette;
  const inner = (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.065]">
      <div className="relative aspect-[16/10] border-b border-white/10">
        <EditorialArt title={pick.title} eyebrow={`${pick.year}`} palette={entityPalette ?? palette} image={entityImage} compact />
        {pick.trending && (
          <span className="absolute right-2.5 top-2.5 z-10 rounded-full bg-amber-400/90 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-zinc-950">
            trending
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-black leading-tight text-white group-hover:text-amber-200">{pick.title}</h3>
          <span className="shrink-0 rounded-full border border-white/15 px-2 py-0.5 text-[11px] font-bold text-zinc-400">{pick.year}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {pick.genres.slice(0, 3).map((g) => (
            <span key={g} className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider" style={{ backgroundColor: `${accent}22`, color: accent }}>
              {g}
            </span>
          ))}
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{pick.note}</p>
        {href ? (
          <span className="mt-3 text-xs font-bold uppercase tracking-wider text-amber-300 transition group-hover:text-amber-200">
            Read our coverage →
          </span>
        ) : (
          <span className="mt-3 text-[11px] font-bold uppercase tracking-wider text-zinc-600">
            Full coverage in progress
          </span>
        )}
      </div>
    </div>
  );
  return href ? <Link href={href} className="block h-full">{inner}</Link> : inner;
}
