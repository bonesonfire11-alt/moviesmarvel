export type ReleaseVerificationState = "confirmed" | "unverified" | "rumored" | "delayed";

export interface ReleaseVerification {
  state: ReleaseVerificationState;
  lastCheckedAt: string;
  sourceName: string;
  sourceUrl: string;
  note?: string;
}

export interface ReleaseRadarItem {
  slug: string;
  title: string;
  type: "movie" | "series";
  dateLabel: string;
  sortDate: string;
  /** Whether this specific theatrical/streaming/VOD window is currently available. */
  status: "out-now" | "coming-soon";
  format: string;
  platform?: string;
  note: string;
  verification: ReleaseVerification;
  releaseGuidance?: {
    label: string;
    watchNowIf: string[];
    waitIf: string[];
    beforeWatching: string;
  };
  href?: string;
  palette: [string, string, string];
  /** Optional locally stored original editorial image. */
  image?: string;
}

export const releaseRadarUpdatedAt = "2026-12-22T10:00:00.000Z";

export const releaseRadar: ReleaseRadarItem[] = [
  {
    slug: "avengers-doomsday-release",
    title: "Avengers: Doomsday",
    type: "movie",
    dateLabel: "December 18, 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Theaters",
    note: "The Russo brothers' ensemble event film is playing alongside Dune: Part Three, creating the year's biggest holiday box-office corridor.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Marvel",
      sourceUrl: "https://www.marvel.com/movies/avengers-doomsday",
    },
    releaseGuidance: {
      label: "Event cinema for committed franchise viewers",
      watchNowIf: ["You have followed the recent Marvel ensemble storyline", "You value the big-screen crowd event"],
      waitIf: ["You are casual about superhero continuity", "You prefer waiting for spoiler-free audience reactions"],
      beforeWatching: "Expect continuity dependence. This is not positioned as a clean standalone entry point.",
    },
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
    note: "The concluding chapter of Denis Villeneuve's current Dune trilogy is playing in premium large formats during the crowded holiday corridor.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Warner Bros.",
      sourceUrl: "https://www.warnerbros.com/movies/dune-part-three",
    },
    releaseGuidance: {
      label: "Essential theatrical spectacle if you are current on Dune",
      watchNowIf: ["You finished Dune and Dune: Part Two", "You care about large-format science-fiction craft"],
      waitIf: ["You still need to watch the first two films", "You want a lighter holiday blockbuster"],
      beforeWatching: "Revisit the ending of Part Two and the franchise guide before committing; the story depends heavily on prior context.",
    },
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
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Deadline",
      sourceUrl: "https://deadline.com/2026/11/spider-man-brand-new-day-rosario-dawson-re-release-date-1237225762/",
      note: "Square brackets are the confirmed final stylization; an early ticket listing briefly used parentheses.",
    },
    releaseGuidance: {
      label: "For Spider-Man fans who want the extended cut",
      watchNowIf: ["You already enjoyed Brand New Day", "The additional material is the attraction"],
      waitIf: ["You have not seen the standard version yet", "You are indifferent to extended editions"],
      beforeWatching: "Treat this as an expanded edition rather than a wholly new Spider-Man chapter.",
    },
    href: "/movies/spider-man-brand-new-day",
    palette: ["#dc2626", "#111827", "#38bdf8"],
  },
  {
    slug: "ray-gunn-release",
    image: "/img/titles/ray-gunn-release.jpg",
    title: "Ray Gunn",
    type: "movie",
    dateLabel: "December 18, 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Streaming",
    platform: "Netflix",
    note: "Brad Bird's animated science-fiction noir is streaming on Netflix after a limited theatrical and 70mm run.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Netflix Tudum",
      sourceUrl: "https://www.netflix.com/tudum/articles/ray-gunn-first-look",
    },
    releaseGuidance: {
      label: "Streaming-first animated noir curiosity",
      watchNowIf: ["You like Brad Bird's visual storytelling", "You want animation aimed at a moodier genre register"],
      waitIf: ["You prefer family animation with broad comedy", "You want more audience consensus first"],
      beforeWatching: "Because it is streaming after a limited theatrical run, this is a lower-risk home viewing experiment.",
    },
        href: "/movies/ray-gunn",
    palette: ["#38bdf8", "#020617", "#f97316"],
  },
  {
    slug: "coyote-vs-acme-release",
    image: "/img/titles/coyote-vs-acme-release.jpg",
    title: "Coyote vs. Acme",
    type: "movie",
    dateLabel: "December 18, 2026",
    sortDate: "2026-12-18",
    status: "out-now",
    format: "Streaming",
    platform: "Paramount+",
    note: "The once-shelved Looney Tunes courtroom comedy has made its subscription-streaming debut on Paramount+.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Paramount+",
      sourceUrl: "https://www.paramountplus.com/sneak-peak/coyote-vs-acme-where-to-watch/",
    },
    releaseGuidance: {
      label: "Easy streaming experiment for animation and Looney Tunes fans",
      watchNowIf: ["You followed the film's shelving and rescue story", "You want lighter comic counterprogramming"],
      waitIf: ["You have little nostalgia for Looney Tunes", "You dislike hybrid live-action animation comedy"],
      beforeWatching: "The production history is part of the interest, but the viewing commitment itself is low because it is already streaming.",
    },
        href: "/movies/coyote-vs-acme",
    palette: ["#f97316", "#431407", "#fde047"],
  },
  {
    slug: "i-play-rocky-release",
    image: "/img/titles/i-play-rocky-release.jpg",
    title: "I Play Rocky",
    type: "movie",
    dateLabel: "December 15, 2026",
    sortDate: "2026-12-15",
    status: "out-now",
    format: "Premium VOD",
    note: "The crowd-pleasing Rocky production drama is available to rent or buy on major digital storefronts.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Decider",
      sourceUrl: "https://decider.com/2026/12/14/watch-i-play-rocky-streaming-release-date-amazon-prime-video-i-play-rocky-digital/",
      note: "Premium digital rental and purchase availability confirmed; subscription-streaming timing remains unannounced.",
    },
    releaseGuidance: {
      label: "Premium rental only if the Rocky production story appeals",
      watchNowIf: ["You enjoy behind-the-scenes sports-cinema stories", "You are comfortable paying premium VOD pricing"],
      waitIf: ["You can wait for a subscription-streaming window", "You are only mildly curious"],
      beforeWatching: "Premium VOD changes the decision: the question is not only quality but whether immediate access is worth rental cost.",
    },
        href: "/movies/i-play-rocky",
    palette: ["#dc2626", "#18181b", "#fbbf24"],
  },
  {
    slug: "cliff-booth-release",
    image: "/img/titles/cliff-booth-release.jpg",
    title: "The Further Mis-Adventures of Cliff Booth",
    type: "movie",
    dateLabel: "December 23, 2026",
    sortDate: "2026-12-23",
    status: "out-now",
    format: "Streaming",
    platform: "Netflix",
    note: "David Fincher's Cliff Booth film completes its limited IMAX theatrical window before its Netflix streaming premiere.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Netflix",
      sourceUrl: "https://www.netflix.com/tudum/the-further-mis-adventures-of-cliff-booth",
    },
    releaseGuidance: {
      label: "High-profile streaming premiere; wait for reactions unless already invested",
      watchNowIf: ["You are already interested in the character and creative team", "You want a holiday streaming premiere"],
      waitIf: ["You prefer knowing whether the continuation justifies itself", "You are wary of legacy-character extensions"],
      beforeWatching: "The Netflix premiere is now live, but the honest recommendation is still interest-based rather than review-based until verified viewing is possible.",
    },
        href: "/movies/the-further-mis-adventures-of-cliff-booth",
    palette: ["#f59e0b", "#111827", "#67e8f9"],
  },
  {
    slug: "angry-birds-3-release",
    image: "/img/titles/angry-birds-3-release.jpg",
    title: "The Angry Birds Movie 3",
    type: "movie",
    dateLabel: "December 23, 2026",
    sortDate: "2026-12-23",
    status: "out-now",
    format: "Theaters",
    note: "Family animation counterprogramming for the holiday corridor.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Paramount",
      sourceUrl: "https://www.paramount.com/movies/the-angry-birds-movie-3",
    },
    releaseGuidance: {
      label: "Family holiday counterprogramming",
      watchNowIf: ["You need a family theatrical option", "Younger viewers already enjoy the series"],
      waitIf: ["You are choosing for adults only", "You want more evidence that the third entry improves the formula"],
      beforeWatching: "Judge it as family counterprogramming rather than as essential animation.",
    },
        href: "/movies/the-angry-birds-movie-3",
    palette: ["#ef4444", "#450a0a", "#fde047"],
  },
  {
    slug: "emily-in-paris-season-6-release",
    image: "/img/titles/emily-in-paris-season-6-release.jpg",
    title: "Emily in Paris Season 6",
    type: "series",
    dateLabel: "December 24, 2026",
    sortDate: "2026-12-24",
    status: "out-now",
    format: "Streaming",
    platform: "Netflix",
    note: "The sixth and final season is positioned as a ten-episode holiday binge on Netflix.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Netflix Tudum",
      sourceUrl: "https://www.netflix.com/tudum/articles/emily-in-paris-season-6-plot-release-date-news",
    },
    releaseGuidance: {
      label: "For returning fans, not a new entry point",
      watchNowIf: ["You already enjoy the show's glossy escapism", "You want low-stakes holiday binge viewing"],
      waitIf: ["You dropped out because of the writing or character repetition", "You are looking for a first-time series"],
      beforeWatching: "This is a continuation recommendation. New viewers should understand the tone and commitment before starting from season one.",
    },
        href: "/series/emily-in-paris",
    palette: ["#fb7185", "#111827", "#facc15"],
  },
  {
    slug: "jumanji-open-world-release",
    image: "/img/titles/jumanji-open-world-release.jpg",
    title: "Jumanji: Open World",
    type: "movie",
    dateLabel: "December 25, 2026",
    sortDate: "2026-12-25",
    status: "out-now",
    format: "Theaters",
    note: "The next Jumanji adventure targets Christmas Day family audiences.",
    verification: {
      state: "confirmed",
      lastCheckedAt: "2026-12-22",
      sourceName: "Sony Pictures",
      sourceUrl: "https://www.sonypictures.com/movies/jumanjiopenworld",
    },
    releaseGuidance: {
      label: "Christmas family spectacle with franchise dependence",
      watchNowIf: ["You want a broad holiday theatrical adventure", "Your group already likes the modern Jumanji films"],
      waitIf: ["You are tired of game-world sequels", "You prefer waiting for family streaming convenience"],
      beforeWatching: "Theatrical value depends on audience and scale; the safest choice is a group that already enjoys the franchise formula.",
    },
        href: "/movies/jumanji-open-world",
    palette: ["#16a34a", "#052e16", "#fbbf24"],
  },
];
