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
          The first <Link href="/watchlist" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">MoviesMarvel watchlist</Link> is live as a privacy-friendly local feature. It stores saved titles in the reader&rsquo;s browser rather than requiring an account or pretending that synchronization exists.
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
          Several earlier roadmap items are now live: mood-, intensity-, runtime-, and recommendation-based filtering on the movie and series databases; a deterministic <Link href="/choose" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">Choose for me</Link> decision tree; a curated <Link href="/tonight" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">Tonight</Link> page; multi-way comparison coverage; editorial awards; and the limited <Link href="/essentials" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">Essentials canon</Link>.
        </p>
        <p>
          The next product improvements remain editorial rather than performative: deeper coverage of canon titles, more useful franchise navigation, continued updates to evergreen guides, and carefully sourced availability information. Readers who want a particular feature can suggest it through the <Link href="/contact" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">contact page</Link>. Real demand should shape the roadmap more honestly than vanity features.
        </p>
      </StaticSection>
    </StaticPage>
  );
}
