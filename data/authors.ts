export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const authors: Author[] = [
  {
    slug: "editorial-desk",
    name: "MoviesMarvel Editorial Desk",
    role: "Editorial team",
    bio:
      "The MoviesMarvel editorial desk produces independent film criticism, practical viewing guides, and clearly labeled analysis with an emphasis on accuracy, craft, and reader usefulness.",
    initials: "MM",
  },
];

export function getAuthor(slug?: string) {
  return authors.find((author) => author.slug === slug) ?? authors[0]!;
}
