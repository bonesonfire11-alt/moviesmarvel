import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { CollectionSection } from "@/components/discovery/collection-section";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { startHerePaths } from "@/data/discovery";

export const metadata: Metadata = {
  title: "Start Here — Beginner Pathways into Movies & Prestige TV",
  description: "Beginner-friendly MoviesMarvel pathways for crime television, science fiction, Christopher Nolan, prestige drama, slow-burn storytelling, and short-run series.",
  alternates: { canonical: "/start-here" },
};

export default function StartHerePage() {
  return (
    <>
      <PageHeader
        eyebrow="Start here"
        title="Beginner pathways that tell you what to watch first"
        description="These are not random ranked lists. Each pathway explains where to begin, what to save for later, and when a demanding classic is more likely to reward you."
        crumbs={[{ label: "Home", href: "/" }, { label: "Start here" }]}
      />
      <Container className="py-10 sm:py-14">
        <section className="mb-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-300"><Compass className="size-4" aria-hidden /> The pathway rule</p>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400">
            Canon order is not always beginner order. Some masterpieces are demanding because they assume patience, genre familiarity, or tolerance for ambiguity. These pathways start with accessible entry points and build toward denser work only when the viewer is more likely to enjoy it.
          </p>
        </section>
        {startHerePaths.map((collection, index) => <CollectionSection key={collection.slug} collection={collection} first={index === 0} />)}
      </Container>
    </>
  );
}
