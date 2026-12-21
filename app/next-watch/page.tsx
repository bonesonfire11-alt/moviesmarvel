import type { Metadata } from "next";
import Link from "next/link";
import { GitBranch } from "lucide-react";
import { DiscoveryPickCard, resolveDiscoveryPick } from "@/components/cards/discovery-pick-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { nextWatchChains } from "@/data/discovery";

export const metadata: Metadata = {
  title: "What to Watch Next — If You Liked X Chains",
  description: "Curated next-watch chains that recommend movies and series according to the specific part of a title you actually enjoyed.",
  alternates: { canonical: "/next-watch" },
};

export default function NextWatchPage() {
  return (
    <>
      <PageHeader
        eyebrow="If you liked X"
        title="Choose your next watch by what you liked, not just what looks similar"
        description="Surface similarity is weak recommendation logic. These chains separate tone, pacing, structure, craft, character type, and commitment so the follow-up fits the real reason a title worked for you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Next watch" }]}
      />
      <Container className="py-10 sm:py-14">
        <section className="mb-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-300"><GitBranch className="size-4" aria-hidden /> How chains work</p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400">
            Each chain starts with a familiar title and branches toward different viewing needs. If you loved the institutional density of one show, the right next pick is different than if you loved its character tragedy. That distinction is the point.
          </p>
        </section>

        <div className="space-y-14">
          {nextWatchChains.map((chain) => {
            const source = resolveDiscoveryPick({ type: chain.sourceType, slug: chain.sourceSlug, reason: "" });
            return (
              <section key={chain.slug} id={chain.slug} className="border-t border-white/10 pt-12 first:border-t-0 first:pt-0">
                <div className="max-w-3xl">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Next-watch chain</p>
                  <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl">{chain.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{chain.description}</p>
                  {source ? (
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">
                      Starting point: <Link href={source.href} className="text-amber-300 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-200">{source.title}</Link>
                    </p>
                  ) : null}
                </div>
                <div className="mt-7 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {chain.picks.map((pick) => <DiscoveryPickCard key={`${chain.slug}-${pick.type}-${pick.slug}`} pick={pick} />)}
                </div>
              </section>
            );
          })}
        </div>
      </Container>
    </>
  );
}
