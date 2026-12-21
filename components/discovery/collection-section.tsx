import type { DiscoveryCollection } from "@/data/discovery";
import { DiscoveryPickCard } from "@/components/cards/discovery-pick-card";

export function CollectionSection({ collection, first = false }: { collection: DiscoveryCollection; first?: boolean }) {
  return (
    <section id={collection.slug} className={first ? "" : "mt-14 border-t border-white/10 pt-12"}>
      <div className="max-w-3xl">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">{collection.eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl">{collection.title}</h2>
        <p className="mt-3 text-sm leading-7 text-zinc-400">{collection.description}</p>
      </div>
      <div className="mt-7 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {collection.picks.map((pick) => <DiscoveryPickCard key={`${collection.slug}-${pick.type}-${pick.slug}`} pick={pick} />)}
      </div>
    </section>
  );
}
