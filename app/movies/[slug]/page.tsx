import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CalendarDays, Clock3, Film, ShieldCheck, UserRound } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialArt } from "@/components/cards/editorial-art";
import { FranchiseGuideCard } from "@/components/cards/franchise-guide-card";
import { MovieCard } from "@/components/cards/movie-card";
import { SeriesCard } from "@/components/cards/series-card";
import { ViewingGuidancePanel } from "@/components/cards/viewing-guidance";
import { Container } from "@/components/ui/container";
import { ScoreBadge } from "@/components/ui/score-badge";
import { StarRating } from "@/components/engage/star-rating";
import { CommentsSection } from "@/components/engage/comments-section";
import { SpoilerGate } from "@/components/articles/spoiler-gate";
import { WatchlistButton } from "@/components/watchlist/watchlist-button";
import { getGenre } from "@/data/genres";
import { getMovie, movies } from "@/data/movies";
import { getMovieGuidance, getMovieWatchOrderComplexity, watchOrderComplexityLabels } from "@/data/viewing-guidance";
import { getVersusForEntity } from "@/data/versus";
import { formatRuntime, getArticlesForMovie, getFranchisesForMovie, getMovies, getSeries } from "@/lib/content";
import { getRatingAggregate } from "@/lib/ratings-db";
import { jsonLdPayload, openGraphImages } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return movies.map((movie) => ({ slug: movie.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const movie = getMovie(slug);
  if (!movie) return {};
  const images = openGraphImages(movie.image, `${movie.title} editorial artwork`);
  return {
    title: `${movie.title} (${movie.year}) — Review, Analysis & Details`,
    description: `${movie.logline} Read MoviesMarvel's original editorial context, score, verdict, and related coverage.`,
    keywords: movie.keywords,
    alternates: { canonical: `/movies/${movie.slug}` },
    openGraph: {
      type: "video.movie",
      title: `${movie.title} (${movie.year}) | MoviesMarvel`,
      description: movie.logline,
      url: `/movies/${movie.slug}`,
      images,
    },
    twitter: { card: "summary_large_image", title: `${movie.title} (${movie.year}) | MoviesMarvel`, description: movie.logline, images: images.map((image) => image.url) },
  };
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
      <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-zinc-500">{label}</dt>
      <dd className="mt-1.5 text-sm font-bold text-zinc-100">{value}</dd>
    </div>
  );
}

export default async function MoviePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const movie = getMovie(slug);
  if (!movie) notFound();

  const coverage = getArticlesForMovie(movie.slug);
  const franchiseGuides = getFranchisesForMovie(movie.slug);
  const versusPairsForEntity = getVersusForEntity("movie", movie.slug);
  const guidance = getMovieGuidance(movie.slug);
  const watchOrder = getMovieWatchOrderComplexity(movie.slug);
  const curatedSimilar = (guidance?.similarSlugs ?? [])
    .map((similarSlug) => movies.find((candidate) => candidate.slug === similarSlug))
    .filter((candidate): candidate is NonNullable<typeof candidate> => Boolean(candidate && candidate.slug !== movie.slug));
  const similar = curatedSimilar.length
    ? curatedSimilar.slice(0, 4)
    : getMovies().filter((candidate) => candidate.slug !== movie.slug && candidate.genres.some((genre) => movie.genres.includes(genre))).slice(0, 4);
  const crossTypeSeries = getSeries().filter((candidate) => candidate.genres.some((genre) => movie.genres.includes(genre))).sort((a, b) => b.editorialScore - a.editorialScore).slice(0, 4);
  const ratingAggregate = await getRatingAggregate("movie", movie.slug);
  const movieJsonLd = {
    ...(ratingAggregate && ratingAggregate.count >= 5
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: ratingAggregate.average,
            ratingCount: ratingAggregate.count,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
    "@context": "https://schema.org",
    "@type": "Movie",
    name: movie.title,
    dateCreated: String(movie.year),
    description: movie.logline,
    director: { "@type": "Person", name: movie.director },
    actor: movie.cast.map((name: string) => ({ "@type": "Person", name })),
    genre: movie.genres.map((genre: string) => getGenre(genre)?.name ?? genre),
    contentRating: movie.certificate,
    duration: `PT${Math.floor(movie.runtimeMinutes / 60)}H${movie.runtimeMinutes % 60}M`,
    image: movie.image ? absoluteUrl(movie.image) : undefined,
    url: absoluteUrl(`/movies/${movie.slug}`),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Movies", item: absoluteUrl("/movies") },
      { "@type": "ListItem", position: 3, name: movie.title, item: absoluteUrl(`/movies/${movie.slug}`) },
    ],
  };
  const jsonLd = jsonLdPayload(movieJsonLd, breadcrumbJsonLd);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <section className="border-b border-white/10 bg-zinc-950/60">
        <Container className="py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            <Link href="/" className="hover:text-amber-200">Home</Link> / <Link href="/movies" className="hover:text-amber-200">Movies</Link> / <span className="text-zinc-300">{movie.title}</span>
          </nav>
          <div className="grid gap-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
            <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/30">
              <div className="aspect-[16/9] sm:aspect-[2/3]">
                <EditorialArt title={movie.title} eyebrow={`${movie.year} · ${movie.certificate}`} palette={movie.palette} image={movie.image} priority sizes="(max-width: 640px) 100vw, 380px" />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2">
                {movie.genres.map((genreSlug: string) => {
                  const genre = getGenre(genreSlug);
                  return (
                    <Link key={genreSlug} href={`/genres/${genreSlug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-black text-zinc-300 hover:border-amber-300/40 hover:text-amber-200">
                      {genre?.name ?? genreSlug}
                    </Link>
                  );
                })}
              </div>
              <h1 className="mt-5 font-display text-[2.2rem] font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">{movie.title}</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-300">{movie.logline}</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <ScoreBadge score={movie.editorialScore} large />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">MoviesMarvel verdict</p>
                  <p className="mt-1 max-w-xl text-sm leading-6 text-zinc-400">{movie.verdict}</p>
                </div>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-3 xl:grid-cols-4">
                <Fact label="Year" value={<span className="inline-flex items-center gap-2"><CalendarDays className="size-4 text-amber-300" aria-hidden />{movie.year}</span>} />
                <Fact label="Runtime" value={<span className="inline-flex items-center gap-2"><Clock3 className="size-4 text-amber-300" aria-hidden />{formatRuntime(movie.runtimeMinutes)}</span>} />
                <Fact label="Certificate" value={<span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-amber-300" aria-hidden />{movie.certificate}</span>} />
                <Fact label="Franchise" value={<span className="inline-flex items-center gap-2"><Film className="size-4 text-amber-300" aria-hidden />{movie.franchise ?? "Standalone"}</span>} />
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <article>
            {guidance ? <ViewingGuidancePanel guidance={guidance} /> : null}
            <section className={guidance ? "mt-10" : ""}>
              <h2 className="font-display text-3xl font-black text-white">Why it matters</h2>
              <p className="mt-4 text-lg leading-8 text-zinc-300">{movie.synopsis}</p>
              <p className="mt-4 text-lg leading-8 text-zinc-400">{movie.whyWatch}</p>
            </section>
            {movie.deepDive?.length ? (
              <section className="mt-12">
                {movie.deepDive.map((block) => (
                  <div key={block.heading} className="mt-10 first:mt-0">
                    <h2 className="font-display text-3xl font-black text-white">{block.heading}</h2>
                    {block.paragraphs.map((paragraph, idx) => (
                      <p key={idx} className="mt-4 leading-8 text-zinc-300 first:mt-5">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </section>
            ) : null}
            {movie.spoilerDive ? (
              <section className="mt-12 rounded-2xl border border-rose-300/15 bg-rose-300/[0.03] p-6 sm:p-8">
                <p className="text-[11px] font-black uppercase tracking-[0.22em] text-rose-300">Spoiler zone</p>
                <h2 className="mt-2 font-display text-3xl font-black text-white">{movie.spoilerDive.heading}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-500">The section below discusses the ending and major plot turns of {movie.title} in detail. Do not open it before watching.</p>
                <div className="mt-5">
                  <SpoilerGate label={`Reveal the ${movie.title} spoiler discussion`}>
                    {movie.spoilerDive.paragraphs.map((paragraph, idx) => (
                      <p key={idx} className="mt-4 leading-8 text-zinc-300 first:mt-0">
                        {paragraph}
                      </p>
                    ))}
                  </SpoilerGate>
                </div>
              </section>
            ) : null}
            <section className="mt-10 rounded-xl border border-white/10 bg-white/[0.04] p-6">
              <h2 className="font-display text-2xl font-black text-white">Key credits</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.16em] text-zinc-500"><UserRound className="size-4" aria-hidden /> Director</h3>
                  <p className="mt-2 text-zinc-200">{movie.director}</p>
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-[0.16em] text-zinc-500">Principal cast</h3>
                  <p className="mt-2 text-zinc-200">{movie.cast.join(", ")}</p>
                </div>
              </div>
            </section>
            {coverage.length ? (
              <section className="mt-12">
                <h2 className="font-display text-3xl font-black text-white">MoviesMarvel coverage</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {coverage.map((article) => <ArticleCard key={article.slug} article={article} />)}
                </div>
              </section>
            ) : null}
          </article>
          <aside className="space-y-6">
            <WatchlistButton entry={{ type: "movie", slug: movie.slug, title: movie.title, href: `/movies/${movie.slug}`, image: movie.image, palette: movie.palette, meta: `${movie.year} · ${formatRuntime(movie.runtimeMinutes)}`, score: movie.editorialScore }} />
            <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-5">
              <h2 className="font-display text-xl font-black text-white">Editorial score</h2>
              <div className="mt-4 flex items-center gap-4">
                <ScoreBadge score={movie.editorialScore} large />
                <p className="text-sm leading-6 text-zinc-400">Scores reflect MoviesMarvel editorial judgment. They are not audience averages or imported ratings. Read <Link href="/how-we-review" className="font-bold text-amber-300 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-200">how we review</Link>.</p>
              </div>
            </div>
            <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/[0.05] p-5">
              <h2 className="font-display text-xl font-black text-white">Watch-order complexity</h2>
              <p className="mt-2 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-cyan-200">{watchOrderComplexityLabels[watchOrder.level]}</p>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{watchOrder.note}</p>
            </div>
            {franchiseGuides.map((franchise) => <FranchiseGuideCard key={franchise.slug} franchise={franchise} compact />)}
            {versusPairsForEntity.length ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <h2 className="font-display text-xl font-black text-white">Head-to-head verdicts</h2>
                <ul className="mt-3 space-y-2">
                  {versusPairsForEntity.map((pair) => (
                    <li key={pair.slug}>
                      <Link href={`/versus/${pair.slug}`} className="text-sm font-bold text-amber-300 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-200">
                        {pair.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="font-display text-xl font-black text-white">Editorial note</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Movie titles and credits are used for identification and criticism. This page uses original typographic artwork rather than copyrighted posters or production stills.
              </p>
            </div>
          </aside>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,300px)_1fr]">
          <StarRating type="movie" slug={movie.slug} editorialScore={movie.editorialScore} />
          <div className="min-w-0">
            <CommentsSection type="movie" slug={movie.slug} discussionPrompt={`MoviesMarvel scored ${movie.title} ${movie.editorialScore}/10 — too generous, too harsh, or exactly right?`} />
          </div>
        </div>

        {similar.length ? (
          <section className="mt-14 border-t border-white/10 pt-10">
            <h2 className="font-display text-3xl font-black text-white">More like this</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((item) => <MovieCard key={item.slug} movie={item} />)}
            </div>
          </section>
        ) : null}
        {crossTypeSeries.length ? (
          <section className="mt-14 border-t border-white/10 pt-10">
            <p className="font-mono text-[11px] font-black uppercase tracking-[0.22em] text-amber-300/90">Across the aisle</p>
            <h2 className="mt-2 font-display text-3xl font-black text-white">Series companions</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {crossTypeSeries.map((candidate) => <SeriesCard key={candidate.slug} item={candidate} />)}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}
