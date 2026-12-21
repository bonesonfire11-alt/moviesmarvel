import type { Metadata } from "next";
import Link from "next/link";
import { Award, Trophy } from "lucide-react";
import { DiscoveryPickCard } from "@/components/cards/discovery-pick-card";
import type { DiscoveryPick } from "@/data/discovery";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "The 2026 MoviesMarvel Editorial Awards",
  description: "The inaugural MoviesMarvel editorial awards: craft, rewatch value, finale strength, blockbuster execution, and overlooked work chosen by editorial judgment rather than engagement metrics.",
  alternates: { canonical: "/awards/2026" },
};

const awards: { category: string; note: string; winner: DiscoveryPick; runnersUp: DiscoveryPick[] }[] = [
  {
    category: "Best blockbuster craft",
    note: "For large-scale filmmaking where spectacle is organized, legible, and emotionally meaningful rather than merely loud.",
    winner: { type: "movie", slug: "mad-max-fury-road", reason: "A benchmark for action geography, practical momentum, editing clarity, and visual storytelling.", meta: "Winner" },
    runnersUp: [
      { type: "movie", slug: "dune-part-two", reason: "Monumental sound and image design with unusual moral weight.", meta: "Runner-up" },
      { type: "movie", slug: "top-gun-maverick", reason: "Exceptionally clean aerial action and audience-friendly emotional construction.", meta: "Runner-up" },
    ],
  },
  {
    category: "Best long-form television commitment",
    note: "For a multi-season series whose total time cost is justified by cumulative payoff rather than reputation alone.",
    winner: { type: "series", slug: "breaking-bad", reason: "The clearest combination of escalation, character consequence, accessibility, and finale strength.", meta: "Winner" },
    runnersUp: [
      { type: "series", slug: "better-call-saul", reason: "Slower and more demanding, but extraordinarily disciplined in its tragedy.", meta: "Runner-up" },
      { type: "series", slug: "dark", reason: "A complete puzzle-box series that actually closes its causal loop.", meta: "Runner-up" },
    ],
  },
  {
    category: "Best finale strength",
    note: "For endings that clarify or complete the work rather than merely stopping it.",
    winner: { type: "series", slug: "better-call-saul", reason: "A finale that completes the moral tragedy with patience, specificity, and emotional discipline.", meta: "Winner" },
    runnersUp: [
      { type: "series", slug: "breaking-bad", reason: "A decisive conclusion to escalation and self-mythology.", meta: "Runner-up" },
      { type: "series", slug: "the-wire", reason: "An ending that completes the institutional argument rather than offering false comfort.", meta: "Runner-up" },
    ],
  },
  {
    category: "Most rewatchable",
    note: "For work that remains pleasurable or reveals more craft on repeat viewing.",
    winner: { type: "series", slug: "the-office-us", reason: "Uneven but exceptionally easy to revisit because short episodes and character familiarity lower the cost of rewatching.", meta: "Winner" },
    runnersUp: [
      { type: "movie", slug: "spider-man-across-the-spider-verse", reason: "Dense visual invention makes repeat viewing materially rewarding.", meta: "Runner-up" },
      { type: "movie", slug: "the-shawshank-redemption", reason: "A durable, humane classic whose emotional construction remains satisfying.", meta: "Runner-up" },
    ],
  },
  {
    category: "Best visually dense film",
    note: "For filmmaking where image design, editing, movement, and texture carry meaning.",
    winner: { type: "movie", slug: "spider-man-across-the-spider-verse", reason: "The most visually inventive large-scale animated film in the current database, with style changes tied to character and emotional stakes.", meta: "Winner" },
    runnersUp: [
      { type: "movie", slug: "everything-everywhere-all-at-once", reason: "Maximalist editing and design used in service of an intimate emotional argument.", meta: "Runner-up" },
      { type: "movie", slug: "dune-part-two", reason: "Monumental compositions and sound-image immersion with rare scale discipline.", meta: "Runner-up" },
    ],
  },
  {
    category: "Best overlooked or undervalued pick",
    note: "For a title readers may skip because of franchise position, muted marketing, or misleading expectations.",
    winner: { type: "series", slug: "widows-bay", reason: "A compact atmospheric mystery that benefits from being approached as a mood piece rather than a twist machine.", meta: "Winner" },
    runnersUp: [
      { type: "movie", slug: "fatherland", reason: "A compact conspiracy thriller whose efficiency is easy to underestimate.", meta: "Runner-up" },
      { type: "series", slug: "industry", reason: "Sharper and more controlled than its abrasive surface initially suggests.", meta: "Runner-up" },
    ],
  },
];

export default function Awards2026Page() {
  return (
    <>
      <PageHeader
        eyebrow="Inaugural editorial awards"
        title="The 2026 MoviesMarvel Editorial Awards"
        description="Awards chosen through editorial judgment around craft, time value, rewatchability, finale strength, and audience fit. They are not popularity contests, audience-vote widgets, or engagement bait."
        crumbs={[{ label: "Home", href: "/" }, { label: "Awards 2026" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="mb-10 max-w-4xl rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-6">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-200"><Trophy className="size-4" aria-hidden /> Editorial method</p>
          <p className="mt-3 text-sm leading-7 text-zinc-300">
            These awards are intentionally narrow. They reward useful distinctions — time cost, completion confidence, craft, and repeat value — rather than pretending one title can be objectively best for every viewer. Winners are selected from titles currently covered deeply enough by MoviesMarvel to support a judgment.
          </p>
        </div>
        <div className="space-y-12">
          {awards.map((award) => (
            <section key={award.category}>
              <div className="mb-5 max-w-3xl">
                <h2 className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-200"><Award className="size-4" aria-hidden /> {award.category}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{award.note}</p>
              </div>
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-1"><DiscoveryPickCard pick={award.winner} /></div>
                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
                  {award.runnersUp.map((pick) => <DiscoveryPickCard key={`${pick.type}-${pick.slug}`} pick={pick} />)}
                </div>
              </div>
            </section>
          ))}
        </div>
        <div className="mt-12 rounded-xl border border-white/10 bg-white/[0.04] p-5 text-sm leading-7 text-zinc-400">
          Looking for a stricter canon rather than awards context? Visit the <Link href="/essentials" className="font-bold text-amber-200 hover:text-amber-100">MoviesMarvel Essentials</Link>.
        </div>
      </Container>
    </>
  );
}
