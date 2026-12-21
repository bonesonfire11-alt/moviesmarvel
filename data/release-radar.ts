export interface ReleaseRadarItem {
  slug: string;
  title: string;
  type: "movie" | "series";
  dateLabel: string;
  sortDate: string;
  status: "out-now" | "coming-soon";
  format: string;
  platform?: string;
  note: string;
  href?: string;
  palette: [string, string, string];
  /** Optional locally stored original editorial image. */
  image?: string;
}

export const releaseRadarUpdatedAt = "2026-12-21T09:00:00.000Z";

export const releaseRadar: ReleaseRadarItem[] = [
  {
    slug: "avengers-doomsday-release",
    title: "Avengers: Doomsday",
    type: "movie",
    dateLabel: "December 18, 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Theaters",
    note: "The Russo brothers' ensemble event film opened alongside Dune: Part Three, creating the year's biggest holiday box-office weekend.",
    href: "/movies/avengers-doomsday",
    palette: ["#7c3aed", "#111827", "#fbbf24"],
  },
  {
    slug: "dune-part-three-release",
    title: "Dune: Part Three",
    type: "movie",
    dateLabel: "December 18, 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Theaters",
    note: "The concluding chapter of the current Dune trilogy arrives in premium large formats during the crowded holiday corridor.",
    href: "/movies/dune-part-three",
    palette: ["#d97706", "#292524", "#facc15"],
  },
  {
    slug: "spider-man-brand-new-day-rerelease",
    title: "Spider-Man: [Brand New] Brand New Day",
    type: "movie",
    dateLabel: "December 4, 2026",
    sortDate: "2026-12-04",
    status: "out-now",
    format: "Theaters",
    note: "The extended theatrical edition adds previously unseen material to Destin Daniel Cretton's hit Spider-Man reset.",
    href: "/movies/spider-man-brand-new-day",
    palette: ["#dc2626", "#111827", "#38bdf8"],
  },
  {
    slug: "ray-gunn-release",
    image: "/img/titles/ray-gunn-release.jpg",
    title: "Ray Gunn",
    type: "movie",
    dateLabel: "December 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Streaming",
    platform: "Netflix",
    note: "Brad Bird's long-developing animated noir project is now reaching streaming audiences after a limited theatrical run.",
    palette: ["#38bdf8", "#020617", "#f97316"],
  },
  {
    slug: "coyote-vs-acme-release",
    image: "/img/titles/coyote-vs-acme-release.jpg",
    title: "Coyote vs. Acme",
    type: "movie",
    dateLabel: "December 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Streaming",
    platform: "Paramount+",
    note: "The once-shelved Looney Tunes courtroom comedy has finally become available to streaming viewers.",
    palette: ["#f97316", "#431407", "#fde047"],
  },
  {
    slug: "i-play-rocky-release",
    image: "/img/titles/i-play-rocky-release.jpg",
    title: "I Play Rocky",
    type: "movie",
    dateLabel: "December 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Premium VOD",
    note: "The crowd-pleasing production drama is available to rent or buy on major digital storefronts.",
    palette: ["#dc2626", "#18181b", "#fbbf24"],
  },
  {
    slug: "cliff-booth-release",
    image: "/img/titles/cliff-booth-release.jpg",
    title: "The Further Mis-Adventures of Cliff Booth",
    type: "movie",
    dateLabel: "December 23, 2026",
    sortDate: "2026-12-23",
    status: "coming-soon",
    format: "Streaming",
    platform: "Netflix",
    note: "A high-profile streaming premiere arriving just before the holiday viewing window.",
    palette: ["#f59e0b", "#111827", "#67e8f9"],
  },
  {
    slug: "angry-birds-3-release",
    image: "/img/titles/angry-birds-3-release.jpg",
    title: "The Angry Birds Movie 3",
    type: "movie",
    dateLabel: "December 23, 2026",
    sortDate: "2026-12-23",
    status: "coming-soon",
    format: "Theaters",
    note: "Family animation counterprogramming for the holiday corridor.",
    palette: ["#ef4444", "#450a0a", "#fde047"],
  },
  {
    slug: "emily-in-paris-season-6-release",
    image: "/img/titles/emily-in-paris-season-6-release.jpg",
    title: "Emily in Paris Season 6",
    type: "series",
    dateLabel: "December 24, 2026",
    sortDate: "2026-12-24",
    status: "coming-soon",
    format: "Streaming",
    platform: "Netflix",
    note: "The returning romantic comedy series is positioned for holiday binge viewing.",
    palette: ["#fb7185", "#111827", "#facc15"],
  },
  {
    slug: "jumanji-open-world-release",
    image: "/img/titles/jumanji-open-world-release.jpg",
    title: "Jumanji: Open World",
    type: "movie",
    dateLabel: "December 25, 2026",
    sortDate: "2026-12-25",
    status: "coming-soon",
    format: "Theaters",
    note: "The next Jumanji adventure targets Christmas Day family audiences.",
    palette: ["#16a34a", "#052e16", "#fbbf24"],
  },
];
