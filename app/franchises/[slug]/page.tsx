import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, CircleHelp, Clock, Layers, ListOrdered } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialArt } from "@/components/cards/editorial-art";
import { MovieCard } from "@/components/cards/movie-card";
import { SeriesCard } from "@/components/cards/series-card";
import { Container } from "@/components/ui/container";
import { articles } from "@/data/articles";
import { franchises } from "@/data/franchises";
import { movies } from "@/data/movies";
import { series } from "@/data/series";
import { formatDate } from "@/lib/content";
import { jsonLdPayload, openGraphImages } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

const importanceStyles = {
  essential: "border-amber-300/35 bg-amber-300/10 text-amber-200",
  recommended: "border-cyan-300/30 bg-cyan-300/10 text-cyan-200",
  optional: "border-white/15 bg-white/[0.05] text-zinc-400",
} as const;

export function generateStaticParams() {
  return franchises.map((franchise) => ({ slug: franchise.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const franchise = franchises.find((item) => item.slug === slug);
  if (!franchise) return {};
  const images = openGraphImages(franchise.image, `${franchise.name} franchise guide artwork`);
  return {
    title: `${franchise.name} Watch Order & Franchise Guide`,
    description: franchise.description,
    alternates: { canonical: `/franchises/${franchise.slug}` },
    openGraph: {
      title: `${franchise.name} Watch Order & Franchise Guide | MoviesMarvel`,
      description: franchise.description,
      url: `/franchises/${franchise.slug}`,
      images,
    },
    twitter: { card: "summary_large_image", title: `${franchise.name} Watch Order & Franchise Guide | MoviesMarvel`, description: franchise.description, images: images.map((image) => image.url) },
  };
}

export default async function FranchisePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const franchise = franchises.find((item) => item.slug === slug);
  if (!franchise) notFound();

  const franchiseMovies = franchise.movieSlugs.map((item) => movies.find((movie) => movie.slug === item)).filter((movie): movie is NonNullable<typeof movie> => Boolean(movie));
  const franchiseSeries = franchise.seriesSlugs.map((item) => series.find((entry) => entry.slug === item)).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  const relatedArticles = franchise.articleSlugs.map((item) => articles.find((article) => article.slug === item)).filter((article): article is NonNullable<typeof article> => Boolean(article));
  const url = absoluteUrl(`/franchises/${franchise.slug}`);

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${franchise.name} Watch Order & Franchise Guide`,
    description: franchise.description,
    url,
    image: franchise.image ? absoluteUrl(franchise.image) : undefined,
    dateModified: franchise.updatedAt,
    publisher: { "@type": "Organization", name: "MoviesMarvel", url: absoluteUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: franchise.watchOrder.length,
      itemListElement: franchise.watchOrder.map((item) => ({
        "@type": "ListItem",
        position: item.order,
        name: item.title,
        description: item.note,
        url: item.href ? absoluteUrl(item.href) : url,
      })),
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: franchise.faq.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Franchises", item: absoluteUrl("/franchises") },
      { "@type": "ListItem", position: 3, name: franchise.name, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdPayload(collectionLd, faqLd, breadcrumbLd) }} />
      <section className="border-b border-white/10 bg-zinc-950/60">
        <Container className="py-9 sm:py-13">
          <nav aria-label="Breadcrumb" className="mb-7 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            <Link href="/" className="hover:text-amber-200">Home</Link> / <Link href="/franchises" className="hover:text-amber-200">Franchises</Link> / <span className="text-zinc-300">{franchise.name}</span>
          </nav>
          <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-end">
            <div>
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-300"><Layers className="size-4" aria-hidden /> {franchise.eyebrow}</p>
              <h1 className="mt-3 max-w-4xl font-display text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl">{franchise.name}: watch order, context, and where to start</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">{franchise.description}</p>
              <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-[0.13em] text-zinc-500">
                <span className="rounded-full border border-white/10 px-3 py-1.5">{franchiseMovies.length} films in database</span>
                <span className="rounded-full border border-white/10 px-3 py-1.5">{franchiseSeries.length} series in database</span>
                <span className="rounded-full border border-white/10 px-3 py-1.5">Updated {formatDate(franchise.updatedAt)}</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/30">
              <div className="aspect-[16/9]">
                <EditorialArt title={franchise.name} eyebrow="Franchise guide" palette={franchise.palette} image={franchise.image} priority sizes="(max-width: 1024px) 100vw, 620px" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0">
            <section className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.05] p-6">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-amber-300"><Clock className="size-4" aria-hidden /> Recommended order</div>
              <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white">Recommended viewing path</h2>
              <div className="mt-6 space-y-4">
                {franchise.watchOrder.map((item) => (
                  <article key={item.title} className="relative rounded-xl border border-white/10 bg-zinc-950/50 p-5 pl-6">
                    <span className="absolute left-0 top-0 h-full w-1 rounded-l-xl bg-amber-300/70" aria-hidden />
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.18em] text-zinc-500">{String(item.order).padStart(2, "0")} · {item.format}{item.year ? ` · ${item.year}` : ""}</p>
                        <h3 className="mt-1 font-display text-2xl font-black text-white">{item.title}</h3>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] ${importanceStyles[item.importance]}`}>{item.importance}</span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-zinc-400">{item.note}</p>
                    {item.href ? (
                      <Link href={item.href} className="mt-4 inline-flex items-center gap-2 text-sm font-black text-amber-300 transition hover:text-amber-200">
                        Open database entry <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-12 space-y-12">
              {franchise.sections.map((section, index) => (
                <section key={section.heading}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-black text-amber-300/70">{String(index + 1).padStart(2, "0")}</span>
                    <h2 className="font-display text-3xl font-black tracking-tight text-white">{section.heading}</h2>
                  </div>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 80)} className="mt-4 text-[1.04rem] leading-8 text-zinc-300">{paragraph}</p>
                  ))}
                  {section.list?.length ? (
                    <ul className="mt-5 space-y-3 rounded-xl border border-white/10 bg-white/[0.035] p-5">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-300">
                          <Check className="mt-0.5 size-4 shrink-0 text-amber-300" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <section className="mt-12">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-amber-300"><CircleHelp className="size-4" aria-hidden /> Reader questions</div>
              <h2 className="mt-2 font-display text-3xl font-black text-white">{franchise.name} FAQ</h2>
              <div className="mt-5 space-y-3">
                {franchise.faq.map((item) => (
                  <details key={item.q} className="group rounded-xl border border-white/10 bg-white/[0.035] p-5 open:border-amber-300/30">
                    <summary className="cursor-pointer list-none font-bold text-zinc-100 transition group-open:text-amber-200">{item.q}</summary>
                    <p className="mt-3 text-sm leading-7 text-zinc-400">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            {relatedArticles.length ? (
              <section className="mt-12">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">Related coverage</p>
                    <h2 className="mt-2 font-display text-3xl font-black text-white">Reviews, explainers, and guides</h2>
                  </div>
                  <Link href="/reviews" className="text-sm font-black text-zinc-300 transition hover:text-amber-200">All reviews</Link>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {relatedArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h2 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-zinc-400"><ListOrdered className="size-4 text-amber-300" aria-hidden /> Essential path</h2>
              <ol className="mt-4 space-y-3">
                {franchise.watchOrder.filter((item) => item.importance === "essential").map((item) => (
                  <li key={item.title} className="flex gap-3 text-sm leading-6 text-zinc-300">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-amber-300 text-xs font-black text-zinc-950">{item.order}</span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ol>
            </div>

            {franchiseMovies.length ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <h2 className="font-display text-xl font-black text-white">Films in this guide</h2>
                <div className="mt-4 space-y-4">
                  {franchiseMovies.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}
                </div>
              </div>
            ) : null}
            {franchiseSeries.length ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <h2 className="font-display text-xl font-black text-white">Series in this guide</h2>
                <div className="mt-4 space-y-4">
                  {franchiseSeries.map((item) => <SeriesCard key={item.slug} item={item} />)}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </Container>
    </>
  );
}
