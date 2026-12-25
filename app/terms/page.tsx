import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage, StaticSection } from "@/components/static-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The basic terms governing use of MoviesMarvel's editorial content and website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <StaticPage title="Terms of Use" description="Basic conditions for reading, sharing, and relying on MoviesMarvel content.">
      <StaticSection title="Acceptance of terms">
        <p>By using MoviesMarvel, you agree to these terms. If you do not agree, please do not use the website.</p>
      </StaticSection>
      <StaticSection title="Editorial content">
        <p>Articles, reviews, scores, guides, and recommendations are provided for general information and entertainment. They reflect editorial opinion and judgment, not professional advice or guaranteed outcomes.</p>
        <p>Availability, age ratings, credits, and other movie information can change or vary by region. Readers should verify important details with the relevant service, distributor, or official source.</p>
      </StaticSection>
      <StaticSection title="Independence and non-affiliation">
        <p>MoviesMarvel is an independent editorial publication. It is not affiliated with, endorsed by, sponsored by, or connected to Marvel, Marvel Studios, Disney, Sony, or any film studio, distributor, streaming service, or production company. The similarity of any name to a studio or franchise is coincidental; nothing on this site is an official studio communication, and MoviesMarvel cannot accept, forward, or act on casting inquiries, scripts, or pitches intended for any studio.</p>
      </StaticSection>
      <StaticSection title="Intellectual property">
        <p>Original MoviesMarvel text, design, and typographic artwork may not be republished in bulk or presented as your own without permission. Brief quotations with clear attribution and a link are generally acceptable for commentary or review.</p>
        <p>Movie titles, names, company names, and trademarks belong to their respective owners. Their use on this site is for editorial identification, criticism, and commentary only.</p>
      </StaticSection>
      <StaticSection title="Acceptable use">
        <p>You must not scrape the site at disruptive volume, attempt unauthorized access, interfere with security or availability, misrepresent the publication, or use the content in a misleading way.</p>
      </StaticSection>
      <StaticSection title="Advertising and external links">
        <p>The site may display advertising or link to external websites. MoviesMarvel does not control third-party services and is not responsible for their content, policies, or availability.</p>
      </StaticSection>
      <StaticSection title="Disclaimers and liability">
        <p>The website is provided on an as-available basis without warranties of uninterrupted operation or complete accuracy. To the extent permitted by law, MoviesMarvel is not liable for indirect or consequential losses arising from use of the site.</p>
      </StaticSection>
      <StaticSection title="Changes and contact">
        <p>These terms may be updated as the publication evolves. Questions can be sent through the <Link href="/contact" className="font-bold text-amber-300 hover:text-amber-200">contact page</Link> or by emailing <a href={`mailto:${siteConfig.email}`} className="font-bold text-amber-300 hover:text-amber-200">{siteConfig.email}</a>.</p>
      </StaticSection>
    </StaticPage>
  );
}
