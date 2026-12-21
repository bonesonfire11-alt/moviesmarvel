import type { Metadata } from "next";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "MoviesMarvel Editorial Awards",
  description: "Annual MoviesMarvel editorial awards focused on craft, rewatch value, finale strength, and useful audience distinctions.",
  alternates: { canonical: "/awards" },
};

export default function AwardsIndexPage() {
  return (
    <>
      <PageHeader
        eyebrow="Editorial awards"
        title="MoviesMarvel Editorial Awards"
        description="Awards organized around useful viewing distinctions rather than generic popularity or engagement metrics."
        crumbs={[{ label: "Home", href: "/" }, { label: "Awards" }]}
      />
      <Container className="py-10 sm:py-14">
        <Link href="/awards/2026" className="group block max-w-3xl rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-7 transition hover:border-amber-300/40">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-200"><Trophy className="size-4" aria-hidden /> Inaugural edition</p>
          <h2 className="mt-3 font-display text-3xl font-black text-white transition group-hover:text-amber-100">The 2026 MoviesMarvel Editorial Awards</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-400">Craft, rewatchability, blockbuster execution, finale strength, and overlooked work judged through the publication&rsquo;s decision-first editorial lens.</p>
        </Link>
      </Container>
    </>
  );
}
