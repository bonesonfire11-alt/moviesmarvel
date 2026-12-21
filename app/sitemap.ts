import type { MetadataRoute } from "next";
import { authors } from "@/data/authors";
import { franchises } from "@/data/franchises";
import { genres } from "@/data/genres";
import { movies } from "@/data/movies";
import { series } from "@/data/series";
import { articlePath, getArticles } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

const staticRoutes = [
  { path: "/", priority: 1 },
  { path: "/movies", priority: 0.9 },
  { path: "/series", priority: 0.9 },
  { path: "/latest", priority: 0.85 },
  { path: "/franchises", priority: 0.85 },
  { path: "/reviews", priority: 0.9 },
  { path: "/best", priority: 0.85 },
  { path: "/compare", priority: 0.82 },
  { path: "/explainers", priority: 0.85 },
  { path: "/guides", priority: 0.8 },
  { path: "/search", priority: 0.55 },
  { path: "/about", priority: 0.6 },
  { path: "/authors", priority: 0.65 },
  { path: "/how-we-review", priority: 0.7 },
  { path: "/corrections", priority: 0.55 },
  { path: "/editorial-policy", priority: 0.6 },
  { path: "/contact", priority: 0.55 },
  { path: "/roadmap", priority: 0.5 },
  { path: "/privacy-policy", priority: 0.4 },
  { path: "/terms", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((route) => ({ url: absoluteUrl(route.path), priority: route.priority, changeFrequency: "weekly" as const })),
    ...authors.map((author) => ({ url: absoluteUrl(`/authors/${author.slug}`), priority: 0.55, changeFrequency: "monthly" as const })),
    ...franchises.map((franchise) => ({ url: absoluteUrl(`/franchises/${franchise.slug}`), lastModified: new Date(franchise.updatedAt), priority: 0.82, changeFrequency: "monthly" as const })),
    ...genres.map((genre) => ({ url: absoluteUrl(`/genres/${genre.slug}`), priority: 0.75, changeFrequency: "weekly" as const })),
    ...movies.map((movie) => ({ url: absoluteUrl(`/movies/${movie.slug}`), priority: 0.8, changeFrequency: "monthly" as const })),
    ...series.map((item) => ({ url: absoluteUrl(`/series/${item.slug}`), priority: 0.8, changeFrequency: "monthly" as const })),
    ...getArticles().map((article) => ({
      url: absoluteUrl(articlePath(article)),
      lastModified: new Date(article.updatedAt ?? article.publishedAt),
      priority: 0.85,
      changeFrequency: "monthly" as const,
    })),
  ];
}
