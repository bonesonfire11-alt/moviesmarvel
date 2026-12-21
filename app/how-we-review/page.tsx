import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, StaticSection } from "@/components/static-page";

export const metadata: Metadata = {
  title: "How We Review — MoviesMarvel Editorial Standards",
  description: "The standards behind MoviesMarvel reviews: how films and series are evaluated, what the 10-point score means, and how editorial independence is protected.",
  alternates: { canonical: "/how-we-review" },
};

const scale = [
  ["9.0–10", "Essential", "A rare work whose craft, ideas, and emotional force justify broad enthusiasm."],
  ["8.0–8.9", "Excellent", "Strongly recommended, with meaningful flaws that do not overwhelm the achievement."],
  ["7.0–7.9", "Good", "Worth watching for the right audience, though unevenness or conventionality limits it."],
  ["6.0–6.9", "Mixed", "Has real merit, but the weaknesses are substantial enough to shape the recommendation."],
  ["5.0–5.9", "Mediocre", "Functional or intermittently interesting, but difficult to recommend broadly."],
  ["Below 5.0", "Poor", "Significant failures of craft, coherence, or execution dominate the experience."],
];

export default function HowWeReviewPage() {
  return (
    <StaticPage
      title="How we review"
      description="The critical standards behind every MoviesMarvel review, score, ranking, and recommendation."
    >
      <StaticSection title="A review is a judgment, not a synopsis">
        <p>
          MoviesMarvel reviews are written to answer a practical and critical question: who is this for, what does it do well, where does it fall short, and is it worth the time it asks from you? Plot context matters, but a review is not a summary padded with praise. We evaluate writing, direction, performance, pacing, craft, originality, emotional effect, and how well the work fulfills — or meaningfully challenges — its own ambitions.
        </p>
        <p>
          Reviews are spoiler-conscious by default. When spoilers are necessary, they belong in clearly labeled explainers rather than in the opening verdict. For franchise titles, we also consider whether the work stands on its own or depends excessively on outside homework.
        </p>
      </StaticSection>

      <StaticSection title="What the 10-point score means">
        <p>
          Scores are useful only when readers understand the scale. Ours is intentionally demanding: a 7 is not a failure, and an 8 or above signals a strong recommendation.
        </p>
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-white/[0.05] text-left text-xs uppercase tracking-[0.14em] text-zinc-500">
                <th className="px-4 py-3">Score</th>
                <th className="px-4 py-3">Label</th>
                <th className="px-4 py-3">Meaning</th>
              </tr>
            </thead>
            <tbody>
              {scale.map(([range, label, meaning]) => (
                <tr key={range} className="border-t border-white/10 align-top">
                  <td className="whitespace-nowrap px-4 py-3 font-black text-amber-300">{range}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold text-white">{label}</td>
                  <td className="px-4 py-3 leading-6 text-zinc-400">{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StaticSection>

      <StaticSection title="How films are evaluated">
        <ul>
          <li><strong className="text-white">Story and structure:</strong> whether the screenplay creates momentum, consequence, and a satisfying shape rather than simply moving between set pieces.</li>
          <li><strong className="text-white">Performance:</strong> whether the cast creates specific, believable people rather than delivering plot information.</li>
          <li><strong className="text-white">Direction and editing:</strong> whether scenes have intention, rhythm, geography, and tonal control.</li>
          <li><strong className="text-white">Craft:</strong> cinematography, production design, sound, music, costumes, and visual effects are considered as parts of one experience, not isolated technical checkboxes.</li>
          <li><strong className="text-white">Ideas and afterlife:</strong> whether the film leaves the viewer with something more durable than immediate stimulation.</li>
        </ul>
      </StaticSection>

      <StaticSection title="How series are evaluated">
        <p>
          Television is judged as long-form storytelling. A strong pilot is not enough. We consider whether the central premise can sustain a season, whether episodes escalate with purpose, how character arcs evolve, whether the finale pays off the contract made with the audience, and how much time the show asks for relative to what it returns.
        </p>
        <p>
          For ongoing series, scores and recommendations may be updated when a new season materially changes the overall picture. When that happens, the article or database page should reflect the updated context rather than silently replacing the original judgment.
        </p>
      </StaticSection>

      <StaticSection title="What we promise readers">
        <ul>
          <li>No studio, streamer, publicist, or advertiser approves a review before publication.</li>
          <li>Scores and rankings are not for sale and are not determined by affiliate or advertising relationships.</li>
          <li>Negative limitations are published alongside strengths; a recommendation must survive honest scrutiny.</li>
          <li>Speculation is labeled as speculation, and release information is corrected when official plans change.</li>
          <li>We use original typographic editorial artwork rather than copyrighted posters or film stills.</li>
        </ul>
      </StaticSection>

      <StaticSection title="How MoviesMarvel makes money">
        <p>
          MoviesMarvel is designed to support display advertising after approval. Advertising does not determine what we cover, how a title is scored, or where it appears in a ranking. If affiliate links or sponsored formats are introduced later, they must be clearly disclosed and separated from editorial judgment.
        </p>
      </StaticSection>

      <StaticSection title="Corrections and updates">
        <p>
          Film and television information changes quickly: dates move, episode counts change, streaming availability rotates, and casting reports are sometimes wrong. If you spot an error, use the <Link href="/contact" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">contact page</Link> or read our <Link href="/corrections" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">corrections policy</Link>. Material factual errors are corrected in the article itself.
        </p>
      </StaticSection>
    </StaticPage>
  );
}
