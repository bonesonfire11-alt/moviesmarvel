import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/cards/article-card";
import { MovieCard } from "@/components/cards/movie-card";
import { SeriesCard } from "@/components/cards/series-card";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { genres, getGenre } from "@/data/genres";
import { getArticlesByGenre, getMoviesByGenre, getSeriesByGenre } from "@/lib/content";

export function generateStaticParams() {
  return genres.map((genre) => ({ slug: genre.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const genre = getGenre(slug);
  if (!genre) return {};
  return {
    title: `${genre.name} Movies, Series, Reviews & Guides`,
    description: genre.description,
    alternates: { canonical: `/genres/${genre.slug}` },
  };
}

export default async function GenrePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const genre = getGenre(slug);
  if (!genre) notFound();
  const movies = getMoviesByGenre(genre.slug);
  const shows = getSeriesByGenre(genre.slug);
  const articles = getArticlesByGenre(genre.slug);

  return (
    <>
      <PageHeader
        eyebrow="Genre hub"
        title={`${genre.name} Movies & Series`}
        description={genre.description}
        crumbs={[{ label: "Home", href: "/" }, { label: "Genres", href: "/genres" }, { label: genre.name }]}
      />
      <Section>
        <h2 className="font-display text-3xl font-black text-white">Featured movies</h2>
        {movies.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {movies.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
          </div>
        ) : <p className="mt-5 text-zinc-400">Movie entries for this genre are being prepared.</p>}
      </Section>
      <Container className="pb-10">
        <h2 className="font-display text-3xl font-black text-white">Featured series</h2>
        {shows.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shows.map((item) => <SeriesCard key={item.slug} item={item} />)}
          </div>
        ) : <p className="mt-5 text-zinc-400">Series entries for this genre are being prepared.</p>}
      </Container>
      <Container className="pb-14">
        <h2 className="font-display text-3xl font-black text-white">Editorial coverage</h2>
        {articles.length ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        ) : <p className="mt-5 text-zinc-400">Editorial coverage for this genre is being prepared.</p>}
      </Container>
    </>
  );
}
