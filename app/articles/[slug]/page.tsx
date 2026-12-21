import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Minus, Star, UserRound } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialArt } from "@/components/cards/editorial-art";
import { MovieCard } from "@/components/cards/movie-card";
import { SeriesCard } from "@/components/cards/series-card";
import { Container } from "@/components/ui/container";
import { ScoreBadge } from "@/components/ui/score-badge";
import { articles, articleTypeLabels } from "@/data/articles";
import { getAuthor } from "@/data/authors";
import { getGenre } from "@/data/genres";
import { articlePath, formatDate, getArticle, getMoviesForArticle, getRelatedArticles, getSeriesForArticle } from "@/lib/content";
import { jsonLdPayload } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.keywords,
    alternates: { canonical: articlePath(article) },
    openGraph: {
      type: "article",
      title: `${article.title} | MoviesMarvel`,
      description: article.excerpt,
      url: articlePath(article),
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const author = getAuthor(article.author);
  const genre = getGenre(article.primaryGenre);
  const relatedMovies = getMoviesForArticle(article);
  const relatedSeries = getSeriesForArticle(article);
  const leadMovie = relatedMovies[0];
  const leadVisual = leadMovie ?? relatedSeries[0];
  const relatedArticles = getRelatedArticles(article, 3);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: { "@type": "Organization", name: author.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: `${siteConfig.url}${articlePath(article)}`,
  };
  const reviewJsonLd = article.rating && leadMovie ? {
    "@context": "https://schema.org",
    "@type": "Review",
    headline: article.title,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: author.name, url: siteConfig.url },
    itemReviewed: { "@type": "Movie", name: leadMovie.title, dateCreated: String(leadMovie.year), director: { "@type": "Person", name: leadMovie.director } },
    reviewRating: { "@type": "Rating", ratingValue: article.rating, bestRating: 10, worstRating: 0 },
    url: `${siteConfig.url}${articlePath(article)}`,
  } : undefined;
  const faqJsonLd = article.faq.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  } : undefined;
  const jsonItems: object[] = [articleJsonLd];
  if (reviewJsonLd) jsonItems.push(reviewJsonLd);
  if (faqJsonLd) jsonItems.push(faqJsonLd);
  const jsonLd = jsonLdPayload(...jsonItems);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <section className="border-b border-white/10 bg-zinc-950/60">
        <Container className="py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            <Link href="/" className="hover:text-amber-200">Home</Link> / <Link href={`/${article.type === "roundup" ? "best" : `${article.type}s`}`} className="hover:text-amber-200">{articleTypeLabels[article.type]}</Link> / <span className="text-zinc-300">{article.title}</span>
          </nav>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.18em]">
                <span className="rounded-full bg-amber-400 px-3 py-1.5 text-zinc-950">{articleTypeLabels[article.type]}</span>
                {genre ? <Link href={`/genres/${genre.slug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-zinc-300 hover:border-amber-300/40 hover:text-amber-200">{genre.name}</Link> : null}
              </div>
              <h1 className="mt-5 font-display text-4xl font-black leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">{article.title}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">{article.excerpt}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
                <span className="inline-flex items-center gap-2"><UserRound className="size-4 text-amber-300" aria-hidden />{author.name}</span>
                <span>{formatDate(article.publishedAt)}</span>
                <span>{article.readMin} min read</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/30">
              <div className="aspect-[16/9]">
                <EditorialArt title={leadVisual?.title ?? article.title} eyebrow={articleTypeLabels[article.type]} palette={leadVisual?.palette} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <article className="min-w-0">
            {article.takeaways?.length ? (
              <section className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.06] p-6">
                <h2 className="font-display text-2xl font-black text-white">Key takeaways</h2>
                <ul className="mt-4 space-y-3">
                  {article.takeaways.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-300">
                      <Check className="mt-1 size-4 shrink-0 text-cyan-200" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {article.rating ? (
              <section className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-6">
                <div className="flex flex-wrap items-start gap-5">
                  <ScoreBadge score={article.rating} large />
                  <div className="min-w-56 flex-1">
                    <h2 className="inline-flex items-center gap-2 font-display text-2xl font-black text-white"><Star className="size-5 fill-amber-300 text-amber-300" aria-hidden /> Editorial verdict</h2>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{article.bottomLine}</p>
                  </div>
                </div>
                {article.pros?.length || article.cons?.length ? (
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    {article.pros?.length ? (
                      <div>
                        <h3 className="text-sm font-black uppercase tracking-[0.16em] text-emerald-300">Strengths</h3>
                        <ul className="mt-3 space-y-2.5">
                          {article.pros.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-6 text-zinc-300"><Check className="mt-1 size-4 shrink-0 text-emerald-300" aria-hidden />{item}</li>)}
                        </ul>
                      </div>
                    ) : null}
                    {article.cons?.length ? (
                      <div>
                        <h3 className="text-sm font-black uppercase tracking-[0.16em] text-rose-300">Limitations</h3>
                        <ul className="mt-3 space-y-2.5">
                          {article.cons.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-6 text-zinc-300"><Minus className="mt-1 size-4 shrink-0 text-rose-300" aria-hidden />{item}</li>)}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </section>
            ) : null}

            <div className="mt-10 space-y-11">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-3xl font-black tracking-tight text-white">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 80)} className="mt-4 text-[1.04rem] leading-8 text-zinc-300">{paragraph}</p>
                  ))}
                  {section.list?.length ? (
                    <ul className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-300">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <section className="mt-12 rounded-2xl border border-amber-300/25 bg-amber-300/[0.07] p-6">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Bottom line</p>
              <p className="mt-3 font-display text-2xl font-black leading-tight text-white">{article.bottomLine}</p>
            </section>

            {article.faq.length ? (
              <section className="mt-12">
                <h2 className="font-display text-3xl font-black text-white">Frequently asked questions</h2>
                <div className="mt-5 space-y-3">
                  {article.faq.map((item) => (
                    <details key={item.q} className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 open:border-amber-300/30">
                      <summary className="cursor-pointer list-none font-bold text-zinc-100 transition group-open:text-amber-200">{item.q}</summary>
                      <p className="mt-3 text-sm leading-7 text-zinc-400">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-center gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-amber-400 font-display text-lg font-black text-zinc-950">{author.initials}</span>
                <div>
                  <h2 className="font-bold text-white">{author.name}</h2>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{author.role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-400">{author.bio}</p>
              <Link href="/editorial-policy" className="mt-4 inline-block text-sm font-black text-amber-300 hover:text-amber-200">Read our editorial policy</Link>
            </div>
            {relatedMovies.length ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <h2 className="font-display text-xl font-black text-white">Movies in this article</h2>
                <div className="mt-4 space-y-4">
                  {relatedMovies.slice(0, 2).map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
                </div>
              </div>
            ) : null}
            {relatedSeries.length ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <h2 className="font-display text-xl font-black text-white">Series in this article</h2>
                <div className="mt-4 space-y-4">
                  {relatedSeries.slice(0, 2).map((item) => <SeriesCard key={item.slug} item={item} />)}
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        {relatedArticles.length ? (
          <section className="mt-14 border-t border-white/10 pt-10">
            <h2 className="font-display text-3xl font-black text-white">Related coverage</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((item) => <ArticleCard key={item.slug} article={item} />)}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}
