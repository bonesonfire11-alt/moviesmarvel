import type { Metadata } from "next";
import { StaticPage, StaticSection } from "@/components/static-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact MoviesMarvel for corrections, editorial feedback, licensing questions, and business inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <StaticPage title="Contact MoviesMarvel" description="For corrections, editorial feedback, partnership inquiries, and publication questions.">
      <StaticSection title="Email">
        <p>The primary contact address is <a href={`mailto:${siteConfig.email}`} className="font-bold text-amber-300 hover:text-amber-200">{siteConfig.email}</a>.</p>
        <p>Use this address for corrections, editorial feedback, syndication questions, licensing questions, and business inquiries. Please include the relevant page URL when writing about a specific article.</p>
      </StaticSection>
      <StaticSection title="Corrections">
        <p>For factual corrections, include the article URL, the specific claim, and a reliable source where possible. Substantive corrections are reviewed against the editorial policy.</p>
      </StaticSection>
      <StaticSection title="What not to send">
        <p>Please do not send confidential screeners, copyrighted image archives, scraped databases, or requests to publish undisclosed promotional content. MoviesMarvel does not publish paid praise presented as independent criticism.</p>
      </StaticSection>
    </StaticPage>
  );
}
