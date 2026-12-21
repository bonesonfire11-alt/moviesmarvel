import Link from "next/link";
import { CalendarDays, Star } from "lucide-react";
import type { Article } from "@/data/articles";
import { articleTypeLabels } from "@/data/articles";
import { getAuthor } from "@/data/authors";
import { getGenre } from "@/data/genres";
import { articlePath, formatDate, getMoviesForArticle, getSeriesForArticle } from "@/lib/content";
import { AuthorAvatar } from "@/components/articles/author-avatar";
import { EditorialArt } from "./editorial-art";

export function ArticleCard({ article }: { article: Article }) {
  const movie = getMoviesForArticle(article)[0];
  const show = getSeriesForArticle(article)[0];
  const visual = movie ?? show;
  const genre = getGenre(article.primaryGenre);
  const author = getAuthor(article.author);
  return (
    <Link href={articlePath(article)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.065]">
      <div className="aspect-[16/9] border-b border-white/10">
        <EditorialArt title={visual?.title ?? article.title} eyebrow={articleTypeLabels[article.type]} palette={visual?.palette} image={visual?.image} compact />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em]">
          <span className="text-amber-300">{articleTypeLabels[article.type]}</span>
          {genre ? <span className="text-zinc-500">{genre.name}</span> : null}
          {article.rating ? (
            <span className="ml-auto inline-flex items-center gap-1 text-zinc-200">
              <Star className="size-3.5 fill-amber-300 text-amber-300" aria-hidden /> {article.rating.toFixed(1)}
            </span>
          ) : null}
        </div>
        <h3 className="mt-3 font-display text-xl font-black leading-tight text-white transition group-hover:text-amber-200">{article.title}</h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-400">{article.excerpt}</p>
        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <AuthorAvatar author={author} size={28} />
          <div className="min-w-0">
            <p className="truncate text-xs font-black text-zinc-300">{author.name}</p>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-500">
              <CalendarDays className="size-3" aria-hidden /> {article.updatedAt ? `Updated ${formatDate(article.updatedAt)}` : formatDate(article.publishedAt)} · {article.readMin} min
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
