import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Share2 } from "lucide-react";
import { EditorialArt } from "@/components/cards/editorial-art";
import { CopyWatchlistButton } from "@/components/watchlist/copy-watchlist-button";
import { Container } from "@/components/ui/container";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

type Entry = {
  type: "movie" | "series";
  slug: string;
  title: string;
  href: string;
  image?: string;
  palette?: [string, string, string];
  meta?: string;
  score: number;
};

async function loadShared(id: string): Promise<Entry[] | null> {
  try {
    const sql = getDb();
    const rows = await sql`SELECT entries FROM shared_watchlists WHERE id = ${id}`;
    return rows[0] ? (rows[0].entries as Entry[]) : null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const entries = await loadShared(id);
  if (!entries) return { title: "Shared watchlist" };
  return {
    title: `A reader's ${entries.length}-title watchlist`,
    description: `Someone shared their MoviesMarvel watchlist: ${entries.slice(0, 3).map((e) => e.title).join(", ")}${entries.length > 3 ? " and more" : ""}. Copy it as your own.`,
    robots: { index: false },
  };
}

export default async function SharedWatchlistPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f0-9]{10}$/.test(id)) notFound();
  const entries = await loadShared(id);
  if (!entries) notFound();

  return (
    <Container className="py-10 sm:py-14">
      <p className="font-mono text-[11px] font-black uppercase tracking-[0.22em] text-amber-300/90">
        <Share2 className="mr-1.5 inline-block size-3.5 -translate-y-px" aria-hidden /> Shared watchlist
      </p>
      <h1 className="mt-3 font-display text-4xl font-black leading-tight text-white sm:text-5xl">
        {entries.length} title{entries.length === 1 ? "" : "s"} worth your time
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-400">
        A MoviesMarvel reader shared this list. Copy it into your own watchlist, or raid it for tonight.
      </p>
      <div className="mt-6">
        <CopyWatchlistButton entries={entries} />
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <Link key={`${entry.type}-${entry.slug}`} href={entry.href} className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] transition hover:border-amber-300/40">
            <div className="aspect-[16/9] border-b border-white/10">
              <EditorialArt title={entry.title} eyebrow={entry.type === "movie" ? "Movie" : "Series"} palette={entry.palette} image={entry.image} compact />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-black text-white transition group-hover:text-amber-200">{entry.title}</h2>
                  {entry.meta && <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-zinc-500">{entry.meta}</p>}
                </div>
                <span className="text-sm font-black text-amber-300">{entry.score.toFixed(1)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-sm text-zinc-500">
        Build your own at <Link href="/tonight" className="font-bold text-amber-300 hover:text-amber-200">MoviesMarvel</Link> — no account needed.
      </p>
    </Container>
  );
}
