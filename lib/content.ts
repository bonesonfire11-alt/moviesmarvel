import { articles, type Article, type ArticleType } from "@/data/articles";
import { franchises } from "@/data/franchises";
import { movies, type Movie } from "@/data/movies";
import { series, type Series } from "@/data/series";

export function getArticles() {
  return [...articles].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByType(type: ArticleType) {
  return getArticles().filter((article) => article.type === type);
}

export function getArticlesByGenre(genre: string) {
  return getArticles().filter((article) => article.primaryGenre === genre);
}

export function getMovies() {
  return [...movies].sort((a, b) => b.editorialScore - a.editorialScore || b.year - a.year);
}

export function getMoviesByGenre(genre: string) {
  return getMovies().filter((movie) => movie.genres.includes(genre));
}

export function getSeries() {
  return [...series].sort((a, b) => b.editorialScore - a.editorialScore || b.startYear - a.startYear);
}

export function getSeriesByGenre(genre: string) {
  return getSeries().filter((item) => item.genres.includes(genre));
}

export function getArticlesForMovie(movieSlug: string) {
  return getArticles().filter((article) => article.movieSlugs.includes(movieSlug));
}

export function getArticlesForSeries(seriesSlug: string) {
  return getArticles().filter((article) => article.seriesSlugs?.includes(seriesSlug));
}

export function getMoviesForArticle(article: Article): Movie[] {
  return article.movieSlugs.map((slug) => movies.find((movie) => movie.slug === slug)).filter((movie): movie is Movie => Boolean(movie));
}

export function getSeriesForArticle(article: Article): Series[] {
  return (article.seriesSlugs ?? []).map((slug) => series.find((item) => item.slug === slug)).filter((item): item is Series => Boolean(item));
}

export function getFranchisesForMovie(movieSlug: string) {
  return franchises.filter((franchise) => franchise.movieSlugs.includes(movieSlug));
}

export function getFranchisesForSeries(seriesSlug: string) {
  return franchises.filter((franchise) => franchise.seriesSlugs.includes(seriesSlug));
}

export function getFranchisesForArticle(article: Article) {
  return franchises.filter((franchise) =>
    franchise.articleSlugs.includes(article.slug) ||
    franchise.movieSlugs.some((slug) => article.movieSlugs.includes(slug)) ||
    franchise.seriesSlugs.some((slug) => article.seriesSlugs?.includes(slug) ?? false),
  );
}

export function getRelatedArticles(article: Article, limit = 3) {
  return getArticles()
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      const sharedMovies = candidate.movieSlugs.filter((slug) => article.movieSlugs.includes(slug)).length;
      const sharedSeries = (candidate.seriesSlugs ?? []).filter((slug) => article.seriesSlugs?.includes(slug)).length;
      const score = sharedMovies * 3 + sharedSeries * 3 + (candidate.primaryGenre === article.primaryGenre ? 1 : 0) + (candidate.type === article.type ? 0.5 : 0);
      return { candidate, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.candidate);
}

export function articlePath(article: Article) {
  return `/articles/${article.slug}`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function formatRuntime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}
