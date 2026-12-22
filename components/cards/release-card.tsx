import Link from "next/link";
import { movies } from "@/data/movies";
import type { ReleaseRadarItem } from "@/data/release-radar";
import { series } from "@/data/series";
import { EditorialArt } from "./editorial-art";

export function ReleaseCard({ item }: { item: ReleaseRadarItem }) {
  const linkedSlug = item.href?.split("/").filter(Boolean).pop();
  const linkedVisual = item.type === "movie" ? movies.find((movie) => movie.slug === linkedSlug) : series.find((show) => show.slug === linkedSlug);
  const checkedLabel = new Date(`${item.verification.lastCheckedAt}T00:00:00.000Z`).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const verificationLabel = item.verification.state === "confirmed" ? "Confirmed" : item.verification.state === "delayed" ? "Delayed" : item.verification.state === "rumored" ? "Rumored" : "Unverified";
  const verificationClass = item.verification.state === "confirmed" ? "border-emerald-300/25 bg-emerald-300/10 text-emerald-200" : item.verification.state === "delayed" ? "border-amber-300/25 bg-amber-300/10 text-amber-200" : "border-rose-300/25 bg-rose-300/10 text-rose-200";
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
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.14em]">
          <span className={`rounded-full border px-2 py-1 ${verificationClass}`}>{verificationLabel}</span>
          <span className="text-zinc-500">Checked {checkedLabel} · {item.verification.sourceName}</span>
        </div>
        {item.verification.note ? <p className="mt-2 text-xs leading-5 text-zinc-500">{item.verification.note}</p> : null}
        {item.releaseGuidance ? (
          <div className="mt-4 rounded-lg border border-cyan-300/20 bg-cyan-300/[0.055] p-3.5">
            <p className="text-[10px] font-black uppercase tracking-[0.16em] text-cyan-200">Skip or stream guidance</p>
            <p className="mt-1 text-sm font-black text-white">{item.releaseGuidance.label}</p>
            <div className="mt-3 grid gap-3 text-xs leading-5 text-zinc-400">
              <p><span className="font-black text-emerald-300">Watch now if:</span> {(item.releaseGuidance.watchNowIf[0] ?? "You are already interested").toLowerCase()}</p>
              <p><span className="font-black text-amber-300">Wait if:</span> {(item.releaseGuidance.waitIf[0] ?? "You are unsure").toLowerCase()}</p>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );

  return item.href ? <Link href={item.href} className="group block h-full">{body}</Link> : body;
}
