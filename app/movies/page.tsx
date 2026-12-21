import type { Metadata } from "next";
import { MovieCard } from "@/components/cards/movie-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { getMovies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Movie Database",
  description: "A curated, locally maintained MoviesMarvel movie database with original editorial context, scores, craft notes, and linked coverage.",
  alternates: { canonical: "/movies" },
};

export default function MoviesPage() {
  const items = getMovies();
  return (
    <>
      <PageHeader
        title="Curated Movie Database"
        description="This is intentionally selective rather than exhaustive. Each movie page combines verified core facts with original editorial context and links to deeper MoviesMarvel coverage."
        crumbs={[{ label: "Home", href: "/" }, { label: "Movies" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-sm leading-6 text-zinc-400">
          We do not scrape IMDb or rely on paid APIs. Entries are curated locally and expanded only when there is meaningful editorial context. Original typographic artwork is used instead of copyrighted posters and film stills.
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
        </div>
      </Container>
    </>
  );
}
