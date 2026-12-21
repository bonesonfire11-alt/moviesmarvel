import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, StaticSection } from "@/components/static-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Corrections Policy",
  description: "How MoviesMarvel handles factual corrections, update notes, release-date changes, and reader feedback.",
  alternates: { canonical: "/corrections" },
};

export default function CorrectionsPage() {
  return (
    <StaticPage
      title="Corrections policy"
      description="Entertainment coverage changes quickly. This page explains how MoviesMarvel corrects errors and keeps evergreen guides current."
    >
      <StaticSection title="What we correct">
        <p>
          We correct material factual errors: incorrect release dates, cast or crew credits, episode counts, plot descriptions, streaming claims, attribution mistakes, and inaccurate statements presented as fact. We also update evergreen guides when official information changes in a way that affects the reader&rsquo;s decision.
        </p>
        <p>
          Critical disagreement is not a factual error. A reader may believe a film deserved a higher or lower score; that is part of criticism. Corrections are for verifiable mistakes, outdated factual claims, or missing context that materially changes the meaning of an article.
        </p>
      </StaticSection>

      <StaticSection title="How to request a correction">
        <p>
          Send the article URL, the passage you believe is wrong, and the correct information with a reliable source where possible to <a href={`mailto:${siteConfig.email}`} className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">{siteConfig.email}</a>. You can also use the <Link href="/contact" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">contact page</Link>.
        </p>
        <p>
          The editorial desk reviews correction requests against primary or authoritative sources first: studio announcements, official streaming pages, festival materials, direct creator statements, reputable trade reporting, and verified production information.
        </p>
      </StaticSection>

      <StaticSection title="How corrections appear">
        <p>
          Small typographical errors may be fixed without a note. Material factual corrections should be made in the article body and, where the error significantly affected the original meaning, accompanied by an update or correction note. Articles may also show an updated date when a guide is refreshed for new release or availability information.
        </p>
      </StaticSection>

      <StaticSection title="Reviews and evolving series">
        <p>
          A review reflects the version and context available when it was written. Ongoing television coverage may be updated after a new season if the overall recommendation materially changes. When a score or bottom-line judgment is revised, the article should make the updated context clear rather than silently replacing history.
        </p>
      </StaticSection>

      <StaticSection title="Corrections log">
        <p>
          No material factual corrections have been recorded yet. This log exists before the first correction so the practice is visible rather than improvised. Future material corrections should be listed here with the date, article, original error, and corrected information.
        </p>
        <p>
          Routine refreshes — such as updating a watch order when a new franchise entry is dated — may be reflected in an article&rsquo;s visible updated date without being treated as corrections.
        </p>
      </StaticSection>

      <StaticSection title="Reader trust">
        <p>
          Corrections are not a weakness in a publication; they are part of maintaining one. MoviesMarvel would rather amend a page visibly than allow a stale release date or inaccurate factual claim to remain because the article is already published.
        </p>
      </StaticSection>
    </StaticPage>
  );
}
