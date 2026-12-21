import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AuthorAvatar } from "@/components/articles/author-avatar";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { authors } from "@/data/authors";
import { getArticles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Editorial Desks — The MoviesMarvel Masthead",
  description: "Meet the editorial desks responsible for MoviesMarvel's film criticism, television coverage, explainers, rankings, and viewing guides.",
  alternates: { canonical: "/authors" },
};

export default function AuthorsPage() {
  const articles = getArticles();
  return (
    <>
      <PageHeader
        eyebrow="The masthead"
        title="The editorial desks behind the coverage"
        description="MoviesMarvel assigns every story to an accountable collective desk. The publication does not use invented individual personas or unverified staff biographies."
        crumbs={[{ label: "Home", href: "/" }, { label: "Authors" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          {authors.map((author) => {
            const count = articles.filter((article) => article.author === author.slug).length;
            return (
              <Link key={author.slug} href={`/authors/${author.slug}`} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-300/35 hover:bg-white/[0.065]">
                <div className="flex flex-col gap-5 sm:flex-row">
                  <AuthorAvatar author={author} size={72} />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">{author.role}</p>
                    <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-white transition group-hover:text-amber-200">{author.name}</h2>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.13em] text-zinc-500">{author.credentials}</p>
                    {author.kind === "desk" && (
                      <span className="mt-3 inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-cyan-200">Collective editorial desk</span>
                    )}
                    <p className="mt-4 text-sm leading-7 text-zinc-400">{author.bio}</p>
                    {author.disclosure && <p className="mt-3 text-xs leading-6 text-zinc-500">{author.disclosure}</p>}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {author.beats.slice(0, 4).map((beat) => (
                        <span key={beat} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-bold text-zinc-400">{beat}</span>
                      ))}
                    </div>
                    <p className="mt-5 inline-flex items-center gap-2 text-sm font-black text-amber-300">
                      {count} published article{count === 1 ? "" : "s"} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <section className="mt-10 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.055] p-6">
          <h2 className="font-display text-2xl font-black text-white">Accountable bylines, not anonymous content</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-400">
            A byline identifies the desk responsible for the judgment in an article. MoviesMarvel does not present invented names as staff members or attach unverified biographies to coverage. Until accurate individual staff biographies are available, collective desk bylines make clear that responsibility belongs to the publication rather than a fictional person. Reviews and guides are edited centrally before publication, and factual corrections are handled through the standards described in our <Link href="/editorial-policy" className="font-bold text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 hover:text-cyan-100">editorial policy</Link>. Learn more about the scoring system on <Link href="/how-we-review" className="font-bold text-cyan-200 underline decoration-cyan-300/40 underline-offset-4 hover:text-cyan-100">how we review</Link>.
          </p>
        </section>
      </Container>
    </>
  );
}
