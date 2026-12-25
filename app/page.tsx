import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Film, Newspaper, ShieldCheck, Sparkles, Star } from "lucide-react";
import { AuthorAvatar } from "@/components/articles/author-avatar";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialArt } from "@/components/cards/editorial-art";
import { MovieCard } from "@/components/cards/movie-card";
import { ReleaseCard } from "@/components/cards/release-card";
import { SeriesCard } from "@/components/cards/series-card";
import { ButtonLink } from "@/components/ui/button";
import { PollWidget } from "@/components/engage/poll-widget";
import { BecauseYouRated } from "@/components/personal/because-you-rated";
import { platforms } from "@/data/platforms";
import { Container, Section } from "@/components/ui/container";
import { articleTypeLabels, type Article } from "@/data/articles";
import { getAuthor } from "@/data/authors";
import { franchises } from "@/data/franchises";
import { genres } from "@/data/genres";
import { movies } from "@/data/movies";
import { releaseRadar } from "@/data/release-radar";
import { series } from "@/data/series";
import { getMovieGuidance, getSeriesGuidance, recommendationLabels } from "@/data/viewing-guidance";
import { articlePath, formatDate, getArticles, getArticlesByType, getMovies, getMoviesForArticle, getSeries, getSeriesForArticle } from "@/lib/content";
import { openGraphImages } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "MoviesMarvel — The Viewer's Editorial for Film & Television" },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "MoviesMarvel",
    title: "MoviesMarvel — The Viewer's Editorial for Film & Television",
    description: siteConfig.description,
    url: "/",
    images: openGraphImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: "MoviesMarvel — The Viewer's Editorial for Film & Television",
    description: siteConfig.description,
    images: openGraphImages().map((image) => image.url),
  },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">{children}</p>;
}

function Byline({ article, className = "" }: { article: Article; className?: string }) {
  const author = getAuthor(article.author);
  return (
    <p className={`text-xs font-semibold text-zinc-500 ${className}`}>
      By <Link href={`/authors/${author.slug}`} className="font-black text-zinc-300 transition hover:text-amber-200">{author.name}</Link> · {formatDate(article.publishedAt)} · {article.readMin} min read
    </p>
  );
}

function SectionHeading({ eyebrow, title, description, href }: { eyebrow: string; title: string; description?: string; href?: string }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white sm:text-4xl">{title}</h2>
        {description ? <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">{description}</p> : null}
      </div>
      {href ? (
        <Link href={href} className="inline-flex items-center gap-2 text-sm font-black text-zinc-300 transition hover:text-amber-200">
          View all <ArrowRight className="size-4" aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}

function TonightCard({ href, title, eyebrow, image, palette, recommendation, reason, meta }: { href: string; title: string; eyebrow: string; image?: string; palette: [string, string, string]; recommendation?: string; reason: string; meta: string }) {
  return (
    <Link href={href} className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/50 transition duration-300 hover:-translate-y-1 hover:border-amber-300/35">
      <div className="aspect-[16/9] border-b border-white/10">
        <EditorialArt title={title} eyebrow={eyebrow} palette={palette} image={image} compact bare />
      </div>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.15em]">
          {recommendation ? <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2.5 py-1 text-cyan-200">{recommendation}</span> : null}
          <span className="text-zinc-500">{meta}</span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-black leading-tight text-white transition group-hover:text-amber-200">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-zinc-400">{reason}</p>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const articles = getArticles();
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const secondary = articles.filter((article) => article.slug !== featured?.slug).slice(0, 4);
  const reviews = getArticlesByType("review").slice(0, 3);
  const editorial = articles.filter((article) => article.type === "explainer" || article.type === "guide").slice(0, 4);
  const topMovies = getMovies().slice(0, 4);
  const releasesByDate = [...releaseRadar].sort((a, b) => (a.sortDate < b.sortDate ? 1 : -1));
  const outNowReleases = releasesByDate.filter((item) => item.status === "out-now");
  const comingSoonReleases = [...releaseRadar].filter((item) => item.status === "coming-soon").sort((a, b) => (a.sortDate > b.sortDate ? 1 : -1));
  const latestReleases = [...outNowReleases, ...comingSoonReleases].slice(0, 6);
  const best2026 = getMovies().filter((movie) => movie.year === 2026).slice(0, 4);
  const allTimeMovies = ["the-godfather", "the-shawshank-redemption", "the-dark-knight", "jurassic-park"]
    .map((slug) => movies.find((movie) => movie.slug === slug))
    .filter((movie): movie is NonNullable<typeof movie> => Boolean(movie));
  const popularSeries = getSeries().slice(0, 4);
  const series2026 = ["widows-bay", "the-pitt", "industry", "rivals"]
    .map((slug) => series.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const tonightPicks = [
    {
      kind: "movie" as const,
      slug: "mad-max-fury-road",
      reason: "Choose this when you want two hours of pure cinematic propulsion rather than a long serialized commitment.",
    },
    {
      kind: "series" as const,
      slug: "chernobyl",
      reason: "Choose this when you want a complete, serious limited series that can be finished in five gripping episodes.",
    },
    {
      kind: "movie" as const,
      slug: "everything-everywhere-all-at-once",
      reason: "Choose this when you want something inventive, emotional, funny, and impossible to mistake for another franchise sequel.",
    },
  ].map((pick) => {
    const entity = pick.kind === "movie" ? movies.find((movie) => movie.slug === pick.slug) : series.find((item) => item.slug === pick.slug);
    const guidance = pick.kind === "movie" ? getMovieGuidance(pick.slug) : getSeriesGuidance(pick.slug);
    return entity ? { ...pick, entity, guidance } : undefined;
  }).filter((pick): pick is NonNullable<typeof pick> => Boolean(pick));
  const featuredMovie = featured ? getMoviesForArticle(featured)[0] : undefined;
  const featuredAuthor = featured ? getAuthor(featured.author) : undefined;
  const featuredFranchise = franchises[0];
  const usedAsideImages = new Set<string>();
  if (featuredMovie?.image) usedAsideImages.add(featuredMovie.image);

  return (
    <>
      <section className="border-b border-white/10 bg-zinc-950/35">
        <Container className="py-6 sm:py-9">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.22em] text-amber-300">
              <Newspaper className="size-4" aria-hidden /> The viewer&apos;s editorial
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">Independent criticism · Film · Television · Discovery</p>
          </div>
          {featured ? (
            <div className="grid gap-9 lg:grid-cols-[1.58fr_1fr]">
              <Link href={articlePath(featured)} className="group block">
                <div className="aspect-[16/9] overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/30">
                  <EditorialArt title={featuredMovie?.title ?? featured.title} eyebrow={articleTypeLabels[featured.type]} palette={featuredMovie?.palette} image={featuredMovie?.image} priority sizes="(max-width: 1024px) 100vw, 760px" />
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
                  <h1 className="mt-3 font-display text-[2.2rem] font-black leading-[1.03] tracking-tight text-white transition group-hover:text-amber-200 sm:text-5xl lg:text-6xl">
                    {featured.title}
                  </h1>
                  <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-400">{featured.excerpt}</p>
                  {featuredAuthor ? (
                    <div className="mt-5 flex items-center gap-3">
                      <AuthorAvatar author={featuredAuthor} size={38} />
                      <div>
                        <p className="text-sm font-black text-zinc-200">{featuredAuthor.name}</p>
                        <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-500">{featuredAuthor.role}</p>
                      </div>
                    </div>
                  ) : null}
                </div>
              </Link>

              <aside className="lg:border-l lg:border-white/10 lg:pl-8">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-2xl font-black text-white">The latest</h2>
                  <Sparkles className="size-5 text-amber-300" aria-hidden />
                </div>
                <div className="mt-5 divide-y divide-white/10">
                  {secondary.map((article) => {
                    const visual = getMoviesForArticle(article)[0] ?? getSeriesForArticle(article)[0];
                    const visualImage = visual?.image && !usedAsideImages.has(visual.image) ? visual.image : undefined;
                    if (visualImage) usedAsideImages.add(visualImage);
                    return (
                      <article key={article.slug} className="group flex gap-4 py-4 first:pt-0 last:pb-0">
                        <Link href={articlePath(article)} aria-hidden="true" tabIndex={-1} className="hidden aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-md border border-white/10 sm:block">
                          <EditorialArt title={visual?.title ?? article.title} eyebrow="" palette={visual?.palette} image={visualImage} compact bare />
                        </Link>
                        <div className="min-w-0">
                          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">{articleTypeLabels[article.type]}</p>
                          <h3 className="mt-1.5 font-display text-lg font-black leading-snug text-zinc-100">
                            <Link href={articlePath(article)} className="line-clamp-2 transition group-hover:text-amber-200">{article.title}</Link>
                          </h3>
                          <Byline article={article} className="mt-2" />
                        </div>
                      </article>
                    );
                  })}
                </div>
              </aside>
            </div>
          ) : null}
        </Container>
      </section>

      <section className="border-b border-white/10 bg-white/[0.025]">
        <Container className="py-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-zinc-500">
                <Compass className="size-4" aria-hidden /> Coverage areas
              </span>
              {genres.map((genre) => (
                <Link key={genre.slug} href={`/genres/${genre.slug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-black text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200">
                  {genre.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">
              <ShieldCheck className="size-4 text-emerald-300" aria-hidden /> Scores never sold or sponsored
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="Decision-first picks" title="What should you watch tonight?" description="Three practical recommendations based on mood, time commitment, and viewing payoff — not imported ratings or audience averages." href="/tonight" />
        <div className="grid gap-6 md:grid-cols-3">
          {tonightPicks.map((pick) => {
            const isMovie = pick.kind === "movie";
            return (
              <TonightCard
                key={pick.slug}
                href={isMovie ? `/movies/${pick.slug}` : `/series/${pick.slug}`}
                title={pick.entity.title}
                eyebrow={isMovie ? "Film pick" : "Series pick"}
                image={pick.entity.image}
                palette={pick.entity.palette}
                recommendation={pick.guidance ? recommendationLabels[pick.guidance.recommendation] : undefined}
                reason={pick.reason}
                meta={isMovie && "year" in pick.entity ? `${pick.entity.year} · film` : "seasons" in pick.entity ? `${pick.entity.seasons} season${pick.entity.seasons === 1 ? "" : "s"} · series` : "curated pick"}
              />
            );
          })}
        </div>
      </Section>

      <section className="border-b border-white/10 bg-zinc-950/55">
        <Container className="py-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="mr-2 text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Decision tools</p>
            {[
              { href: "/tonight", label: "Tonight guides" },
              { href: "/choose", label: "Choose for me" },
              { href: "/start-here", label: "Start here" },
              { href: "/time", label: "Time-based guides" },
              { href: "/next-watch", label: "If you liked X" },
              { href: "/essentials", label: "Essentials canon" },
              { href: "/awards", label: "Editorial awards" },
              { href: "/watchlist", label: "Watchlist" },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-black uppercase tracking-[0.13em] text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200">
                {item.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <Section className="border-y border-white/10 bg-white/[0.025]">
        <SectionHeading eyebrow="Release radar" title="Latest arrivals this month" description="The most important new film and series releases, each with original title-specific editorial artwork and links into coverage where it exists." href="/latest" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestReleases.map((item) => <ReleaseCard key={item.slug} item={item} />)}
        </div>
      </Section>

      {featuredFranchise ? (
        <Section className="border-y border-white/10 bg-white/[0.025]">
          <SectionHeading eyebrow="Franchise guide" title="Start with the story architecture" description="Watch orders, prequel placement, essential context, and themes that make a franchise coherent." href="/franchises" />
          <Link href={`/franchises/${featuredFranchise.slug}`} className="group grid overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/50 transition duration-300 hover:border-amber-300/35 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="aspect-[16/9] lg:aspect-auto lg:min-h-72">
              <EditorialArt title={featuredFranchise.name} eyebrow={featuredFranchise.eyebrow} palette={featuredFranchise.palette} image={featuredFranchise.image} />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Featured hub</p>
              <h3 className="mt-2 font-display text-3xl font-black tracking-tight text-white transition group-hover:text-amber-200 sm:text-4xl">{featuredFranchise.name}: watch order and essential context</h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">{featuredFranchise.description}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-[0.13em] text-zinc-500">
                <span className="rounded-full border border-white/10 px-2.5 py-1">{featuredFranchise.watchOrder.length} entries</span>
                <span className="rounded-full border border-white/10 px-2.5 py-1">Release-order advice</span>
                <span className="rounded-full border border-white/10 px-2.5 py-1">Spoiler-conscious</span>
              </div>
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-black text-amber-300">Open the {featuredFranchise.name} guide <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden /></p>
            </div>
          </Link>
        </Section>
      ) : null}

      <Section className="border-y border-white/10 bg-white/[0.025]">
        <SectionHeading eyebrow="Criticism" title="Latest reviews" description="Scored, argued, and balanced against the limitations as well as the strengths." href="/reviews" />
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
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start">
          <div>
            <PollWidget slug="best-streaming-series-2026" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Streaming hubs</p>
            <h2 className="mt-2 font-display text-2xl font-black text-white">What to watch, platform by platform</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {platforms.map((p) => (
                <Link key={p.slug} href={"/streaming/" + p.slug} className="group rounded-xl border border-white/10 p-4 transition hover:border-white/25" style={{ background: "linear-gradient(135deg, " + p.palette[0] + "14, transparent 55%)" }}>
                  <h3 className="font-display text-lg font-black text-white group-hover:text-amber-200">{p.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">{p.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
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
        <div className="mt-8 rounded-xl border border-cyan-300/20 bg-cyan-300/[0.055] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-3xl">
              <h3 className="inline-flex items-center gap-2 font-display text-2xl font-black text-white"><Film className="size-5 text-cyan-200" aria-hidden /> A publication database, not a scraped content farm</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                MoviesMarvel uses locally curated facts, original analysis, and original typographic artwork. Titles are added when they can support useful criticism, context, or discovery — not simply because a database row exists.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/how-we-review" variant="secondary">How we review</ButtonLink>
              <ButtonLink href="/about" variant="ghost">About the publication</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <BecauseYouRated movies={getMovies()} series={getSeries()} />
      </Section>

      <Section>
        <SectionHeading eyebrow="Understand more" title="Explainers and viewing guides" description="Close readings, franchise context, and practical decision guides for readers who want more than a plot summary." href="/explainers" />
        <div className="grid gap-6 md:grid-cols-2">
          {editorial.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      </Section>
    </>
  );
}
