import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, FlaskConical } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { editorialFormats } from "@/data/discovery";

export const metadata: Metadata = {
  title: "Editorial Formats — MoviesMarvel Repeatable Series",
  description: "The repeatable MoviesMarvel formats: Tonight Guides, Start Here, Before You Commit, First Episode Test, Finale Test, One Perfect Scene, Second Look, and more.",
  alternates: { canonical: "/formats" },
};

export default function FormatsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Editorial formats"
        title="Repeatable formats make recommendations easier to trust"
        description="A useful publication needs recognizable formats, not just isolated posts. This page documents which MoviesMarvel formats are active and which are prepared for expansion."
        crumbs={[{ label: "Home", href: "/" }, { label: "Formats" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {editorialFormats.map((format) => {
            const active = format.status === "active";
            return (
              <section key={format.slug} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-amber-300/30">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] ${active ? "border-amber-300/30 bg-amber-300/10 text-amber-200" : "border-cyan-300/25 bg-cyan-300/10 text-cyan-200"}`}>
                    {active ? <BadgeCheck className="size-3.5" aria-hidden /> : <FlaskConical className="size-3.5" aria-hidden />}
                    {active ? "Active format" : "Format framework"}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-white">{format.name}</h2>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{format.description}</p>
                <Link href={format.href} className="mt-5 inline-flex items-center gap-2 text-sm font-black text-amber-300 transition hover:text-amber-200">
                  {active ? "Explore this format" : "See how formats work"} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </section>
            );
          })}
        </div>

        <section className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <h2 className="font-display text-2xl font-black text-white">What “format framework” means</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400">
            First Episode Test, Finale Test, One Perfect Scene, and Second Look are now documented as repeatable editorial formats with clear purposes and quality rules. They require genuinely specific close reading, so they should be expanded with carefully written features rather than mass-generated thin posts. The active decision formats already power the Tonight, Start Here, Time, Next Watch, release-radar, movie, and series experiences.
          </p>
        </section>
      </Container>
    </>
  );
}
