import type { Metadata } from "next";
import { SearchClient, type SearchItem } from "@/components/search/search-client";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { articleTypeLabels } from "@/data/articles";
import { articlePath, getArticles, getMovies, getSeries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Search",
  description: "Search MoviesMarvel reviews, explainers, viewing guides, and curated movie pages.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const movieItems: SearchItem[] = getMovies().map((movie) => ({
    type: "movie",
    title: movie.title,
    href: `/movies/${movie.slug}`,
    description: movie.logline,
    meta: `Movie · ${movie.year}`,
    haystack: `${movie.title} ${movie.year} ${movie.director} ${movie.cast.join(" ")} ${movie.genres.join(" ")} ${movie.keywords.join(" ")}`.toLowerCase(),
  }));
  const seriesItems: SearchItem[] = getSeries().map((item) => ({
    type: "series",
    title: item.title,
    href: `/series/${item.slug}`,
    description: item.logline,
    meta: `Series · ${item.network}`,
    haystack: `${item.title} ${item.startYear} ${item.endYear ?? ""} ${item.creator} ${item.network} ${item.cast.join(" ")} ${item.genres.join(" ")} ${item.keywords.join(" ")}`.toLowerCase(),
  }));
  const articleItems: SearchItem[] = getArticles().map((article) => ({
    type: "article",
    title: article.title,
    href: articlePath(article),
    description: article.excerpt,
    meta: articleTypeLabels[article.type],
    haystack: `${article.title} ${article.excerpt} ${article.keywords.join(" ")} ${article.primaryGenre} ${articleTypeLabels[article.type]}`.toLowerCase(),
  }));

  return (
    <>
      <PageHeader title="Search MoviesMarvel" description="Search across locally curated movie pages, series pages, and original editorial coverage." crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      <Container className="py-10 sm:py-14">
        <SearchClient items={[...movieItems, ...seriesItems, ...articleItems]} initialQuery={q} />
      </Container>
    </>
  );
}
