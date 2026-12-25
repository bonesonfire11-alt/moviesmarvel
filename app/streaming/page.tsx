import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { platforms } from "@/data/platforms";

export const metadata: Metadata = {
  title: "Streaming hubs — what to watch on every major platform",
  description:
    "Editor-curated streaming guides for Netflix, Prime Video, Disney+, Paramount+, Apple TV+, and JioHotstar — the best series and films by genre, trending now.",
  alternates: { canonical: "/streaming" },
};

export default function StreamingIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Streaming"
        title="What to watch, platform by platform"
        description="Every major streaming service curated by editors — the essentials first, then the genre-by-genre picks worth your evening. No algorithm, no sponsored placement."
        crumbs={[{ label: "Home", href: "/" }, { label: "Streaming" }]}
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {platforms.map((p) => (
            <Link
              key={p.slug}
              href={`/streaming/${p.slug}`}
              className="group rounded-2xl border border-white/10 p-6 transition hover:border-white/25"
              style={{ background: `linear-gradient(135deg, ${p.palette[0]}14, transparent 55%)` }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl font-black text-white transition group-hover:text-amber-200">{p.name}</h2>
                {p.audience === "india" && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400">India</span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.tagline}</p>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-amber-300">Explore the hub →</p>
            </Link>
          ))}
        </div>
      </Section>
      <Container className="pb-14">
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-500">
          MoviesMarvel is an independent publication and is not affiliated with Netflix, Amazon, Disney, Paramount, Apple, or JioHotstar.
          Availability rotates between services and varies by region — check your local catalogue before subscribing.
        </p>
      </Container>
    </>
  );
}
