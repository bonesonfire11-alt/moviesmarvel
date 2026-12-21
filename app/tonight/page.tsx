import type { Metadata } from "next";
import Link from "next/link";
import { MoonStar, TimerReset } from "lucide-react";
import { CollectionSection } from "@/components/discovery/collection-section";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { tonightCollections } from "@/data/discovery";

export const metadata: Metadata = {
  title: "What to Watch Tonight — Mood-Based Movie & Series Picks",
  description: "Curated MoviesMarvel recommendations organized by mood, intensity, time cost, crowd fit, comfort, and whether you want one more episode.",
  alternates: { canonical: "/tonight" },
};

export default function TonightPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tonight guides"
        title="What should you actually watch tonight?"
        description="Mood-based decision collections for real viewing situations: low energy, mixed company, high intensity, comfort, spectacle, and the dangerous one-more-episode mood."
        crumbs={[{ label: "Home", href: "/" }, { label: "Tonight" }]}
      />
      <Container className="py-10 sm:py-14">
        <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.055] p-6">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-300"><MoonStar className="size-4" aria-hidden /> How to use this page</p>
            <h2 className="mt-2 font-display text-3xl font-black text-white">Choose the evening first, then the title</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">
              Most recommendation pages ask what is objectively best. These collections ask a more useful question: what kind of night are you having? Pick the closest mood, then compare the time cost, intensity, and commitment before pressing play.
            </p>
          </div>
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.05] p-6">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-200"><TimerReset className="size-4" aria-hidden /> Need a tighter constraint?</p>
            <p className="mt-3 text-sm leading-7 text-zinc-400">
              If time matters more than mood, use the <Link href="/time" className="font-bold text-cyan-200 underline decoration-cyan-200/30 underline-offset-4 hover:text-white">time-based guide</Link>. If you already know what you liked, use the <Link href="/next-watch" className="font-bold text-cyan-200 underline decoration-cyan-200/30 underline-offset-4 hover:text-white">next-watch chains</Link>.
            </p>
          </div>
        </section>

        <div className="mt-12">
          {tonightCollections.map((collection, index) => <CollectionSection key={collection.slug} collection={collection} first={index === 0} />)}
        </div>
      </Container>
    </>
  );
}
