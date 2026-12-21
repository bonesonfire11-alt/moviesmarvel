export interface Genre {
  slug: string;
  name: string;
  description: string;
  color: string;
}

export const genres: Genre[] = [
  {
    slug: "sci-fi",
    name: "Sci-Fi",
    description: "Speculative worlds, space epics, time stories, and future-facing cinema.",
    color: "#67e8f9",
  },
  {
    slug: "action",
    name: "Action",
    description: "Set pieces, thrill rides, practical stunts, and precision blockbuster craft.",
    color: "#f97316",
  },
  {
    slug: "drama",
    name: "Drama",
    description: "Character-led stories, historical reckonings, and performance-driven films.",
    color: "#facc15",
  },
  {
    slug: "superhero",
    name: "Superhero",
    description: "Costumed heroes, cinematic universes, and comic-book filmmaking.",
    color: "#fb7185",
  },
  {
    slug: "animation",
    name: "Animation",
    description: "Animated features across styles, studios, and age groups.",
    color: "#a78bfa",
  },
  {
    slug: "thriller",
    name: "Thriller",
    description: "Crime, suspense, mysteries, paranoia, and high-tension storytelling.",
    color: "#34d399",
  },
  {
    slug: "crime",
    name: "Crime",
    description: "Gangsters, investigations, criminal systems, moral compromise, and consequences.",
    color: "#f43f5e",
  },
  {
    slug: "fantasy",
    name: "Fantasy",
    description: "Mythic worlds, magic, quests, monsters, and imagined histories.",
    color: "#c084fc",
  },
  {
    slug: "comedy",
    name: "Comedy",
    description: "Laugh-driven films and series, from sharp satire to comfort viewing.",
    color: "#fde047",
  },
  {
    slug: "romance",
    name: "Romance",
    description: "Love stories, relationships, longing, and emotional intimacy.",
    color: "#fb7185",
  },
  {
    slug: "adventure",
    name: "Adventure",
    description: "Journeys, quests, exploration, treasure, and large-scale escapism.",
    color: "#38bdf8",
  },
  {
    slug: "documentary",
    name: "Documentary",
    description: "Nonfiction films and series about real people, systems, events, and cultural questions.",
    color: "#94a3b8",
  },
];

export function getGenre(slug: string) {
  return genres.find((genre) => genre.slug === slug);
}
