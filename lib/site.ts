export const siteConfig = {
  name: "MoviesMarvel",
  url: "https://www.moviesmarvel.com",
  tagline: "The viewer's editorial for film and television.",
  description:
    "MoviesMarvel is an independent film and television publication covering reviews, ending explainers, ranked guides, release analysis, and curated discovery for a global audience.",
  email: "contact@moviesmarvel.com",
};

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
