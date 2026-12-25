import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Scale } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ScoreBadge } from "@/components/ui/score-badge";
import { getMovie } from "@/data/movies";
import { getSeries as findSeries } from "@/data/series";
import { getVersusPair, versusPairs } from "@/data/versus";
import { jsonLdPayload } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Entity = {
  title: string;
  year?: number;
  startYear?: number;
  endYear?: number | null;
  logline: string;
  editorialScore: number;
  slug: string;
  href: string;
  typeLabel: string;
};

function resolve(type: "movie" | "series", slug: string): Entity | null {
  if (type === "movie") {
    const movie = getMovie(slug);
    if (!movie) return null;
    return { title: movie.title, year: movie.year, logline: movie.logline, editorialScore: movie.editorialScore, slug, href: `/movies/${slug}`, typeLabel: "Film" };
  }
  const item = findSeries(slug);
  if (!item) return null;
  return { title: item.title, startYear: item.startYear, endYear: item.endYear, logline: item.logline, editorialScore: item.editorialScore, slug, href: `/series/${slug}`, typeLabel: "Series" };
}

export function generateStaticParams() {
  return versusPairs.map((pair) => ({ slug: pair.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pair = getVersusPair(slug);
  if (!pair) return {};
  const a = resolve(pair.aType, pair.aSlug);
  const b = resolve(pair.bType, pair.bSlug);
  if (!a || !b) return {};
  const title = `${a.title} vs ${b.title}: which should you watch?`;
  return {
    title,
    description: `${pair.lede} Verdict, side-by-side scores, and honest guidance from MoviesMarvel.`,
    alternates: { canonical: `/versus/${pair.slug}` },
  };
}

export default async function VersusPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pair = getVersusPair(slug);
  if (!pair) notFound();
  const a = resolve(pair.aType, pair.aSlug);
  const b = resolve(pair.bType, pair.bSlug);
  if (!a || !b) notFound();

  const jsonLd = jsonLdPayload({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${a.title} vs ${b.title}`,
    description: pair.lede,
    dateModified: pair.updatedAt,
    mainEntityOfPage: absoluteUrl(`/versus/${pair.slug}`),
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Container className="py-10 sm:py-14">
        <p className="font-mono text-[11px] font-black uppercase tracking-[0.22em] text-amber-300/90">
          <Scale className="mr-1.5 inline-block size-3.5 -translate-y-px" aria-hidden /> Head to head
        </p>
        <h1 className="mt-3 font-display text-4xl font-black leading-tight text-white sm:text-5xl">
          {a.title} <span className="text-zinc-600">vs</span> {b.title}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-400">{pair.lede}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[{ entity: a, type: pair.aType }, { entity: b, type: pair.bType }].map(({ entity, type }) => (
            <Link key={entity.slug} href={entity.href} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-amber-300/40">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-zinc-500">{entity.typeLabel}</p>
                  <h2 className="mt-1 font-display text-2xl font-black text-white group-hover:text-amber-200">{entity.title}</h2>
                  <p className="mt-1 text-xs font-bold text-zinc-500">
                    {entity.year ?? (entity.endYear ? `${entity.startYear}–${entity.endYear}` : `${entity.startYear}–present`)}
                  </p>
                </div>
                <ScoreBadge score={entity.editorialScore} />
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{entity.logline}</p>
              <p className="mt-3 text-xs font-black uppercase tracking-[0.14em] text-amber-300/80">Read our full {type} analysis →</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 max-w-3xl">
          {pair.sections.map((section) => (
            <div key={section.heading} className="mt-10 first:mt-0">
              <h2 className="font-display text-2xl font-black text-white">{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="mt-4 leading-8 text-zinc-300">{paragraph}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="font-display text-xl font-black text-white">Watch {a.title} if…</h2>
            <ul className="mt-4 space-y-3">
              {pair.watchAIf.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-300">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-300" aria-hidden /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="font-display text-xl font-black text-white">Watch {b.title} if…</h2>
            <ul className="mt-4 space-y-3">
              {pair.watchBIf.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-300">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-300" aria-hidden /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-6">
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">The bottom line</p>
          <p className="mt-3 text-lg font-medium leading-8 text-white">{pair.bottomLine}</p>
        </div>

        <p className="mt-8 text-xs text-zinc-600">
          More verdicts: <Link href="/compare" className="font-bold text-amber-300 hover:text-amber-200">comparisons</Link> · <Link href="/movies" className="font-bold text-amber-300 hover:text-amber-200">all films</Link> · <Link href="/series" className="font-bold text-amber-300 hover:text-amber-200">all series</Link>
        </p>
      </Container>
    </>
  );
}
