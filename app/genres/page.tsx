import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { genres } from "@/data/genres";
import { getArticlesByGenre, getMoviesByGenre, getSeriesByGenre } from "@/lib/content";

export const metadata: Metadata = {
  title: "Genre Hubs — Movies, Series, Reviews & Viewing Guides",
  description: "Browse MoviesMarvel genre hubs for science fiction, crime, action, drama, comedy, thriller, animation, and more.",
  alternates: { canonical: "/genres" },
};

export default function GenresPage() {
  return (
    <>
      <PageHeader
        eyebrow="Genre hubs"
        title="Browse by genre, mood, and storytelling tradition"
        description="Curated genre entry points connecting movie pages, series pages, reviews, viewing guides, and franchise context. These are editorial hubs rather than automated tag pages."
        crumbs={[{ label: "Home", href: "/" }, { label: "Genres" }]}
      />
      <Container className="py-10 sm:py-14">
        <section aria-labelledby="genre-list">
          <h2 id="genre-list" className="sr-only">All genre hubs</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {genres.map((genre) => {
              const movieCount = getMoviesByGenre(genre.slug).length;
              const seriesCount = getSeriesByGenre(genre.slug).length;
              const articleCount = getArticlesByGenre(genre.slug).length;
              return (
                <Link key={genre.slug} href={`/genres/${genre.slug}`} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/35 hover:bg-white/[0.065]">
                  <span className="absolute inset-x-0 top-0 h-1" style={{ background: genre.color }} aria-hidden />
                  <h3 className="mt-2 font-display text-2xl font-black tracking-tight text-white transition group-hover:text-amber-200">{genre.name}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-zinc-400">{genre.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                    <span className="rounded-full border border-white/10 px-2.5 py-1">{movieCount} movies</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1">{seriesCount} series</span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1">{articleCount} articles</span>
                  </div>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-black text-amber-300">Open hub <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.055] p-6">
          <h2 className="font-display text-2xl font-black text-white">How to use genre hubs</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400">
            Start with a genre when you know the broad experience you want, then use mood, time commitment, intensity, and recommendation labels inside the database to narrow the choice. Genre pages are most useful as pathways into deeper editorial coverage, not as exhaustive lists of every title ever released.
          </p>
        </section>
      </Container>
    </>
  );
}
