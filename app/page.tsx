import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Film, Newspaper, Sparkles, Star } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialArt } from "@/components/cards/editorial-art";
import { MovieCard } from "@/components/cards/movie-card";
import { ReleaseCard } from "@/components/cards/release-card";
import { SeriesCard } from "@/components/cards/series-card";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/container";
import { articleTypeLabels } from "@/data/articles";
import { genres } from "@/data/genres";
import { movies } from "@/data/movies";
import { releaseRadar } from "@/data/release-radar";
import { series } from "@/data/series";
import { articlePath, formatDate, getArticles, getArticlesByType, getMovies, getMoviesForArticle, getSeries } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "MoviesMarvel — Movie Reviews, Explainers & Viewing Guides" },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

function SectionHeading({ eyebrow, title, href }: { eyebrow: string; title: string; href?: string }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl">{title}</h2>
      </div>
      {href ? (
        <Link href={href} className="inline-flex items-center gap-2 text-sm font-black text-zinc-300 transition hover:text-amber-200">
          View all <ArrowRight className="size-4" aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  const articles = getArticles();
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const latest = articles.filter((article) => article.slug !== featured?.slug).slice(0, 4);
  const reviews = getArticlesByType("review").slice(0, 3);
  const editorial = articles.filter((article) => article.type === "explainer" || article.type === "guide").slice(0, 4);
  const topMovies = getMovies().slice(0, 4);
  const latestReleases = [...releaseRadar].sort((a, b) => (a.sortDate < b.sortDate ? 1 : -1)).slice(0, 3);
  const best2026 = getMovies().filter((movie) => movie.year === 2026).slice(0, 4);
  const allTimeMovies = ["the-godfather", "the-shawshank-redemption", "the-dark-knight", "jurassic-park"]
    .map((slug) => movies.find((movie) => movie.slug === slug))
    .filter((movie): movie is NonNullable<typeof movie> => Boolean(movie));
  const popularSeries = getSeries().slice(0, 4);
  const series2026 = ["widows-bay", "the-pitt", "industry", "rivals"]
    .map((slug) => series.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const featuredMovie = featured ? getMoviesForArticle(featured)[0] : undefined;

  return (
    <>
      <section className="border-b border-white/10">
        <Container className="py-8 sm:py-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-amber-300">
              <Newspaper className="size-4" aria-hidden /> Independent film publication
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">Reviews · Analysis · Discovery</p>
          </div>
          {featured ? (
            <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
              <Link href={articlePath(featured)} className="group block">
                <div className="aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/30">
                  <EditorialArt title={featuredMovie?.title ?? featured.title} eyebrow={articleTypeLabels[featured.type]} palette={featuredMovie?.palette} />
                </div>
                <div className="mt-5 max-w-4xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.18em]">
                    <span className="text-amber-300">{articleTypeLabels[featured.type]}</span>
                    <span className="text-zinc-500">{formatDate(featured.publishedAt)}</span>
                    {featured.rating ? (
                      <span className="inline-flex items-center gap-1 text-zinc-200">
                        <Star className="size-3.5 fill-amber-300 text-amber-300" aria-hidden /> {featured.rating.toFixed(1)}/10
                      </span>
                    ) : null}
                  </div>
                  <h1 className="mt-3 font-display text-4xl font-black leading-[1.02] tracking-tight text-white transition group-hover:text-amber-200 sm:text-5xl">
                    {featured.title}
                  </h1>
                  <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-400">{featured.excerpt}</p>
                </div>
              </Link>
              <aside className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-black text-white">Latest coverage</h2>
                  <Sparkles className="size-5 text-amber-300" aria-hidden />
                </div>
                <div className="mt-5 divide-y divide-white/10">
                  {latest.map((article) => (
                    <Link key={article.slug} href={articlePath(article)} className="group block py-4 first:pt-0 last:pb-0">
                      <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">{articleTypeLabels[article.type]}</p>
                      <h3 className="mt-2 font-display text-lg font-black leading-snug text-zinc-100 group-hover:text-amber-200">{article.title}</h3>
                      <p className="mt-2 text-xs font-semibold text-zinc-500">{formatDate(article.publishedAt)} · {article.readMin} min</p>
                    </Link>
                  ))}
                </div>
              </aside>
            </div>
          ) : null}
        </Container>
      </section>

      <section className="border-b border-white/10 bg-white/[0.025]">
        <Container className="py-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-zinc-500">
              <Compass className="size-4" aria-hidden /> Explore genres
            </span>
            {genres.map((genre) => (
              <Link key={genre.slug} href={`/genres/${genre.slug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-black text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200">
                {genre.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="Release radar" title="Latest arrivals this month" href="/latest" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestReleases.map((item) => <ReleaseCard key={item.slug} item={item} />)}
        </div>
      </Section>

      <Section className="border-y border-white/10 bg-white/[0.025]">
        <SectionHeading eyebrow="Criticism" title="Latest reviews" href="/reviews" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Year in film" title="Best movies of 2026" href="/articles/best-movies-2026" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {best2026.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
        </div>
      </Section>

      <Section className="border-y border-white/10 bg-white/[0.025]">
        <SectionHeading eyebrow="Essential viewing" title="Popular movies of all time" href="/articles/most-popular-movies-all-time" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {allTimeMovies.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Television" title="Popular web series of all time" href="/series" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularSeries.map((item) => <SeriesCard key={item.slug} item={item} />)}
        </div>
      </Section>

      <Section className="border-y border-white/10 bg-white/[0.025]">
        <SectionHeading eyebrow="Series radar" title="The shows defining 2026" href="/articles/best-web-series-2026" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {series2026.map((item) => <SeriesCard key={item.slug} item={item} />)}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Curated database" title="Movie pages built for discovery" href="/movies" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topMovies.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
        </div>
        <div className="mt-8 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-3xl">
              <h3 className="inline-flex items-center gap-2 font-display text-xl font-black text-white"><Film className="size-5 text-cyan-200" aria-hidden /> No copyrighted posters. No scraped database.</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                MoviesMarvel uses locally curated facts, original editorial analysis, and original typographic artwork. That keeps the project inexpensive to operate and safer for long-term publication.
              </p>
            </div>
            <ButtonLink href="/about" variant="secondary">How it works</ButtonLink>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Understand more" title="Explainers and viewing guides" href="/explainers" />
        <div className="grid gap-6 md:grid-cols-2">
          {editorial.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </Section>
    </>
  );
}
