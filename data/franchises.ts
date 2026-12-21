export interface FranchiseWatchOrderItem {
  order: number;
  title: string;
  format: "film" | "series";
  year?: string;
  href?: string;
  importance: "essential" | "recommended" | "optional";
  note: string;
}

export interface FranchiseSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Franchise {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  updatedAt: string;
  palette: [string, string, string];
  image?: string;
  movieSlugs: string[];
  seriesSlugs: string[];
  articleSlugs: string[];
  watchOrder: FranchiseWatchOrderItem[];
  sections: FranchiseSection[];
  faq: { q: string; a: string }[];
}

export const franchises: Franchise[] = [
  {
    slug: "dune",
    name: "Dune",
    eyebrow: "Franchise guide",
    description: "A practical, spoiler-conscious guide to Denis Villeneuve's Dune films, the Bene Gesserit prequel series, and the political ideas that connect them.",
    updatedAt: "2026-12-25T18:00:00.000Z",
    palette: ["#d97706", "#1c1917", "#67e8f9"],
    image: "/img/titles/dune-part-two.jpg",
    movieSlugs: ["dune", "dune-part-two", "dune-part-three"],
    seriesSlugs: ["dune-prophecy"],
    articleSlugs: ["dune-part-two-review", "dune-part-two-ending-explained", "december-2026-release-guide", "best-sci-fi-movies-21st-century"],
    watchOrder: [
      {
        order: 1,
        title: "Dune",
        format: "film",
        year: "2021",
        href: "/movies/dune",
        importance: "essential",
        note: "Start here. The first film establishes Arrakis, House Atreides, the Fremen, the spice economy, and the political trap that drives everything after it.",
      },
      {
        order: 2,
        title: "Dune: Part Two",
        format: "film",
        year: "2024",
        href: "/movies/dune-part-two",
        importance: "essential",
        note: "Continue directly into the second film. It completes the first major arc of Paul's rise while making the dangers of prophecy and charismatic power much clearer.",
      },
      {
        order: 3,
        title: "Dune: Prophecy",
        format: "series",
        year: "2024",
        href: "/series/dune-prophecy",
        importance: "optional",
        note: "Watch after the first two films even though it is chronologically a prequel. It assumes interest in Bene Gesserit mythology rather than serving as an entry point.",
      },
      {
        order: 4,
        title: "Dune: Part Three",
        format: "film",
        year: "2026",
        href: "/movies/dune-part-three",
        importance: "essential",
        note: "The concluding chapter of Villeneuve's current trilogy. It depends heavily on the first two films and turns Paul's victory into a crisis of government, faith, and consequence.",
      },
    ],
    sections: [
      {
        heading: "What makes Dune different from a normal franchise",
        paragraphs: [
          "Dune is often marketed as a large science-fiction adventure, but its real subject is power. The desert planet Arrakis matters because control over spice shapes interstellar travel, economic dependence, military leverage, and imperial legitimacy. Every beautiful image is attached to extraction: somebody owns the resource, somebody else performs the labor, and entire populations are asked to interpret domination as destiny.",
          "That is why the series does not function like a simple heroic saga. Paul Atreides is compelling because his rise is both liberating and frightening. The audience can understand why oppressed people believe in him while also seeing how prophecy, myth, and violence can be engineered. Dune's central tension is not whether Paul is powerful. It is whether power built through messianic belief can avoid becoming another form of empire.",
        ],
      },
      {
        heading: "The correct order is release order, not strict chronology",
        paragraphs: [
          "New viewers should begin with the 2021 film, continue directly into Dune: Part Two, and only then explore Dune: Prophecy or the concluding film. Although Prophecy is set thousands of years earlier, it is designed for viewers who already understand why the Bene Gesserit matter. Starting with the prequel can make the mythology feel like exposition detached from Paul's story.",
          "Release order preserves the intended discovery process. The films first teach you Arrakis, the Fremen, the spice economy, and the Atreides tragedy. Once those foundations exist, the prequel series becomes more interesting because it shows how older institutions manufacture the religious and political machinery Paul later inherits.",
        ],
        list: [
          "Essential path: Dune, Dune: Part Two, then Dune: Part Three.",
          "Optional expansion: Dune: Prophecy after Part Two or before Part Three.",
          "Avoid starting with Prophecy unless you are already familiar with the novels or films.",
        ],
      },
      {
        heading: "Why the first film feels slow if you treat it as a standalone",
        paragraphs: [
          "The 2021 film is sometimes criticized for being incomplete, and structurally that is understandable. It is the first movement of a larger adaptation rather than a closed heroic arc. Much of its running time is spent establishing political relationships, ecological rules, family loyalty, and the ominous gap between Paul's inner visions and the public mythology forming around him.",
          "That patience becomes more valuable after Part Two. The first film's court rituals, dreams, desert imagery, and careful introductions are not delays; they are the ground on which the later tragedy stands. Viewers who understand this going in are less likely to expect constant plot resolution and more likely to notice how deliberately the world is being assembled.",
        ],
      },
      {
        heading: "Where Dune: Prophecy fits",
        paragraphs: [
          "Dune: Prophecy moves roughly ten thousand years before Paul Atreides and follows the Harkonnen sisters Valya and Tula during the early formation of the Sisterhood that becomes the Bene Gesserit. Its importance is institutional rather than chronological. It shows how training, breeding programs, influence networks, and religious manipulation become long-term political technologies.",
          "The series is not required to understand the films, but it deepens one of their central questions: who writes the prophecies people die for? If the films show prophecy being weaponized around Paul, Prophecy examines the earlier labor of building systems capable of producing such a weapon. It is best treated as a mythology supplement, not the main doorway into the franchise.",
        ],
      },
      {
        heading: "What to remember before Dune: Part Three",
        paragraphs: [
          "Before the concluding film, the most important thing to remember is that Paul's victory is not morally clean. He has become a symbol larger than his private intentions. The Fremen are not simply followers in an adventure story; they are people whose faith, grievance, and hope have been organized into political force. Chani's skepticism matters because she sees the cost of that transformation without being seduced by the myth.",
          "It also helps to remember the broader power structure. The Emperor, the great houses, the Harkonnens, the Bene Gesserit, and the spacing economy all depend on systems that predate Paul. Overthrowing one ruler does not automatically dissolve the machine. Part Three is compelling precisely because winning power creates a different kind of trap: now the revolutionary symbol must govern the forces he unleashed.",
        ],
      },
      {
        heading: "The themes worth tracking",
        paragraphs: [
          "Dune rewards attention to systems rather than only plot twists. Ecology matters because Arrakis is not empty scenery; water scarcity shapes culture, labor, religion, and military power. Religion matters because sincere belief and manufactured prophecy can coexist. Colonial extraction matters because spice is never just a commodity. Even costume, architecture, and sound communicate how institutions make domination feel sacred or inevitable.",
          "The most useful question is not whether Paul is a hero or villain. It is how heroic language becomes politically useful. Watch who benefits from prophecy, who interprets it, who is asked to sacrifice for it, and who is denied the ability to define their own future. Those questions carry across the films and into Prophecy.",
        ],
        list: [
          "Prophecy as both belief and political technology",
          "Ecology as culture, labor, and military power",
          "Colonial extraction disguised as governance",
          "Charisma as a force that can liberate and consume",
          "Institutions outliving the individuals who control them",
        ],
      },
      {
        heading: "How to watch for the best experience",
        paragraphs: [
          "The Villeneuve films benefit enormously from a large screen and strong sound. Scale, bass, silence, and environmental detail are part of the storytelling. If watching at home, use the best available display and audio rather than treating the films as background viewing. Subtitles can help with names, factions, and dense dialogue, especially during a first viewing.",
          "The content is generally intense rather than constantly graphic, but the violence, persecution, political execution, and emotional cruelty can be heavy. The first two films carry PG-13-scale theatrical intensity, while Prophecy is television-MA in tone. Families should consider runtime, density, and violence rather than relying only on the science-fiction label.",
        ],
      },
    ],
    faq: [
      { q: "What order should I watch Dune in?", a: "Watch Dune from 2021 first, then Dune: Part Two, then Dune: Part Three. Dune: Prophecy is optional and works best after the first two films." },
      { q: "Is Dune: Prophecy required before Dune: Part Three?", a: "No. It expands Bene Gesserit mythology, but the films form the essential story path." },
      { q: "Can I skip the first Dune film?", a: "It is not recommended. Part Two assumes emotional and political context established by the first film, and Part Three depends on both earlier chapters." },
      { q: "Is Dune a hero's journey?", a: "It uses elements of one, but the story is more uneasy than a simple heroic fantasy. Paul's rise is intentionally connected to manipulation, prophecy, violence, and imperial consequence." },
    ],
  },
];

export function getFranchise(slug: string) {
  return franchises.find((franchise) => franchise.slug === slug);
}
