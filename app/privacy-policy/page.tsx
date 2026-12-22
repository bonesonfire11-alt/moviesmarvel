import type { Metadata } from "next";
import { StaticPage, StaticSection } from "@/components/static-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MoviesMarvel handles analytics, cookies, advertising data, contact messages, and reader privacy.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <StaticPage title="Privacy Policy" description="A plain-language overview of the limited data MoviesMarvel may collect and how advertising cookies work.">
      <StaticSection title="Overview">
        <p>MoviesMarvel is primarily a reading website. It does not require an account and does not ask readers to create a profile. Like most websites, technical information may be processed to keep the site secure, measure performance, and understand aggregate readership.</p>
      </StaticSection>
      <StaticSection title="Information that may be processed">
        <p>Depending on how the site is configured, hosting and analytics systems may process IP addresses, browser and device information, approximate location derived from IP address, pages visited, referring pages, timestamps, and basic interaction events.</p>
        <p>If you contact the publication by email, the message contents and your email address are processed so the publisher can respond. Do not send sensitive personal information by email.</p>
      </StaticSection>
      <StaticSection title="Cookies and analytics">
        <p>Cookies or similar technologies may be used for security, traffic measurement, remembering preferences, and advertising. When enabled in the production environment, Vercel Web Analytics measures aggregate pageviews, referrers, and limited product interactions such as decision-quiz completion or watchlist saves/removals. These events may include the content type or slug involved but should not include names, email addresses, account identifiers, or the contents of private messages.</p>
        <p>Analytics should be used to understand aggregate performance, not to identify individual readers.</p>
      </StaticSection>
      <StaticSection title="Advertising and Google AdSense">
        <p>MoviesMarvel is designed so Google AdSense can be enabled after approval. When advertising is active, Google and its partners may use cookies or similar technologies to serve and measure ads, prevent fraud, and personalize or limit advertising.</p>
        <p>Third-party vendors, including Google, may use cookies to serve ads based on prior visits to this or other websites. Readers can manage personalized advertising through Google Ad Settings and can use browser controls or industry opt-out tools where available.</p>
        <p>Advertising cookies are not expected to be loaded until the publisher configures an approved AdSense client ID. The exact behavior may vary depending on consent settings and the reader&apos;s location.</p>
      </StaticSection>
      <StaticSection title="Consent and regional rights">
        <p>Where required by law, non-essential cookies should only be used after appropriate consent. Depending on your location, you may have rights to access, correct, delete, restrict, or object to certain processing of personal data.</p>
        <p>To make a privacy request, contact <a href={`mailto:${siteConfig.email}`} className="font-bold text-amber-300 hover:text-amber-200">{siteConfig.email}</a>. Identity verification may be required where appropriate.</p>
      </StaticSection>
      <StaticSection title="Data retention and security">
        <p>Email correspondence should be retained only as long as reasonably needed for editorial, legal, or operational purposes. Technical logs are controlled by the hosting provider and retained according to its configuration.</p>
        <p>No website can guarantee absolute security. Reasonable technical and organizational measures should be used, and access to administrative systems should be protected with strong authentication.</p>
      </StaticSection>
      <StaticSection title="Children">
        <p>MoviesMarvel is a general-audience editorial publication but is not directed at children under 13. It does not knowingly collect personal information directly from children.</p>
      </StaticSection>
      <StaticSection title="Changes to this policy">
        <p>This policy may be updated as analytics, advertising, consent management, or site features change. The current version should always be available at this URL.</p>
      </StaticSection>
    </StaticPage>
  );
}
