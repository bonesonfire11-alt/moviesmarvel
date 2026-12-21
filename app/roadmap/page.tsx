import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, StaticSection } from "@/components/static-page";

export const metadata: Metadata = {
  title: "Product Roadmap",
  description: "Which interactive MoviesMarvel features are planned, which are deferred, and why reader data will never be faked.",
  alternates: { canonical: "/roadmap" },
};

export default function RoadmapPage() {
  return (
    <StaticPage
      title="Product roadmap"
      description="A transparent note on the interactive features MoviesMarvel may add — and the trust rules that decide when they are ready."
    >
      <StaticSection title="The principle">
        <p>
          MoviesMarvel will not display fake engagement. That means no invented reader scores, no placeholder watchlist counts, no imaginary newsletter subscriber numbers, and no seeded comments. Interactive features should launch only when the data they show is real enough to be meaningful.
        </p>
        <p>
          The current priority is editorial quality: clearer recommendations, useful viewing guidance, franchise context, comparisons, corrections, and original long-form criticism. Those features help readers immediately without requiring artificial activity metrics.
        </p>
      </StaticSection>

      <StaticSection title="Watchlist">
        <p>
          A watchlist is a natural fit for a decision-first publication. The first version, if added, would probably use local browser storage rather than accounts: readers could save titles privately without handing over personal information.
        </p>
        <p>
          A synced account-based watchlist is deferred until there is a clear reason to manage user accounts responsibly. If it launches, it should include plain-language privacy controls, export or deletion options, and no hidden behavioral profiling.
        </p>
      </StaticSection>

      <StaticSection title="Reader ratings">
        <p>
          Reader ratings are deferred because small or manipulated samples are worse than no sample. A handful of votes can make a title look definitively loved or hated when the data is actually meaningless.
        </p>
        <p>
          If reader ratings launch, they will remain visibly separate from MoviesMarvel&rsquo;s editorial recommendation. The site should disclose the number of votes, use basic abuse protection, avoid presenting low-volume averages as statistically meaningful, and never merge reader sentiment into the editorial score.
        </p>
      </StaticSection>

      <StaticSection title="Newsletter">
        <p>
          A weekly viewing newsletter is a strong fit for the publication, but it should launch only when there is a consistent editorial cadence behind it. A signup box connected to nothing — or one using inflated subscriber claims — would be worse than no newsletter.
        </p>
        <p>
          The likely format is a short, practical email: a few worth-your-time picks, one franchise or genre guide, one comparison, and one notable release change. Subscriber numbers should remain private unless they are real and material enough to disclose accurately.
        </p>
      </StaticSection>

      <StaticSection title="Comments and community">
        <p>
          Comments are not a near-term priority. Unmoderated comment sections attract spam, abuse, and low-quality drive-by reactions; empty comment threads can also make a publication look less active than it is.
        </p>
        <p>
          If community features are added later, they need moderation rules, reporting tools, and enough editorial attention to keep discussion useful. Reader feedback can currently be sent through the <Link href="/contact" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">contact page</Link>.
        </p>
      </StaticSection>

      <StaticSection title="Streaming availability">
        <p>
          Accurate streaming availability is useful but difficult to maintain across countries and rotating catalogs. MoviesMarvel will not scrape unreliable availability data or present stale guesses as fact.
        </p>
        <p>
          If availability information is added, it should be time-stamped, region-aware, sourced from a reliable licensed or official feed, and clearly explained. Until then, series pages deliberately advise readers to verify the current service before watching.
        </p>
      </StaticSection>

      <StaticSection title="What comes first">
        <p>
          The next product improvements are editorial rather than performative: stronger filtering by mood, intensity, runtime, and recommendation; better franchise navigation; more comparison coverage; and continued updates to evergreen guides. These improve discovery without pretending that reader-scale data already exists.
        </p>
        <p>
          Readers who want a particular feature can suggest it through the <Link href="/contact" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">contact page</Link>. Real demand should shape the roadmap more honestly than vanity features.
        </p>
      </StaticSection>
    </StaticPage>
  );
}
