import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, StaticSection } from "@/components/static-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: "How MoviesMarvel approaches reviews, scores, corrections, AI assistance, independence, and editorial transparency.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <StaticPage title="Editorial Policy" description="The standards MoviesMarvel is designed around: independence, accuracy, human accountability, and clear labeling.">
      <StaticSection title="Editorial independence">
        <p>MoviesMarvel publishes independent criticism and information. Review scores and conclusions must not be sold, exchanged for access, or dictated by a studio, distributor, advertiser, or affiliate partner.</p>
        <p>If sponsored material is ever accepted, it must be clearly labeled and separated from independent editorial coverage. Paid placement must not be presented as a review or editorial endorsement.</p>
      </StaticSection>
      <StaticSection title="Reviews and scores">
        <p>A review published as first-hand criticism should be based on complete viewing of the film by the responsible critic or editorial team. Reviews should evaluate the film in context rather than simply restating plot or repeating consensus.</p>
        <p>MoviesMarvel uses a 10-point editorial scale. Scores are comparative judgments, not scientific measurements. A score should be read together with the written verdict because the written criticism carries more nuance than the number. The full scale is documented on <Link href="/how-we-review" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">How we review</Link>.</p>
        <p>Retrospective reviews should be framed as retrospective criticism where relevant. Coverage of unreleased films must respect embargoes and must not imply viewing access that did not occur.</p>
      </StaticSection>
      <StaticSection title="Facts, spoilers, and context">
        <p>Core facts such as titles, release years, credits, runtimes, and certificates should be checked before publication. Plot analysis must distinguish between what happens on screen, reasonable interpretation, and speculation.</p>
        <p>Spoiler-filled articles must be labeled early and clearly. Reviews should preserve a spoiler-free reading experience wherever practical, with separate spoiler discussion when necessary.</p>
      </StaticSection>
      <StaticSection title="AI and research assistance">
        <p>Research tools, including AI systems, may help organize notes, identify questions, or produce early drafts. They must not be treated as proof that a film was watched or as a substitute for editorial judgment.</p>
        <p>Before publication, a human editor should verify facts, remove generic or unsupported claims, confirm that the criticism reflects genuine viewing or clearly label the piece as informational analysis, and take responsibility for the final article.</p>
      </StaticSection>
      <StaticSection title="Bylines and editorial personas">
        <p>Some MoviesMarvel bylines are currently transparent editorial personas used to organize coverage desks. They are labels for editorial responsibility and must not be presented as verified public staff biographies, real-world credentials, or employment histories.</p>
        <p>Before a persona is replaced by a named individual, that person&apos;s biography, role, and expertise should be accurate and verifiable. If the publication continues using pen names or personas, the masthead should explain that practice clearly rather than allowing readers to assume unverified details.</p>
      </StaticSection>
      <StaticSection id="corrections" title="Corrections">
        <p>When a substantive factual error is confirmed, the article should be corrected promptly. Material corrections should be reflected in the article and, where appropriate, the update timestamp.</p>
        <p>The standalone <Link href="/corrections" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">corrections policy</Link> explains how requests are handled. Correction requests can be sent to <a href={`mailto:${siteConfig.email}`} className="font-bold text-amber-300 hover:text-amber-200">{siteConfig.email}</a> with the article URL, the disputed claim, and supporting evidence.</p>
      </StaticSection>
      <StaticSection title="Advertising placement">
        <p>MoviesMarvel does not currently run display advertising. If advertising is enabled after approval, placements should not appear above the editorial verdict, interrupt the quick-recommendation panel, disguise themselves as article content, or make the first screen feel like ad arbitrage.</p>
        <p>Advertising may support the publication, but it must not determine coverage, scoring, ranking order, review conclusions, or the placement of editorial recommendations. The reading experience is part of the product; excessive or deceptive placements are a failure even if technically permitted by an ad network.</p>
      </StaticSection>
      <StaticSection title="Affiliate links and commercial relationships">
        <p>MoviesMarvel does not currently use affiliate links. If affiliate links are introduced for Blu-rays, books, subscriptions, or other products, they must be clearly disclosed near the link or module and must never be presented as neutral editorial links.</p>
        <p>Affiliate potential must not determine which titles are recommended, how they are ranked, or whether criticism is positive. A title with no commercial partner must be treated exactly as fairly as one with a commission opportunity.</p>
      </StaticSection>
      <StaticSection title="Images and trademarks">
        <p>MoviesMarvel currently uses original typographic artwork instead of copyrighted posters or production stills. Movie titles, names, and trademarks are used for identification, criticism, and commentary and remain the property of their owners.</p>
        <p>The publication is independent and is not affiliated with or endorsed by Marvel, Disney, or any film studio.</p>
      </StaticSection>
    </StaticPage>
  );
}
