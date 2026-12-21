import type { Metadata } from "next";
import Link from "next/link";
import { ReleaseCard } from "@/components/cards/release-card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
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
      </Container>
    </>
  );
}
