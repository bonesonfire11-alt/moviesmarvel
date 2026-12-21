export const siteConfig = {
  name: "MoviesMarvel",
  url: "https://moviesmarvel.com",
  tagline: "Original movie reviews, explainers, rankings, and viewing guides.",
  description:
    "MoviesMarvel is an independent movie publication covering Hollywood and global cinema through original reviews, ending explainers, ranked guides, and curated movie discovery.",
  email: "contact@moviesmarvel.com",
};

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
