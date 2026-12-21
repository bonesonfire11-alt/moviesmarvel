import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Clock3 } from "lucide-react";
import { CollectionSection } from "@/components/discovery/collection-section";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { timeCollections } from "@/data/discovery";

export const metadata: Metadata = {
  title: "Time-Based Viewing Guides — Short Movies, Weekend Series & Proper Endings",
  description: "Choose movies and series by time commitment: shorter films, weekend-friendly series, long movies worth the runtime, and completed shows with proper endings.",
  alternates: { canonical: "/time" },
};

export default function TimePage() {
  return (
    <>
      <PageHeader
        eyebrow="Time-based guides"
        title="Choose by the time you actually have"
        description="Runtime, episode load, completion status, pacing, and ending quality are practical decision factors. These collections make the cost clear before you commit."
        crumbs={[{ label: "Home", href: "/" }, { label: "Time guides" }]}
      />
      <Container className="py-10 sm:py-14">
        <section className="mb-12 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.05] p-6">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-200"><Clock3 className="size-4" aria-hidden /> Time cost is part of quality</p>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              A masterpiece can still be the wrong choice for tonight. These guides do not rank titles only by quality; they match the work to the amount of attention and time a viewer can realistically give.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-300"><CalendarClock className="size-4" aria-hidden /> Before a long series</p>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              For multi-season commitments, check the series pages for pacing, rewatch value, content notes, and similar-title guidance. Completion status matters, but ending quality matters too.
            </p>
          </div>
        </section>
        {timeCollections.map((collection, index) => <CollectionSection key={collection.slug} collection={collection} first={index === 0} />)}
        <section className="mt-14 rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-6">
          <h2 className="font-display text-2xl font-black text-white">Want the shortest path to a decision?</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">
            Use <Link href="/tonight" className="font-bold text-amber-300 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-200">Tonight</Link> for mood-first picks or <Link href="/choose" className="font-bold text-amber-300 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-200">Choose for me</Link> for a quick decision-tree recommendation.
          </p>
        </section>
      </Container>
    </>
  );
}
