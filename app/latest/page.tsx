import type { Metadata } from "next";
import Link from "next/link";
import { ReleaseCard } from "@/components/cards/release-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { coverageWorkflow } from "@/data/content-calendar";
import { releaseRadar, releaseRadarUpdatedAt } from "@/data/release-radar";
import { formatDate } from "@/lib/content";

export const metadata: Metadata = {
  title: "Latest Movie & Series Arrivals",
  description: "A manually curated release radar for new theatrical movies, streaming films, premium VOD releases, and returning series.",
  alternates: { canonical: "/latest" },
};

export default function LatestPage() {
  const sorted = [...releaseRadar].sort((a, b) => (a.sortDate < b.sortDate ? 1 : -1));
  const outNow = sorted.filter((item) => item.status === "out-now");
  const comingSoon = sorted.filter((item) => item.status === "coming-soon");

  return (
    <>
      <PageHeader
        eyebrow="Release radar"
        title="Latest Arrivals"
        description={`A manually maintained look at notable new and upcoming movie and series releases. Dates use US release information where available and can change. Last updated ${formatDate(releaseRadarUpdatedAt)}.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Latest" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="mb-8 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-5 text-sm leading-6 text-zinc-400">
          This page is deliberately curated rather than generated from an API. Verify showtimes and streaming availability locally before watching; platform catalogs and release dates can change by region.{" "}
          <Link href="/articles/december-2026-release-guide" className="font-black text-amber-300 hover:text-amber-200">Read the December 2026 release guide</Link>.
        </div>
        <section>
          <h2 className="font-display text-3xl font-black text-white">Out now</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {outNow.map((item) => <ReleaseCard key={item.slug} item={item} />)}
          </div>
        </section>
        <section className="mt-12">
          <h2 className="font-display text-3xl font-black text-white">Coming soon</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {comingSoon.map((item) => <ReleaseCard key={item.slug} item={item} />)}
          </div>
        </section>
        <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8" aria-labelledby="coverage-workflow">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-300">Editorial workflow</p>
          <h2 id="coverage-workflow" className="mt-2 font-display text-3xl font-black text-white">How MoviesMarvel covers hot releases</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">Release coverage is planned around the viewing decision rather than copied from a database feed. These timing windows guide what we commission; they are not a promise to publish filler, and a critical verdict is never written before verified viewing.</p>
          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {coverageWorkflow.map((step) => (
              <article key={step.stage} className="rounded-2xl border border-white/10 bg-zinc-950/45 p-5">
                <p className="text-[11px] font-black uppercase tracking-[0.15em] text-cyan-200">{step.offsetDays < 0 ? `T${step.offsetDays}` : step.offsetDays === 0 ? "T+0" : `T+${step.offsetDays}`}</p>
                <h3 className="mt-2 font-display text-xl font-black text-white">{step.label}</h3>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-amber-200">{step.output}</p>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{step.purpose}</p>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}
