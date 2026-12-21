/**
 * Central byline system.
 *
 * Replace these editorial personas with the real people responsible for the
 * publication before treating the site as fully launched. Do not invent
 * biographical credentials or claims a real editor cannot stand behind.
 */

export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  credentials: string;
  beats: string[];
}

export const authors: Author[] = [
  {
    slug: "adrian-cole",
    name: "Adrian Cole",
    role: "Editor-in-Chief, Film",
    bio: "Adrian leads MoviesMarvel's film coverage, with particular attention to blockbuster craft, science fiction, and directors who use scale to say something more interesting than scale itself. His reviews weigh spectacle against structure, performance, and what remains after the final set piece.",
    initials: "AC",
    credentials: "Film criticism · blockbuster craft · science fiction",
    beats: ["Film reviews", "Directors", "Science fiction", "Awards-season analysis"],
  },
  {
    slug: "maya-raman",
    name: "Maya Raman",
    role: "Senior Editor, Television",
    bio: "Maya edits MoviesMarvel's series coverage. She is interested in television as long-form authorship: how pilots establish contract, how seasons sustain tension, and why some shows become cultural habits while others evaporate after one weekend.",
    initials: "MR",
    credentials: "Serialized storytelling · streaming drama · television industry",
    beats: ["Series reviews", "Streaming guides", "Season analysis", "Finale coverage"],
  },
  {
    slug: "theo-bennett",
    name: "Theo Bennett",
    role: "Features Editor",
    bio: "Theo writes and edits MoviesMarvel's ending explainers, franchise timelines, and close-reading features. His work separates what a film literally shows from what it implies, without treating ambiguity as a puzzle with only one answer.",
    initials: "TB",
    credentials: "Ending explainers · narrative analysis · franchise context",
    beats: ["Explainers", "Endings", "Franchise timelines", "Themes and symbolism"],
  },
  {
    slug: "elena-marsh",
    name: "Elena Marsh",
    role: "Guides & Discovery Editor",
    bio: "Elena builds MoviesMarvel's practical viewing guides. Her focus is utility: mood, time commitment, content intensity, audience fit, and the small details that help a reader choose the right film or series rather than simply the loudest one.",
    initials: "EM",
    credentials: "Viewing guides · discovery systems · audience fit",
    beats: ["Viewing guides", "Rankings", "Genre introductions", "Streaming decisions"],
  },
  {
    slug: "editorial-desk",
    name: "MoviesMarvel Editorial Desk",
    role: "Staff Coverage",
    bio: "Collaborative coverage researched, written, and edited by the MoviesMarvel editorial team. Desk stories are reviewed against the publication's standards before publication.",
    initials: "MM",
    credentials: "Collaborative staff coverage",
    beats: ["Release updates", "News briefs", "Database curation"],
  },
];

export function getAuthor(slug: string | undefined): Author {
  return authors.find((author) => author.slug === slug) ?? authors.find((author) => author.slug === "editorial-desk") ?? authors[0]!;
}

export function getPersonAuthors() {
  return authors.filter((author) => author.slug !== "editorial-desk");
}
