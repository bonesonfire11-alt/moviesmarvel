import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AuthorAvatar } from "@/components/articles/author-avatar";
import { ArticleCard } from "@/components/cards/article-card";
import { Container } from "@/components/ui/container";
import { articleTypeLabels } from "@/data/articles";
import { authors, getAuthor } from "@/data/authors";
import { getArticles } from "@/lib/content";
import { jsonLdPayload, openGraphImages } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const author = authors.find((item) => item.slug === slug);
  if (!author) return {};
  return {
    title: `${author.name} — ${author.role}`,
    description: author.bio,
    alternates: { canonical: `/authors/${author.slug}` },
    openGraph: {
      type: author.kind === "person" ? "profile" : "website",
      title: `${author.name} — ${author.role} | MoviesMarvel`,
      description: author.bio,
      url: `/authors/${author.slug}`,
      images: openGraphImages(),
    },
  };
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!authors.some((author) => author.slug === slug)) notFound();
  const author = getAuthor(slug);
  const articles = getArticles().filter((article) => article.author === author.slug);
  const byType = new Map<string, number>();
  for (const article of articles) byType.set(article.type, (byType.get(article.type) ?? 0) + 1);
  const entityLd = author.kind === "person"
    ? {
        "@type": "Person",
        name: author.name,
        jobTitle: author.role,
        description: author.bio,
        url: absoluteUrl(`/authors/${author.slug}`),
        worksFor: { "@type": "Organization", name: "MoviesMarvel", url: absoluteUrl("/") },
      }
    : {
        "@type": "Organization",
        name: author.name,
        description: `${author.bio}${author.disclosure ? ` ${author.disclosure}` : ""}`,
        url: absoluteUrl(`/authors/${author.slug}`),
        parentOrganization: { "@type": "Organization", name: "MoviesMarvel", url: absoluteUrl("/") },
      };
  const profileLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${author.name} — ${author.role}`,
    url: absoluteUrl(`/authors/${author.slug}`),
    mainEntity: entityLd,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdPayload(profileLd) }} />
      <section className="border-b border-white/10 bg-zinc-950/60">
        <Container className="py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
            <Link href="/" className="hover:text-amber-200">Home</Link> / <Link href="/authors" className="hover:text-amber-200">Authors</Link> / <span className="text-zinc-300">{author.name}</span>
          </nav>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <AuthorAvatar author={author} size={92} />
            <div className="min-w-0">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">{author.role}</p>
              <h1 className="mt-2 font-display text-4xl font-black tracking-tight text-white sm:text-5xl">{author.name}</h1>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.15em] text-zinc-500">{author.credentials}</p>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">{author.bio}</p>
              {author.disclosure && (
                <div className="mt-5 max-w-3xl rounded-xl border border-cyan-300/20 bg-cyan-300/[0.06] p-4 text-sm leading-6 text-zinc-400">
                  <span className="font-black uppercase tracking-[0.14em] text-cyan-200">Byline transparency:</span> {author.disclosure} Coverage published under this name is edited collectively and should not be read as the work of a fictional individual.
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {author.beats.map((beat) => (
                  <span key={beat} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-bold text-zinc-300">{beat}</span>
                ))}
              </div>
              <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-zinc-500">
                {articles.length} published article{articles.length === 1 ? "" : "s"}
                {byType.size ? ` · ${[...byType.entries()].map(([type, count]) => `${count} ${articleTypeLabels[type as keyof typeof articleTypeLabels] ?? type}${count === 1 ? "" : "s"}`).join(", ")}` : ""}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Published work</p>
            <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white">Articles by {author.name}</h2>
          </div>
          <Link href="/authors" className="text-sm font-black text-zinc-300 transition hover:text-amber-200">Full masthead</Link>
        </div>
        {articles.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-zinc-400">Coverage from this desk is currently in preparation.</p>
        )}
      </Container>
    </>
  );
}
