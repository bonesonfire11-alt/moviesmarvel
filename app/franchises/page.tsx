import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { EditorialArt } from "@/components/cards/editorial-art";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { franchises } from "@/data/franchises";
import { formatDate } from "@/lib/content";

export const metadata: Metadata = {
  title: "Franchise Guides — Watch Orders, Timelines, and Essential Context",
  description: "Curated MoviesMarvel franchise hubs with watch orders, entry points, timelines, film and series context, and related editorial coverage.",
  alternates: { canonical: "/franchises" },
};

export default function FranchisesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Franchise guides"
        title="Understand the whole story, not just the newest release"
        description="Curated hubs that combine watch order, continuity context, essential themes, entry points, and related criticism. Built manually rather than generated as thin database pages."
        crumbs={[{ label: "Home", href: "/" }, { label: "Franchises" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="grid gap-7 lg:grid-cols-2">
          {franchises.map((franchise) => (
            <Link key={franchise.slug} href={`/franchises/${franchise.slug}`} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-amber-300/35 hover:bg-white/[0.06]">
              <div className="aspect-[16/8] overflow-hidden">
                <EditorialArt title={franchise.name} eyebrow={franchise.eyebrow} palette={franchise.palette} image={franchise.image} />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-amber-300">
                  <Layers className="size-4" aria-hidden /> Franchise hub
                </div>
                <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-white transition group-hover:text-amber-200">{franchise.name}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{franchise.description}</p>
                <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                  <span className="rounded-full border border-white/10 px-2.5 py-1">{franchise.watchOrder.length} watch-order entries</span>
                  <span className="rounded-full border border-white/10 px-2.5 py-1">{franchise.articleSlugs.length} related articles</span>
                  <span className="rounded-full border border-white/10 px-2.5 py-1">Updated {formatDate(franchise.updatedAt)}</span>
                </div>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-black text-amber-300">
                  Open the guide <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                </p>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.055] p-6">
          <h2 className="font-display text-2xl font-black text-white">How these hubs are built</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400">
            Franchise pages are not automated keyword pages. Each hub is curated around questions readers actually have: where to start, what is essential, what is optional, how prequels fit, what to remember before a new release, and which themes make the series coherent. More hubs will be added only when there is enough useful editorial context to justify them.
          </p>
        </section>
      </Container>
    </>
  );
}
