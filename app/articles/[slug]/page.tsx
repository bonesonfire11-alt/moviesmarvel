import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ListOrdered, Minus, Star } from "lucide-react";
import { AuthorAvatar } from "@/components/articles/author-avatar";
import { ComparisonMatrix } from "@/components/articles/comparison-matrix";
import { DecisionBar } from "@/components/articles/decision-bar";
import { ReadingProgress } from "@/components/articles/reading-progress";
import { ShareLinks } from "@/components/articles/share-links";
import { SpoilerGate } from "@/components/articles/spoiler-gate";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialArt } from "@/components/cards/editorial-art";
import { FranchiseGuideCard } from "@/components/cards/franchise-guide-card";
import { MovieCard } from "@/components/cards/movie-card";
import { SeriesCard } from "@/components/cards/series-card";
import { Container } from "@/components/ui/container";
import { ScoreBadge } from "@/components/ui/score-badge";
import { articles, articleTypeLabels, type ArticleSection } from "@/data/articles";
import { getAuthor } from "@/data/authors";
import { getGenre } from "@/data/genres";
import { articlePath, formatDate, getArticle, getFranchisesForArticle, getMoviesForArticle, getRelatedArticles, getSeriesForArticle } from "@/lib/content";
import { jsonLdPayload, openGraphImages } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { CommentsSection } from "@/components/engage/comments-section";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const leadVisual = getMoviesForArticle(article)[0] ?? getSeriesForArticle(article)[0];
  const images = openGraphImages(article.image ?? leadVisual?.image, `${article.title} — MoviesMarvel`);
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
      images,
    },
    twitter: { card: "summary_large_image", title: `${article.title} | MoviesMarvel`, description: article.excerpt, images: images.map((image) => image.url) },
  };
}

function sectionId(index: number) {
  return `section-${index + 1}`;
}

function ArticleSectionBlock({ section, sectionIndex }: { section: ArticleSection; sectionIndex: number }) {
  return (
    <section id={sectionId(sectionIndex)} className="scroll-mt-28">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-sm font-black text-amber-300/70">{String(sectionIndex + 1).padStart(2, "0")}</span>
        <h2 className="font-display text-3xl font-black tracking-tight text-white">{section.heading}</h2>
      </div>
      {section.paragraphs.map((paragraph, paragraphIndex) => (
        <p
          key={paragraph.slice(0, 80)}
          className={sectionIndex === 0 && paragraphIndex === 0
            ? "mt-4 text-[1.08rem] leading-8 text-zinc-200 first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-black first-letter:leading-[0.72] first-letter:text-amber-300"
            : "mt-4 text-[1.04rem] leading-8 text-zinc-300"}
        >
          {paragraph}
        </p>
      ))}
      {section.list?.length ? (
        <ul className="mt-5 space-y-3 rounded-xl border border-white/10 bg-white/[0.035] p-5">
          {section.list.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-300">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const author = getAuthor(article.author);
  const genre = getGenre(article.primaryGenre);
  const relatedMovies = getMoviesForArticle(article);
  const relatedSeries = getSeriesForArticle(article);
  const relatedFranchises = getFranchisesForArticle(article).slice(0, 2);
  const leadMovie = relatedMovies[0];
  const leadSeries = relatedSeries[0];
  const leadVisual = leadMovie ?? leadSeries;
  const relatedArticles = getRelatedArticles(article, 3);
  const isSpoilerArticle = article.type === "explainer" || /ending|finale|explained/i.test(article.title);
  const spoilerBoundaryIndex = isSpoilerArticle ? Math.min(2, article.sections.length) : article.sections.length;
  const visibleSections = article.sections.slice(0, spoilerBoundaryIndex);
  const spoilerSections = article.sections.slice(spoilerBoundaryIndex);
  const url = absoluteUrl(articlePath(article));
  const wordCount = article.sections.reduce((total, section) => total + section.paragraphs.join(" ").split(/\s+/).length + (section.list?.join(" ").split(/\s+/).length ?? 0), 0);
  const hubPath = article.type === "roundup" ? "/best" : article.type === "comparison" ? "/compare" : `/${article.type}s`;
  const authorEntity = author.kind === "person"
    ? { "@type": "Person", name: author.name, jobTitle: author.role, url: absoluteUrl(`/authors/${author.slug}`) }
    : { "@type": "Organization", name: author.name, url: absoluteUrl(`/authors/${author.slug}`) };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.image ? absoluteUrl(article.image) : leadVisual?.image ? absoluteUrl(leadVisual.image) : absoluteUrl("/opengraph-image"),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: authorEntity,
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url, logo: absoluteUrl("/apple-icon.png") },
    mainEntityOfPage: url,
    articleSection: genre?.name ?? article.primaryGenre,
    inLanguage: "en-US",
    keywords: article.keywords,
    wordCount,
    isAccessibleForFree: true,
  };
  const reviewedEntity = leadMovie
    ? { "@type": "Movie", name: leadMovie.title, dateCreated: String(leadMovie.year), director: { "@type": "Person", name: leadMovie.director } }
    : leadSeries
      ? { "@type": "TVSeries", name: leadSeries.title, dateCreated: String(leadSeries.startYear), creator: { "@type": "Person", name: leadSeries.creator } }
      : undefined;
  const reviewJsonLd = article.rating && reviewedEntity ? {
    "@context": "https://schema.org",
    "@type": "Review",
    headline: article.title,
    datePublished: article.publishedAt,
    author: authorEntity,
    itemReviewed: reviewedEntity,
    reviewRating: { "@type": "Rating", ratingValue: article.rating, bestRating: 10, worstRating: 0 },
    url,
  } : undefined;
  const faqJsonLd = article.faq.length ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  } : undefined;
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: articleTypeLabels[article.type], item: absoluteUrl(hubPath) },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };
  const jsonItems: object[] = [articleJsonLd, breadcrumbJsonLd];
  if (reviewJsonLd) jsonItems.push(reviewJsonLd);
  if (faqJsonLd) jsonItems.push(faqJsonLd);
  const jsonLd = jsonLdPayload(...jsonItems);

  return (
    <>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <section className="border-b border-white/10 bg-zinc-950/60">
        <Container className="py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            <Link href="/" className="hover:text-amber-200">Home</Link>
            <span className="text-zinc-700">/</span>
            <Link href={hubPath} className="hover:text-amber-200">{articleTypeLabels[article.type]}</Link>
            <span className="text-zinc-700">/</span>
            <span className="inline-block max-w-[18rem] truncate align-bottom text-zinc-300 sm:max-w-none">{article.title}</span>
          </nav>
          <div className="grid gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.18em]">
                <span className="rounded-full bg-amber-400 px-3 py-1.5 text-zinc-950">{articleTypeLabels[article.type]}</span>
                {genre ? <Link href={`/genres/${genre.slug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200">{genre.name}</Link> : null}
              </div>
              <h1 className="mt-5 max-w-5xl font-display text-[2.2rem] font-black leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-6xl">{article.title}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">{article.excerpt}</p>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-y border-white/10 py-4">
                <Link href={`/authors/${author.slug}`} className="group flex min-w-0 items-center gap-3">
                  <AuthorAvatar author={author} size={46} />
                  <span>
                    <span className="block text-sm font-black text-white transition group-hover:text-amber-200">{author.name}</span>
                    <span className="mt-0.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">{author.role}</span>
                    {author.kind === "desk" ? <span className="mt-1 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.13em] text-cyan-200">Editorial desk</span> : null}
                  </span>
                </Link>
                <div className="hidden h-8 w-px bg-white/10 sm:block" aria-hidden />
                <div className="text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">
                  <p>Published {formatDate(article.publishedAt)}</p>
                  <p className="mt-1">{article.readMin} min read{article.updatedAt ? ` · Updated ${formatDate(article.updatedAt)}` : ""}</p>
                </div>
                <ShareLinks url={url} title={article.title} />
              </div>
              {article.updateNote ? (
                <div className="mt-4 rounded-lg border border-cyan-300/20 bg-cyan-300/[0.05] p-3 text-xs leading-5 text-zinc-400">
                  <span className="font-black uppercase tracking-[0.14em] text-cyan-200">Update note:</span> {article.updateNote}
                </div>
              ) : null}
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/30">
              <div className="aspect-[16/9]">
                <EditorialArt title={leadVisual?.title ?? article.title} eyebrow={articleTypeLabels[article.type]} palette={leadVisual?.palette} image={article.image ?? leadVisual?.image} priority sizes="(max-width: 1024px) 100vw, 620px" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0">
            {article.takeaways?.length ? (
              <section className="rounded-xl border border-cyan-300/20 bg-cyan-300/[0.055] p-6">
                <h2 className="flex items-center gap-2 font-display text-2xl font-black text-white"><Check className="size-5 text-cyan-200" aria-hidden /> Key takeaways</h2>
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

            {leadMovie || leadSeries ? (
              <div className={article.takeaways?.length ? "mt-8" : ""}>
                <DecisionBar movie={leadMovie} show={leadSeries} />
              </div>
            ) : null}

            <ComparisonMatrix article={article} />

            {article.rating ? (
              <section className="mt-8 rounded-xl border border-amber-300/20 bg-amber-300/[0.055] p-6">
                <div className="flex flex-wrap items-start gap-5">
                  <ScoreBadge score={article.rating} large />
                  <div className="min-w-56 flex-1">
                    <h2 className="inline-flex items-center gap-2 font-display text-2xl font-black text-white"><Star className="size-5 fill-amber-300 text-amber-300" aria-hidden /> Editorial verdict</h2>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{article.bottomLine}</p>
                    <Link href="/how-we-review" className="mt-3 inline-block text-xs font-black uppercase tracking-[0.16em] text-amber-300 transition hover:text-amber-200">How MoviesMarvel scores</Link>
                  </div>
                  {article.rating >= 8.5 ? (
                    <span className="rounded-full border border-amber-300/35 bg-amber-300/10 px-3 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-amber-200">Editor&apos;s choice</span>
                  ) : null}
                </div>
                {article.pros?.length || article.cons?.length ? (
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    {article.pros?.length ? (
                      <div className="rounded-lg border border-emerald-300/15 bg-emerald-300/[0.045] p-4">
                        <h3 className="text-sm font-black uppercase tracking-[0.16em] text-emerald-300">Strengths</h3>
                        <ul className="mt-3 space-y-2.5">
                          {article.pros.map((item) => <li key={item} className="flex gap-2.5 text-sm leading-6 text-zinc-300"><Check className="mt-1 size-4 shrink-0 text-emerald-300" aria-hidden />{item}</li>)}
                        </ul>
                      </div>
                    ) : null}
                    {article.cons?.length ? (
                      <div className="rounded-lg border border-rose-300/15 bg-rose-300/[0.04] p-4">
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

            <details className="mt-8 rounded-xl border border-white/10 bg-white/[0.035] lg:hidden">
              <summary className="flex cursor-pointer items-center gap-2 px-5 py-4 text-xs font-black uppercase tracking-[0.18em] text-zinc-400 transition hover:text-amber-200">
                <ListOrdered className="size-4" aria-hidden /> In this article
              </summary>
              <ul className="space-y-1 border-t border-white/10 px-5 py-4">
                {article.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a href={`#${sectionId(index)}`} className="block border-l-2 border-white/10 py-1.5 pl-3 text-sm text-zinc-400 transition hover:border-amber-300 hover:text-white">{section.heading}</a>
                  </li>
                ))}
                {article.faq.length ? <li><a href="#faq" className="block border-l-2 border-white/10 py-1.5 pl-3 text-sm text-zinc-400 transition hover:border-amber-300 hover:text-white">FAQ</a></li> : null}
              </ul>
            </details>

            <div className="mt-11 space-y-12">
              {visibleSections.map((section, sectionIndex) => (
                <ArticleSectionBlock key={section.heading} section={section} sectionIndex={sectionIndex} />
              ))}
              {spoilerSections.length ? (
                <SpoilerGate>
                  <div className="space-y-12">
                    {spoilerSections.map((section, offset) => (
                      <ArticleSectionBlock key={section.heading} section={section} sectionIndex={spoilerBoundaryIndex + offset} />
                    ))}
                  </div>
                </SpoilerGate>
              ) : null}
            </div>

            <section className="mt-12 rounded-xl border border-amber-300/25 bg-amber-300/[0.065] p-6">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Bottom line</p>
              <p className="mt-3 font-display text-2xl font-black leading-tight text-white">{article.bottomLine}</p>
            </section>

            {article.faq.length ? (
              <section id="faq" className="mt-12 scroll-mt-28">
                <h2 className="font-display text-3xl font-black text-white">Frequently asked questions</h2>
                <div className="mt-5 space-y-3">
                  {article.faq.map((item) => (
                    <details key={item.q} className="group rounded-xl border border-white/10 bg-white/[0.035] p-5 open:border-amber-300/30">
                      <summary className="cursor-pointer list-none font-bold text-zinc-100 transition group-open:text-amber-200">{item.q}</summary>
                      <p className="mt-3 text-sm leading-7 text-zinc-400">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ) : null}

            <section className="mt-12 rounded-xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex flex-col gap-5 sm:flex-row">
                <AuthorAvatar author={author} size={64} />
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">{author.kind === "person" ? "About the author" : "About this desk"}</p>
                  <h2 className="mt-1 font-display text-2xl font-black text-white">
                    <Link href={`/authors/${author.slug}`} className="transition hover:text-amber-200">{author.name}</Link>
                  </h2>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{author.credentials}</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{author.bio}</p>
                  {author.disclosure && <p className="mt-3 text-xs leading-6 text-zinc-500">{author.disclosure}</p>}
                </div>
              </div>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="hidden rounded-xl border border-white/10 bg-white/[0.04] p-5 lg:block">
              <h2 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-zinc-400"><ListOrdered className="size-4 text-amber-300" aria-hidden /> In this article</h2>
              <ul className="mt-4 space-y-1">
                {article.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a href={`#${sectionId(index)}`} className="block border-l-2 border-white/10 py-1.5 pl-3 text-sm leading-5 text-zinc-400 transition hover:border-amber-300 hover:text-white">{section.heading}</a>
                  </li>
                ))}
                {article.faq.length ? <li><a href="#faq" className="block border-l-2 border-white/10 py-1.5 pl-3 text-sm text-zinc-400 transition hover:border-amber-300 hover:text-white">FAQ</a></li> : null}
              </ul>
            </div>

            {relatedFranchises.map((franchise) => <FranchiseGuideCard key={franchise.slug} franchise={franchise} compact />)}

            <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.055] p-5">
              <h2 className="font-display text-xl font-black text-white">Our review standard</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">Scores are comparative critical judgments, not purchased placement or marketing copy. Read the scale, methodology, and independence rules.</p>
              <Link href="/how-we-review" className="mt-4 inline-block text-sm font-black text-amber-300 hover:text-amber-200">How we review</Link>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="font-display text-xl font-black text-white">Accuracy note</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-400">Core credits, release context, and franchise ordering are checked against primary or authoritative sources before publication. Corrections are handled visibly through the corrections policy.</p>
              <Link href="/corrections" className="mt-4 inline-block text-sm font-black text-amber-300 hover:text-amber-200">Corrections policy</Link>
            </div>

            {relatedMovies.length ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <h2 className="font-display text-xl font-black text-white">Movies in this article</h2>
                <div className="mt-4 space-y-4">
                  {relatedMovies.slice(0, 2).map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
                </div>
              </div>
            ) : null}
            {relatedSeries.length ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <h2 className="font-display text-xl font-black text-white">Series in this article</h2>
                <div className="mt-4 space-y-4">
                  {relatedSeries.slice(0, 2).map((item) => <SeriesCard key={item.slug} item={item} />)}
                </div>
              </div>
            ) : null}
          </aside>
        </div>

        <div className="mt-14 max-w-3xl">
          <CommentsSection type="article" slug={article.slug} />
        </div>

        {relatedArticles.length ? (
          <section className="mt-14 border-t border-white/10 pt-10">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Continue reading</p>
            <h2 className="mt-2 font-display text-3xl font-black text-white">Related coverage</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((item) => <ArticleCard key={item.slug} article={item} />)}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}
