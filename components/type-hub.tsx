import type { ArticleType } from "@/data/articles";
import { getArticlesByType } from "@/lib/content";
import { ArticleCard } from "@/components/cards/article-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export function TypeHub({ type, title, description }: { type: ArticleType; title: string; description: string }) {
  const items = getArticlesByType(type);
  return (
    <>
      <PageHeader title={title} description={description} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <Container className="py-10 sm:py-14">
        {items.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-zinc-400">New coverage is in preparation.</p>
        )}
      </Container>
    </>
  );
}
