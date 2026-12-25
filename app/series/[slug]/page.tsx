import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CalendarDays, ListVideo, MonitorPlay, ShieldCheck, Tv, UserRound } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialArt } from "@/components/cards/editorial-art";
import { FranchiseGuideCard } from "@/components/cards/franchise-guide-card";
import { SeriesCard } from "@/components/cards/series-card";
import { MovieCard } from "@/components/cards/movie-card";
import { ViewingGuidancePanel } from "@/components/cards/viewing-guidance";
import { Container } from "@/components/ui/container";
import { ScoreBadge } from "@/components/ui/score-badge";
import { StarRating } from "@/components/engage/star-rating";
import { CommentsSection } from "@/components/engage/comments-section";
import { SpoilerGate } from "@/components/articles/spoiler-gate";
import { WatchlistButton } from "@/components/watchlist/watchlist-button";
import { getGenre } from "@/data/genres";
import { getSeries as findSeries, series } from "@/data/series";
import { getSeriesCommitment, getSeriesGuidance } from "@/data/viewing-guidance";
import { getVersusForEntity } from "@/data/versus";
import { getArticlesForSeries, getFranchisesForSeries, getSeries, getMovies } from "@/lib/content";
import { getRatingAggregate } from "@/lib/ratings-db";
import { jsonLdPayload, openGraphImages } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
  return series.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = findSeries(slug);
  if (!item) return {};
  const images = openGraphImages(item.image, `${item.title} editorial artwork`);
  return {
    title: `${item.title} — Series Review, Analysis & Details`,
    description: `${item.logline} Read MoviesMarvel's original editorial context, score, verdict, and related coverage.`,
    keywords: item.keywords,
    alternates: { canonical: `/series/${item.slug}` },
    openGraph: {
      type: "video.tv_show",
      title: `${item.title} | MoviesMarvel`,
      description: item.logline,
      url: `/series/${item.slug}`,
      images,
    },
    twitter: { card: "summary_large_image", title: `${item.title} | MoviesMarvel`, description: item.logline, images: images.map((image) => image.url) },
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

export default async function SeriesDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = findSeries(slug);
  if (!item) notFound();

  const years = item.endYear ? `${item.startYear}–${item.endYear}` : `${item.startYear}–present`;
  const coverage = getArticlesForSeries(item.slug);
  const franchiseGuides = getFranchisesForSeries(item.slug);
  const versusPairsForEntity = getVersusForEntity("series", item.slug);
  const guidance = getSeriesGuidance(item.slug);
  const commitment = getSeriesCommitment(item.slug);
  const curatedSimilar = (guidance?.similarSlugs ?? [])
    .map((similarSlug) => series.find((candidate) => candidate.slug === similarSlug))
    .filter((candidate): candidate is NonNullable<typeof candidate> => Boolean(candidate && candidate.slug !== item.slug));
  const similar = curatedSimilar.length
    ? curatedSimilar.slice(0, 4)
    : getSeries().filter((candidate) => candidate.slug !== item.slug && candidate.genres.some((genre) => item.genres.includes(genre))).slice(0, 4);
  const crossTypeMovies = getMovies()
    .filter((candidate) => candidate.genres.some((genre) => item.genres.includes(genre)))
    .sort((a, b) => b.editorialScore - a.editorialScore)
    .slice(0, 4);
  const ratingAggregate = await getRatingAggregate("series", item.slug);
  const seriesJsonLd = {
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
    "@type": "TVSeries",
    name: item.title,
    description: item.logline,
    startDate: String(item.startYear),
    endDate: item.endYear ? String(item.endYear) : undefined,
    numberOfSeasons: item.seasons,
    numberOfEpisodes: item.episodes,
    creator: { "@type": "Person", name: item.creator },
    actor: item.cast.map((name) => ({ "@type": "Person", name })),
    genre: item.genres.map((genre) => getGenre(genre)?.name ?? genre),
    contentRating: item.certificate,
    image: item.image ? absoluteUrl(item.image) : undefined,
    url: absoluteUrl(`/series/${item.slug}`),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Series", item: absoluteUrl("/series") },
      { "@type": "ListItem", position: 3, name: item.title, item: absoluteUrl(`/series/${item.slug}`) },
    ],
  };
  const jsonLd = jsonLdPayload(seriesJsonLd, breadcrumbJsonLd);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <section className="border-b border-white/10 bg-zinc-950/60">
        <Container className="py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            <Link href="/" className="hover:text-amber-200">Home</Link> / <Link href="/series" className="hover:text-amber-200">Series</Link> / <span className="text-zinc-300">{item.title}</span>
          </nav>
          <div className="grid gap-6 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
            <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/30">
              <div className="aspect-[16/9] sm:aspect-[2/3]">
                <EditorialArt title={item.title} eyebrow={`${years} · ${item.network}`} palette={item.palette} image={item.image} priority sizes="(max-width: 640px) 100vw, 380px" />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2">
                {item.genres.map((genreSlug) => {
                  const genre = getGenre(genreSlug);
                  return (
                    <Link key={genreSlug} href={`/genres/${genreSlug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-black text-zinc-300 hover:border-amber-300/40 hover:text-amber-200">
                      {genre?.name ?? genreSlug}
                    </Link>
                  );
                })}
              </div>
              <h1 className="mt-5 font-display text-[2.2rem] font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">{item.title}</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-300">{item.logline}</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <ScoreBadge score={item.editorialScore} large />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">MoviesMarvel verdict</p>
                  <p className="mt-1 max-w-xl text-sm leading-6 text-zinc-400">{item.verdict}</p>
                </div>
              </div>
              <dl className="mt-8 grid grid-cols-2 gap-3 xl:grid-cols-4">
                <Fact label="Years" value={<span className="inline-flex items-center gap-2"><CalendarDays className="size-4 text-amber-300" aria-hidden />{years}</span>} />
                <Fact label="Seasons" value={<span className="inline-flex items-center gap-2"><ListVideo className="size-4 text-amber-300" aria-hidden />{item.seasons}{item.episodes ? ` · ${item.episodes} episodes` : ""}</span>} />
                <Fact label="Certificate" value={<span className="inline-flex items-center gap-2"><ShieldCheck className="size-4 text-amber-300" aria-hidden />{item.certificate}</span>} />
                <Fact label="Original home" value={<span className="inline-flex items-center gap-2"><Tv className="size-4 text-amber-300" aria-hidden />{item.network}</span>} />
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <article>
            {guidance ? <ViewingGuidancePanel guidance={guidance} commitment={commitment} /> : null}
            <section className={guidance ? "mt-10" : ""}>
              <h2 className="font-display text-3xl font-black text-white">Why it matters</h2>
              <p className="mt-4 text-lg leading-8 text-zinc-300">{item.synopsis}</p>
              <p className="mt-4 text-lg leading-8 text-zinc-400">{item.whyWatch}</p>
            </section>
            {item.deepDive?.length ? (
              <section className="mt-12">
                {item.deepDive.map((block) => (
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
            {item.spoilerDive ? (
              <section className="mt-12 rounded-2xl border border-rose-300/15 bg-rose-300/[0.03] p-6 sm:p-8">
                <p className="text-[11px] font-black uppercase tracking-[0.22em] text-rose-300">Spoiler zone</p>
                <h2 className="mt-2 font-display text-3xl font-black text-white">{item.spoilerDive.heading}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-500">The section below discusses endings, twists, and major plot turns of {item.title} in detail. Do not open it before watching.</p>
                <div className="mt-5">
                  <SpoilerGate label={`Reveal the ${item.title} spoiler discussion`}>
                    {item.spoilerDive.paragraphs.map((paragraph, idx) => (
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
                  <h3 className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.16em] text-zinc-500"><UserRound className="size-4" aria-hidden /> Creator</h3>
                  <p className="mt-2 text-zinc-200">{item.creator}</p>
                </div>
                <div>
                  <h3 className="text-sm font-black uppercase tracking-[0.16em] text-zinc-500">Principal cast</h3>
                  <p className="mt-2 text-zinc-200">{item.cast.join(", ")}</p>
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
            <WatchlistButton entry={{ type: "series", slug: item.slug, title: item.title, href: `/series/${item.slug}`, image: item.image, palette: item.palette, meta: `${years} · ${item.seasons} season${item.seasons === 1 ? "" : "s"}`, score: item.editorialScore }} />
            <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-5">
              <h2 className="font-display text-xl font-black text-white">Editorial score</h2>
              <div className="mt-4 flex items-center gap-4">
                <ScoreBadge score={item.editorialScore} large />
                <p className="text-sm leading-6 text-zinc-400">Scores reflect MoviesMarvel editorial judgment. They are not audience averages or imported ratings. Read <Link href="/how-we-review" className="font-bold text-amber-300 underline decoration-amber-300/30 underline-offset-4 hover:text-amber-200">how we review</Link>.</p>
              </div>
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
              <h2 className="inline-flex items-center gap-2 font-display text-xl font-black text-white"><MonitorPlay className="size-5 text-amber-300" aria-hidden /> Availability note</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Streaming availability changes by country and date. Verify the current service before watching rather than relying on a static database claim.
              </p>
            </div>
          </aside>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,300px)_1fr]">
          <StarRating type="series" slug={item.slug} editorialScore={item.editorialScore} />
          <div className="min-w-0">
            <CommentsSection type="series" slug={item.slug} discussionPrompt={`MoviesMarvel scored ${item.title} ${item.editorialScore}/10 — too generous, too harsh, or exactly right?`} />
          </div>
        </div>

        {similar.length ? (
          <section className="mt-14 border-t border-white/10 pt-10">
            <h2 className="font-display text-3xl font-black text-white">More series like this</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similar.map((candidate) => <SeriesCard key={candidate.slug} item={candidate} />)}
            </div>
          </section>
        ) : null}

        {crossTypeMovies.length ? (
          <section className="mt-14 border-t border-white/10 pt-10">
            <p className="font-mono text-[11px] font-black uppercase tracking-[0.22em] text-amber-300/90">Across the aisle</p>
            <h2 className="mt-2 font-display text-3xl font-black text-white">Film companions</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {crossTypeMovies.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}
