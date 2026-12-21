import type { Metadata } from "next";
import Link from "next/link";
import { AuthorAvatar } from "@/components/articles/author-avatar";
import { StaticPage, StaticSection } from "@/components/static-page";
import { getEditorialDesks } from "@/data/authors";

export const metadata: Metadata = {
  title: "About MoviesMarvel",
  description: "Learn what MoviesMarvel publishes, how the publication approaches film and television criticism, and what makes its editorial model different.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Useful before comprehensive",
    text: "We would rather maintain a selective database with meaningful context than publish thousands of thin pages for every title that exists.",
  },
  {
    title: "Criticism with evidence",
    text: "A score is only the beginning. Reviews must show what the film or series does, where it strains, and why the recommendation follows.",
  },
  {
    title: "Reader time is the cost",
    text: "The central question is not only whether something is good. It is whether it is worth two hours, eight episodes, or an entire franchise commitment.",
  },
  {
    title: "Original visual identity",
    text: "MoviesMarvel uses original typographic artwork instead of scraping posters or stills, creating a distinct look without misusing copyrighted images.",
  },
];

export default function AboutPage() {
  return (
    <StaticPage title="About MoviesMarvel" description="An independent editorial publication for readers who want sharper film and television guidance — not another hollow content feed.">
      <StaticSection title="The publication">
        <p>
          MoviesMarvel covers film and television through reviews, ending explainers, ranked recommendations, viewing guides, franchise context, and selective database pages. The publication is built around a simple editorial belief: discovery is useful only when it helps a reader make a better decision.
        </p>
        <p>
          That means fewer empty listicles and more context. A review should explain the judgment. A ranking should reveal its criteria. An explainer should distinguish what a work literally shows from interpretation. A movie page should connect facts, criticism, and related coverage instead of acting as a bare database shell.
        </p>
      </StaticSection>

      <StaticSection title="Editorial principles">
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((principle) => (
            <div key={principle.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="font-display text-xl font-black text-white">{principle.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{principle.text}</p>
            </div>
          ))}
        </div>
      </StaticSection>

      <StaticSection title="The masthead">
        <p>
          Coverage is organized by editorial desk so readers can understand who is responsible for each kind of judgment. Film criticism, television coverage, explainers, and discovery guides have different demands and should not read as though they were produced by one interchangeable content machine.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {getEditorialDesks().map((author) => (
            <Link key={author.slug} href={`/authors/${author.slug}`} className="group flex gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-amber-300/35">
              <AuthorAvatar author={author} size={52} />
              <span>
                <span className="block text-xs font-black uppercase tracking-[0.15em] text-amber-300">{author.role}</span>
                <span className="mt-1 block font-display text-xl font-black text-white group-hover:text-amber-200">{author.name}</span>
                <span className="mt-1 block text-xs font-bold uppercase tracking-[0.12em] text-zinc-500">{author.credentials}</span>
              </span>
            </Link>
          ))}
        </div>
        <p>
          See the full desk structure on the <Link href="/authors" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">masthead page</Link>.
        </p>
      </StaticSection>

      <StaticSection title="How coverage is produced">
        <p>
          Editorial planning emphasizes accuracy, original analysis, transparent limitations, and useful context. Research tools may help organize questions or early drafts, but publication requires human editorial responsibility: facts must be checked, opinions must be argued rather than padded, and unsupported claims must be removed.
        </p>
        <p>
          Our review method is documented on <Link href="/how-we-review" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">How we review</Link>. Our standards for independence, AI assistance, spoilers, and corrections are documented in the <Link href="/editorial-policy" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">editorial policy</Link>.
        </p>
      </StaticSection>

      <StaticSection title="Independence and affiliation">
        <p>
          MoviesMarvel is not affiliated with, endorsed by, or sponsored by Marvel, Disney, or any film studio, distributor, streaming service, or production company. Titles, names, and trademarks belong to their respective owners and are used for editorial identification, criticism, and commentary only.
        </p>
      </StaticSection>
    </StaticPage>
  );
}
