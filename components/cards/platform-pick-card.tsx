import Link from "next/link";
import type { PlatformPick } from "@/data/platforms";

export function PlatformPickCard({ pick, accent }: { pick: PlatformPick; accent: string }) {
  const href = pick.entitySlug ? `/${pick.entityType === "movie" ? "movies" : "series"}/${pick.entitySlug}` : null;
  const inner = (
    <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/25 hover:bg-white/[0.05]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-black leading-snug text-white">{pick.title}</h3>
        <span className="shrink-0 rounded-full border border-white/15 px-2 py-0.5 text-[11px] font-bold text-zinc-400">{pick.year}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {pick.genres.slice(0, 3).map((g) => (
          <span key={g} className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider" style={{ backgroundColor: `${accent}22`, color: accent }}>
            {g}
          </span>
        ))}
        {pick.trending && (
          <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">trending</span>
        )}
      </div>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">{pick.note}</p>
      {href && (
        <span className="mt-3 text-xs font-bold uppercase tracking-wider text-amber-300 transition group-hover:text-amber-200">
          Read our coverage →
        </span>
      )}
    </div>
  );
  return href ? <Link href={href} className="block h-full">{inner}</Link> : inner;
}
