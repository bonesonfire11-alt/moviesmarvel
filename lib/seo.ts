import { absoluteUrl, siteConfig } from "./site";

export function jsonLdPayload(...items: object[]) {
  return JSON.stringify(items.length === 1 ? items[0] : items).replace(/</g, "\u003c");
}

export function openGraphImages(image?: string, alt = "MoviesMarvel editorial artwork") {
  if (image) return [{ url: image, width: 1200, height: 675, alt }];
  return [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MoviesMarvel — independent film and television criticism" }];
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/apple-icon.png"),
    email: siteConfig.email,
    publishingPrinciples: absoluteUrl("/how-we-review"),
    ethicsPolicy: absoluteUrl("/editorial-policy"),
    correctionsPolicy: absoluteUrl("/corrections"),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl("/search")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
