export type CoverageStageKey = "pre-release" | "release-day" | "spoiler-window" | "follow-up" | "evergreen-update";
export type CoverageTaskStatus = "planned" | "published" | "not-needed";

export interface CoverageWorkflowStep {
  stage: CoverageStageKey;
  label: string;
  /** Target day relative to the relevant theatrical, streaming, or VOD date. */
  offsetDays: number;
  output: string;
  purpose: string;
  requirements: string[];
}

export interface CoverageTask {
  stage: CoverageStageKey;
  status: CoverageTaskStatus;
  workingTitle: string;
  articleSlug?: string;
  notes?: string;
}

export interface ReleaseCoveragePlan {
  releaseSlug: string;
  priority: "high" | "medium" | "low";
  audience: string;
  tasks: CoverageTask[];
}

/**
 * Editorial timing model for hot releases. The target day is a planning target,
 * not permission to publish early or claim a viewing that has not happened.
 */
export const coverageWorkflow: CoverageWorkflowStep[] = [
  {
    stage: "pre-release",
    label: "Pre-release decision guide",
    offsetDays: -10,
    output: "What to know before watching, viewing order, or homework check",
    purpose: "Capture planning intent before the release spike without pretending to review the title.",
    requirements: [
      "Use only confirmed release metadata",
      "Make clear the piece is spoiler-free and expectation-based",
      "Never imply the title has already been watched before it is legitimately available",
    ],
  },
  {
    stage: "release-day",
    label: "Release-day verdict",
    offsetDays: 0,
    output: "Skip or Stream, spoiler-free quick verdict, or format-value guide",
    purpose: "Serve the highest-intent decision query while interest peaks.",
    requirements: [
      "Publish a critical verdict only after verified viewing",
      "If the title has not been watched, use a clearly labeled availability/decision guide instead of a review",
      "Separate theatrical, premium VOD, and subscription-streaming value",
    ],
  },
  {
    stage: "spoiler-window",
    label: "Spoiler analysis window",
    offsetDays: 2,
    output: "Ending explained, post-credits explained, or biggest questions answered",
    purpose: "Capture post-viewing search demand once enough readers have had legitimate access.",
    requirements: [
      "Use explicit spoiler labeling near the top",
      "Do not reveal the ending in the title, excerpt, or social metadata",
      "Prioritize explanation and interpretation over plot-summary filler",
    ],
  },
  {
    stage: "follow-up",
    label: "Post-release recommendation follow-up",
    offsetDays: 7,
    output: "What to watch after, movies like, or shows like the release",
    purpose: "Turn a temporary spike into durable internal discovery.",
    requirements: [
      "Link to relevant movie, series, genre, and franchise pages",
      "Use real similarity reasons rather than interchangeable recommendation filler",
      "Update or retire the piece if the release context materially changes",
    ],
  },
  {
    stage: "evergreen-update",
    label: "Evergreen hub update",
    offsetDays: 21,
    output: "Update franchise hubs, watch orders, rankings, and evergreen guides",
    purpose: "Fold hot-release interest into pages that can keep ranking after the spike ends.",
    requirements: [
      "Update materially; do not change dates only for freshness theater",
      "Re-check facts, availability labels, internal links, and reader questions",
      "Use updatedAt/updateNote only when the revision is meaningful",
    ],
  },
];

export const coverageStageOffsets: Record<CoverageStageKey, number> = {
  "pre-release": -10,
  "release-day": 0,
  "spoiler-window": 2,
  "follow-up": 7,
  "evergreen-update": 21,
};

/**
 * Working coverage queue. This file is intentionally editorial infrastructure,
 * not a promise that every planned article must be published. Tasks can be
 * marked not-needed when a release is too small, information changes, or the
 * publication cannot honestly verify viewing.
 */
export const releaseCoveragePlans: ReleaseCoveragePlan[] = [
  {
    releaseSlug: "avengers-doomsday-release",
    priority: "high",
    audience: "Committed franchise viewers deciding whether the theatrical event justifies continuity homework.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "What to Know Before Avengers: Doomsday", notes: "The ideal pre-release window has passed; do not backdate a guide." },
      { stage: "release-day", status: "published", workingTitle: "Skip or Stream: Avengers: Doomsday", articleSlug: "skip-or-stream-avengers-doomsday", notes: "Published 2027-01-02 as a clearly labeled spoiler-free ticket decision guide after checking official theatrical availability, review aggregation, audience response, and post-credits format reporting." },
      { stage: "spoiler-window", status: "published", workingTitle: "Avengers: Doomsday Ending Explained", articleSlug: "avengers-doomsday-ending-explained", notes: "Published 2026-12-24." },
      { stage: "follow-up", status: "published", workingTitle: "What to Watch After Avengers: Doomsday", articleSlug: "what-to-watch-after-avengers-doomsday", notes: "Published 2026-12-29 after checking Marvel's official release listing, post-release ending coverage, and critical reaction." },
      { stage: "evergreen-update", status: "planned", workingTitle: "Superhero and franchise-entry guide refresh", notes: "Create or update a hub only if there is enough substantial Marvel-adjacent coverage; do not force a thin franchise page." },
    ],
  },
  {
    releaseSlug: "dune-part-three-release",
    priority: "high",
    audience: "Viewers already invested in Denis Villeneuve's Dune films and deciding whether the conclusion is theatrical essential viewing.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "Dune: Part Three homework check", notes: "The ideal pre-release window has passed; existing franchise coverage remains the correct evergreen asset." },
      { stage: "release-day", status: "planned", workingTitle: "Skip or Stream: Dune: Part Three", notes: "Prioritize large-format value, prior-film dependence, and whether casual viewers should wait." },
      { stage: "spoiler-window", status: "published", workingTitle: "Dune: Part Three Ending Explained", articleSlug: "dune-part-three-ending-explained", notes: "Published 2026-12-28 after cross-checking the theatrical-ending reporting from IGN, GamesRadar, and Esquire." },
      { stage: "follow-up", status: "published", workingTitle: "What to Watch After Dune: Part Three", articleSlug: "what-to-watch-after-dune-part-three", notes: "Published 2027-01-01 after checking Warner Bros. and Legendary listings, post-release ending coverage, and official platform pages for the recommendations." },
      { stage: "evergreen-update", status: "planned", workingTitle: "Dune watch order and beginner guide update", notes: "Update the existing Dune franchise hub only with substantive post-release information." },
    ],
  },
  {
    releaseSlug: "spider-man-brand-new-day-rerelease",
    priority: "medium",
    audience: "Spider-Man fans deciding whether the extended theatrical edition justifies a return ticket.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "Spider-Man extended edition prep", notes: "The original theatrical edition and extended-edition window are already live." },
      { stage: "release-day", status: "not-needed", workingTitle: "Spider-Man extended edition release-day verdict", notes: "Too late for a release-day traffic asset; avoid pretending otherwise." },
      { stage: "spoiler-window", status: "not-needed", workingTitle: "Spider-Man extended edition additions explained", notes: "Only commission if verified reporting or viewing can identify meaningful additions." },
      { stage: "follow-up", status: "planned", workingTitle: "Is the Spider-Man: Brand New Day Extended Cut Worth a Return Ticket?", notes: "A late-decision guide can still capture long-tail theatrical value queries." },
      { stage: "evergreen-update", status: "planned", workingTitle: "Which Spider-Man lane should you start with?", notes: "Use the extended edition as a current hook for the evergreen Spider-Man lane article." },
    ],
  },
  {
    releaseSlug: "ray-gunn-release",
    priority: "medium",
    audience: "Animation and science-fiction viewers curious about Brad Bird's noir experiment now that the streaming risk is low.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "What to know before Ray Gunn", notes: "The streaming window is already live." },
      { stage: "release-day", status: "planned", workingTitle: "Skip or Stream: Ray Gunn", notes: "Do not claim a review until verified viewing; the low-cost streaming decision is the main angle." },
      { stage: "spoiler-window", status: "planned", workingTitle: "Ray Gunn Ending Explained", notes: "Only commission if audience interest and verified viewing justify it." },
      { stage: "follow-up", status: "planned", workingTitle: "What to Watch After Ray Gunn", notes: "Use animation-noir and adult-oriented science-fiction connections." },
      { stage: "evergreen-update", status: "not-needed", workingTitle: "Animation hub update", notes: "No substantial animation hub currently exists; do not force one around a single title." },
    ],
  },
  {
    releaseSlug: "coyote-vs-acme-release",
    priority: "medium",
    audience: "Looney Tunes fans and readers aware of the film's unusual shelving-and-rescue history.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "Coyote vs. Acme production-history primer", notes: "The subscription-streaming window is already live." },
      { stage: "release-day", status: "planned", workingTitle: "Skip or Stream: Coyote vs. Acme", notes: "Separate curiosity about the production saga from the actual viewing recommendation." },
      { stage: "spoiler-window", status: "not-needed", workingTitle: "Coyote vs. Acme ending explained", notes: "A full spoiler explainer is unlikely to be the strongest use of editorial time." },
      { stage: "follow-up", status: "planned", workingTitle: "What to Watch After Coyote vs. Acme", notes: "Use animation comedy, meta-cinema, and family-viewing connections where they genuinely fit." },
      { stage: "evergreen-update", status: "not-needed", workingTitle: "Comedy hub update", notes: "Only revisit if the title becomes a durable traffic driver." },
    ],
  },
  {
    releaseSlug: "i-play-rocky-release",
    priority: "medium",
    audience: "Rocky fans deciding whether a premium digital rental is worth paying for before subscription streaming.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "I Play Rocky rental-window primer", notes: "Premium VOD availability is already live." },
      { stage: "release-day", status: "planned", workingTitle: "Is I Play Rocky Worth the Premium Rental?", notes: "The pricing window is central to the decision; do not treat it like a no-cost streaming release." },
      { stage: "spoiler-window", status: "not-needed", workingTitle: "I Play Rocky ending explained", notes: "A production drama is less dependent on spoiler-search demand." },
      { stage: "follow-up", status: "planned", workingTitle: "What to Watch After I Play Rocky", notes: "Connect sports cinema, production stories, and underdog dramas without overextending into generic biopics." },
      { stage: "evergreen-update", status: "planned", workingTitle: "Sports-movie and underdog guide update", notes: "Useful only if the article exists as part of a broader evergreen cluster." },
    ],
  },
  {
    releaseSlug: "cliff-booth-release",
    priority: "high",
    audience: "Netflix viewers curious about a high-profile legacy-character continuation but unsure whether it justifies itself.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "What to know before The Further Mis-Adventures of Cliff Booth", notes: "The compressed calendar makes a pre-release asset impractical now; do not backdate it." },
      { stage: "release-day", status: "planned", workingTitle: "Skip or Stream: The Further Mis-Adventures of Cliff Booth", notes: "Publish a verdict only after verified Netflix availability and viewing." },
      { stage: "spoiler-window", status: "planned", workingTitle: "The Further Mis-Adventures of Cliff Booth Ending Explained", notes: "Strong candidate because legacy-character implications will drive post-viewing queries." },
      { stage: "follow-up", status: "published", workingTitle: "What to Watch After The Further Mis-Adventures of Cliff Booth", articleSlug: "what-to-watch-after-the-further-mis-adventures-of-cliff-booth", notes: "Published 2026-12-30 after checking Netflix's official listing, media-center synopsis, cast guide, and primary studio references for the recommendations." },
      { stage: "evergreen-update", status: "planned", workingTitle: "Crime-cinema guide update", notes: "Fold into evergreen crime and character-study coverage if the film proves relevant." },
    ],
  },
  {
    releaseSlug: "angry-birds-3-release",
    priority: "low",
    audience: "Families choosing a holiday theatrical option for younger viewers.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "Angry Birds Movie 3 family primer", notes: "Low-priority family counterprogramming; only publish if editorial capacity allows." },
      { stage: "release-day", status: "planned", workingTitle: "Is The Angry Birds Movie 3 Worth a Family Cinema Trip?", notes: "Frame around group suitability, not auteur-level criticism." },
      { stage: "spoiler-window", status: "not-needed", workingTitle: "Angry Birds Movie 3 ending explained", notes: "Not a priority spoiler-search asset." },
      { stage: "follow-up", status: "not-needed", workingTitle: "What to watch after The Angry Birds Movie 3", notes: "Only commission if the release overperforms or family-animation coverage becomes a deliberate cluster." },
      { stage: "evergreen-update", status: "not-needed", workingTitle: "Family animation guide update", notes: "No current evergreen hub justifies the update." },
    ],
  },
  {
    releaseSlug: "emily-in-paris-season-6-release",
    priority: "medium",
    audience: "Returning fans deciding whether to finish the final season and lapsed viewers deciding whether to return.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "Emily in Paris final-season refresher", notes: "The window is too compressed; focus on release-week decision content." },
      { stage: "release-day", status: "planned", workingTitle: "Skip or Stream: Emily in Paris Season 6", notes: "Separate returning-fan binge value from whether new viewers should start the series." },
      { stage: "spoiler-window", status: "published", workingTitle: "Emily in Paris Season 6 Ending Explained", articleSlug: "emily-in-paris-season-6-ending-explained", notes: "Published 2026-12-26 after cross-checking Netflix's finale recap and creator interviews." },
      { stage: "follow-up", status: "published", workingTitle: "What to Watch After Emily in Paris", articleSlug: "what-to-watch-after-emily-in-paris", notes: "Published 2026-12-31 after checking Netflix's final-season recap plus official platform pages for the recommended series." },
      { stage: "evergreen-update", status: "planned", workingTitle: "Comfort television guide update", notes: "Use only if the final season materially changes the recommendation." },
    ],
  },
  {
    releaseSlug: "jumanji-open-world-release",
    priority: "medium",
    audience: "Holiday family and group audiences deciding whether the franchise formula still justifies theatrical scale.",
    tasks: [
      { stage: "pre-release", status: "not-needed", workingTitle: "Jumanji: Open World homework check", notes: "The ideal pre-release window has passed; avoid backward-looking filler." },
      { stage: "release-day", status: "published", workingTitle: "Is Jumanji: Open World Worth a Christmas Cinema Trip?", articleSlug: "jumanji-open-world-what-to-know", notes: "Published 2026-12-24 as pre-release decision guide ahead of Christmas Day opening." },
      { stage: "spoiler-window", status: "published", workingTitle: "Jumanji: Open World Ending Explained", articleSlug: "jumanji-open-world-ending-explained", notes: "Published 2026-12-27 after cross-checking Sony's official listing, post-release recaps, and confirmed no-post-credits reporting." },
      { stage: "follow-up", status: "published", workingTitle: "What to Watch After Jumanji: Open World", articleSlug: "what-to-watch-after-jumanji-open-world", notes: "Published 2026-12-30 after checking Sony's official listing, post-credits reporting, and post-release ending coverage." },
      { stage: "evergreen-update", status: "planned", workingTitle: "Jumanji and family-adventure guide update", notes: "Do not create a franchise hub unless there is enough substantial coverage." },
    ],
  },
];
