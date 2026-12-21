import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, StaticSection } from "@/components/static-page";

export const metadata: Metadata = {
  title: "About MoviesMarvel",
  description: "Learn what MoviesMarvel publishes, how the site approaches film coverage, and why it uses original editorial artwork.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <StaticPage title="About MoviesMarvel" description="An independent movie publication focused on useful criticism, clear explainers, and practical discovery.">
      <StaticSection title="What MoviesMarvel is">
        <p>MoviesMarvel is an independent editorial publication about movies. The site focuses on original reviews, ending explainers, ranked recommendations, director and genre guides, and carefully curated movie pages.</p>
        <p>The goal is not to reproduce a massive movie database or publish thin summaries of every release. The goal is to help readers understand what a film is doing, whether it is worth their time, and what they might want to watch next.</p>
      </StaticSection>
      <StaticSection title="What makes the site different">
        <p>MoviesMarvel is intentionally selective. Movie entries are added when there is useful editorial context, not simply because a film exists. Articles are organized around reader questions: Is it good? What does the ending mean? What should I watch next? Which films are worth prioritizing in a genre?</p>
        <p>The site uses original typographic visual cards rather than copyrighted posters or production stills. This keeps the publication visually distinct while avoiding unauthorized image scraping.</p>
      </StaticSection>
      <StaticSection title="Independence and affiliation">
        <p>MoviesMarvel is not affiliated with, endorsed by, or sponsored by Marvel, Disney, or any film studio, distributor, streaming service, or production company. Movie titles, names, and trademarks belong to their respective owners and are used for editorial identification, criticism, and commentary only.</p>
      </StaticSection>
      <StaticSection title="How coverage is produced">
        <p>Editorial planning emphasizes accuracy, original analysis, transparent limitations, and useful context. AI or research tools may assist with organization or drafting, but a human publisher should verify facts, watch the relevant film, edit the argument, and take responsibility before publication. Read the <Link href="/editorial-policy" className="font-bold text-amber-300 hover:text-amber-200">editorial policy</Link> for details.</p>
      </StaticSection>
    </StaticPage>
  );
}
