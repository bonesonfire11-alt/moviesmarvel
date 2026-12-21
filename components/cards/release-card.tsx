import Link from "next/link";
import { movies } from "@/data/movies";
import type { ReleaseRadarItem } from "@/data/release-radar";
import { series } from "@/data/series";
import { EditorialArt } from "./editorial-art";

export function ReleaseCard({ item }: { item: ReleaseRadarItem }) {
  const linkedSlug = item.href?.split("/").filter(Boolean).pop();
  const linkedVisual = item.type === "movie" ? movies.find((movie) => movie.slug === linkedSlug) : series.find((show) => show.slug === linkedSlug);
  const body = (
    <article className="h-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.065]">
      <div className="aspect-[16/9] border-b border-white/10">
        <EditorialArt title={item.title} eyebrow={item.type === "movie" ? "Movie" : "Series"} palette={item.palette} image={item.image ?? linkedVisual?.image} compact />
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em]">
          <span className={item.status === "out-now" ? "text-emerald-300" : "text-amber-300"}>{item.status === "out-now" ? "Out now" : "Coming soon"}</span>
          <span className="text-zinc-500">{item.dateLabel}</span>
        </div>
        <h3 className="mt-3 font-display text-xl font-black text-white">{item.title}</h3>
        <p className="mt-2 text-sm font-bold text-cyan-200">{item.format}{item.platform ? ` · ${item.platform}` : ""}</p>
        <p className="mt-3 text-sm leading-6 text-zinc-400">{item.note}</p>
      </div>
    </article>
  );

  return item.href ? <Link href={item.href} className="group block h-full">{body}</Link> : body;
}
