export function jsonLdPayload(...items: object[]) {
  return JSON.stringify(items.length === 1 ? items[0] : items).replace(/</g, "\u003c");
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MoviesMarvel",
    url: "https://moviesmarvel.com",
    logo: "https://moviesmarvel.com/icon.svg",
    email: "contact@moviesmarvel.com",
    publishingPrinciples: "https://moviesmarvel.com/how-we-review",
    ethicsPolicy: "https://moviesmarvel.com/editorial-policy",
    correctionsPolicy: "https://moviesmarvel.com/corrections",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MoviesMarvel",
    url: "https://moviesmarvel.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://moviesmarvel.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };
}
