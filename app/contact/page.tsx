import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { StaticPage, StaticSection } from "@/components/static-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact MoviesMarvel for corrections, editorial feedback, licensing questions, partnership inquiries, and reader feedback.",
  alternates: { canonical: "/contact" },
};

const routes = [
  ["Corrections", "Send the article URL, the exact claim, and a reliable source. Material factual errors are reviewed under the corrections policy."],
  ["Editorial feedback", "Thoughtful disagreement is welcome. Tell us which argument, score, omission, or comparison you think needs another look."],
  ["Licensing and syndication", "For republication or excerpt requests, identify the article, intended use, audience, and whether the use is commercial."],
  ["Business inquiries", "Advertising and partnership messages must clearly identify the company and format. Undisclosed paid praise is not accepted."],
];

export default function ContactPage() {
  return (
    <StaticPage title="Contact MoviesMarvel" description="Reach the editorial office for corrections, feedback, licensing, and publication inquiries.">
      <StaticSection title="Editorial office">
        <div className="rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-6">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-300">Primary email</p>
          <a href={`mailto:${siteConfig.email}`} className="mt-3 inline-flex items-center gap-3 font-display text-2xl font-black text-white transition hover:text-amber-200">
            <Mail className="size-6 text-amber-300" aria-hidden /> {siteConfig.email}
          </a>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            Include the relevant page URL when writing about a specific article. Clear subject lines — such as “Correction,” “Licensing,” or “Reader feedback” — help route messages faster.
          </p>
        </div>
      </StaticSection>

      <StaticSection title="Choose the right inbox purpose">
        <div className="grid gap-4 sm:grid-cols-2">
          {routes.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <h3 className="font-display text-xl font-black text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
      </StaticSection>

      <StaticSection title="Correction requests">
        <p>
          For factual corrections, include the article URL, the specific claim, and a reliable source where possible. Substantive requests are reviewed against the <Link href="/corrections" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">corrections policy</Link> and the wider <Link href="/editorial-policy" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">editorial policy</Link>.
        </p>
      </StaticSection>

      <StaticSection title="Casting and studio inquiries">
        <p>
          MoviesMarvel is an <strong className="text-white">independent publication</strong> — we are not affiliated with Marvel Studios, Disney, Sony, or any other studio, and we cannot forward casting inquiries, scripts, or pitches. Messages addressed to studio casting teams reach a critic&apos;s desk, not a producer&apos;s. If you are an aspiring actor, our explainer on <Link href="/articles/how-marvel-casting-works" className="font-bold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200">how major-studio casting actually works — and how to spot the scams</Link> covers the real path and the red flags honestly.
        </p>
      </StaticSection>

      <StaticSection title="What not to send">
        <p>
          Please do not send confidential screeners, copyrighted image archives, scraped databases, or requests to publish undisclosed promotional content. MoviesMarvel does not publish paid praise presented as independent criticism, and unsolicited confidential materials should not be transmitted through general email.
        </p>
      </StaticSection>
    </StaticPage>
  );
}
