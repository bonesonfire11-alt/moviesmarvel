import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { articleTypeLabels, type ArticleType } from "@/data/articles";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Editorial Archive — Reviews, Explainers, Guides & Comparisons",
  description: "Browse every original MoviesMarvel review, explainer, viewing guide, ranked guide, and comparison in one editorial archive.",
  alternates: { canonical: "/articles" },
};

const typeLinks: { type: ArticleType; href: string; description: string }[] = [
  { type: "review", href: "/reviews", description: "Scored film and series criticism" },
  { type: "roundup", href: "/best", description: "Curated ranked viewing lists" },
  { type: "comparison", href: "/compare", description: "Decision-focused versus pieces" },
  { type: "explainer", href: "/explainers", description: "Endings, scenes, and story analysis" },
  { type: "guide", href: "/guides", description: "Practical viewing pathways" },
];

export default function ArticlesPage() {
  const articles = getArticles();
  return (
    <>
      <PageHeader
        eyebrow="Editorial archive"
        title="Every MoviesMarvel article"
        description="The complete archive of original reviews, explainers, viewing guides, ranked guides, and comparisons — organized for readers who want context before committing time."
        crumbs={[{ label: "Home", href: "/" }, { label: "Articles" }]}
      />
      <Container className="py-10 sm:py-14">
        <section aria-labelledby="article-types">
          <h2 id="article-types" className="font-display text-3xl font-black tracking-tight text-white">Browse by editorial format</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {typeLinks.map((item) => {
              const count = articles.filter((article) => article.type === item.type).length;
              return (
                <Link key={item.type} href={item.href} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-amber-300/35 hover:bg-white/[0.065]">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">{articleTypeLabels[item.type]}</p>
                  <p className="mt-2 font-display text-3xl font-black text-white">{count}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-black text-zinc-300 transition group-hover:text-amber-200">Open hub <ArrowRight className="size-4" aria-hidden /></p>
                </Link>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="all-articles" className="mt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <h2 id="all-articles" className="font-display text-3xl font-black tracking-tight text-white">Latest editorial coverage</h2>
              <p className="mt-2 text-sm text-zinc-500">{articles.length} articles, newest first.</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        </section>
      </Container>
    </>
  );
}
