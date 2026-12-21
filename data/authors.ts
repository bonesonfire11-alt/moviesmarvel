/**
 * Central byline system.
 *
 * The publication currently uses transparent collective editorial desks rather
 * than invented individual personas. Replace a desk with a real person only
 * when that person's role, biography, and credentials can be stated accurately.
 */

export interface Author {
  slug: string;
  kind: "desk" | "person";
  name: string;
  role: string;
  bio: string;
  initials: string;
  credentials: string;
  beats: string[];
  /** Optional public note explaining how a byline should be interpreted. */
  disclosure?: string;
}

export const authors: Author[] = [
  {
    slug: "film-desk",
    kind: "desk",
    name: "MoviesMarvel Film Desk",
    role: "Film Criticism Desk",
    bio: "Collective film coverage edited by the MoviesMarvel Film Desk, with particular attention to blockbuster craft, science fiction, visual storytelling, performance, and whether spectacle leaves anything durable behind after the final set piece.",
    initials: "FD",
    credentials: "Film criticism · blockbuster craft · science fiction",
    beats: ["Film reviews", "Directors", "Science fiction", "Awards-season analysis"],
    disclosure: "This is a collective editorial desk byline, not a named individual.",
  },
  {
    slug: "television-desk",
    kind: "desk",
    name: "MoviesMarvel Television Desk",
    role: "Television Criticism Desk",
    bio: "Collective series coverage edited by the MoviesMarvel Television Desk, focused on television as long-form authorship: pilot contracts, season structure, character consistency, finale strength, abandonment risk, and the real time cost of committing to a show.",
    initials: "TD",
    credentials: "Serialized storytelling · streaming drama · television structure",
    beats: ["Series reviews", "Streaming guides", "Season analysis", "Finale coverage"],
    disclosure: "This is a collective editorial desk byline, not a named individual.",
  },
  {
    slug: "features-desk",
    kind: "desk",
    name: "MoviesMarvel Features Desk",
    role: "Analysis & Explainers Desk",
    bio: "Collective analysis edited by the MoviesMarvel Features Desk, covering endings, franchise timelines, scene craft, narrative structure, and the difference between what a work literally shows and what it implies.",
    initials: "FT",
    credentials: "Ending explainers · narrative analysis · franchise context",
    beats: ["Explainers", "Endings", "Franchise timelines", "Themes and symbolism"],
    disclosure: "This is a collective editorial desk byline, not a named individual.",
  },
  {
    slug: "guides-desk",
    kind: "desk",
    name: "MoviesMarvel Guides Desk",
    role: "Guides & Discovery Desk",
    bio: "Collective recommendation coverage edited by the MoviesMarvel Guides Desk. The desk prioritizes practical utility: mood, time commitment, intensity, audience fit, abandonment risk, rewatch value, and the details that help readers choose well.",
    initials: "GD",
    credentials: "Viewing guides · discovery systems · audience fit",
    beats: ["Viewing guides", "Rankings", "Genre introductions", "Streaming decisions"],
    disclosure: "This is a collective editorial desk byline, not a named individual.",
  },
  {
    slug: "editorial-desk",
    kind: "desk",
    name: "MoviesMarvel Editorial Desk",
    role: "Staff Coverage",
    bio: "Collaborative coverage researched, written, and edited by the MoviesMarvel editorial team. Desk stories are reviewed against the publication's standards before publication.",
    initials: "MM",
    credentials: "Collaborative staff coverage",
    beats: ["Release updates", "News briefs", "Database curation"],
    disclosure: "This is a collective editorial desk byline, not a named individual.",
  },
];

export function getAuthor(slug: string | undefined): Author {
  return authors.find((author) => author.slug === slug) ?? authors.find((author) => author.slug === "editorial-desk") ?? authors[0]!;
}

export function getEditorialDesks() {
  return authors.filter((author) => author.slug !== "editorial-desk");
}
