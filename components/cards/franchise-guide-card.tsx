import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import type { Franchise } from "@/data/franchises";
import { EditorialArt } from "./editorial-art";

export function FranchiseGuideCard({ franchise, compact = false }: { franchise: Franchise; compact?: boolean }) {
  return (
    <Link href={`/franchises/${franchise.slug}`} className="group block overflow-hidden rounded-xl border border-amber-300/20 bg-amber-300/[0.045] transition hover:border-amber-300/40">
      {!compact ? (
        <div className="aspect-[16/8] border-b border-white/10">
          <EditorialArt title={franchise.name} eyebrow={franchise.eyebrow} palette={franchise.palette} image={franchise.image} compact bare />
        </div>
      ) : null}
      <div className="p-5">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-amber-300">
          <Layers className="size-4" aria-hidden /> Continue the story
        </p>
        <h3 className="mt-2 font-display text-2xl font-black text-white transition group-hover:text-amber-200">{franchise.name} guide</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-400">Watch order, entry points, optional context, and what matters before the next chapter.</p>
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-black text-amber-300">
          Open franchise guide <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
        </p>
      </div>
    </Link>
  );
}
