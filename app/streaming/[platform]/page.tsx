import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { PlatformPickCard } from "@/components/cards/platform-pick-card";
import { ArticleCard } from "@/components/cards/article-card";
import { platforms, getPlatform } from "@/data/platforms";
import { getArticles } from "@/lib/content";

export function generateStaticParams() {
  return platforms.map((p) => ({ platform: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ platform: string }> }): Promise<Metadata> {
  const { platform } = await params;
  const p = getPlatform(platform);
  if (!p) return {};
  return {
    title: `Best on ${p.name} — what to watch, by genre`,
    description: `${p.tagline} Editor-curated picks across every genre, trending titles, and coverage of ${p.name}'s biggest series and films.`,
    alternates: { canonical: `/streaming/${p.slug}` },
  };
}

export default async function PlatformPage({ params }: { params: Promise<{ platform: string }> }) {
  const { platform } = await params;
  const p = getPlatform(platform);
  if (!p) notFound();
  const accent = p.palette[0];
  const articles = getArticles()
    .filter((a) => {
      const hay = `${a.title} ${a.excerpt ?? ""} ${(a.keywords ?? []).join(" ")}`.toLowerCase();
      return hay.includes(p.name.toLowerCase()) || (p.slug === "jiohotstar" && hay.includes("hotstar"));
    })
    .slice(0, 6);

  return (
    <>
      <PageHeader
        eyebrow="Streaming hub"
        title={`Best of ${p.name}`}
        description={p.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: "Streaming", href: "/streaming" }, { label: p.name }]}
      />
      <Section>
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl font-black text-white">The essentials</h2>
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">editor-curated</span>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.heroPicks.filter((pick) => pick.entitySlug).map((pick) => (
            <PlatformPickCard key={pick.title} pick={pick} accent={accent} palette={p.palette} />
          ))}
        </div>
      </Section>
      {p.genreSections.map((section) => {
        const wiredPicks = section.picks.filter((pick) => pick.entitySlug);
        if (wiredPicks.length === 0) return null;
        return (
        <Container key={section.genre} className="pb-12">
          <h2 className="font-display text-2xl font-black capitalize text-white">
            Best {section.genre} on {p.name}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wiredPicks.map((pick) => (
              <PlatformPickCard key={pick.title} pick={pick} accent={accent} palette={p.palette} />
            ))}
          </div>
        </Container>
        );
      })}
      {articles.length > 0 && (
        <Container className="pb-12">
          <h2 className="font-display text-2xl font-black text-white">{p.name} coverage</h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      )}
      <Container className="pb-14">
        <h2 className="font-display text-xl font-black text-white">More streaming hubs</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {platforms
            .filter((x) => x.slug !== p.slug)
            .map((x) => (
              <Link
                key={x.slug}
                href={`/streaming/${x.slug}`}
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200"
              >
                {x.name}
              </Link>
            ))}
        </div>
      </Container>
    </>
  );
}
