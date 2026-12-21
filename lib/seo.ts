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
