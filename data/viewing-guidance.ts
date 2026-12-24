export type RecommendationLabel = "essential" | "recommended" | "conditional" | "skip" | "fans-only";
export type IntensityLevel = "low" | "moderate" | "high" | "very high";
export type RewatchValue = "low" | "medium" | "high";

export interface ViewingGuidance {
  recommendation: RecommendationLabel;
  mood: string[];
  intensity: IntensityLevel;
  timeCommitment: string;
  rewatchValue: RewatchValue;
  watchIf: string[];
  skipIf: string[];
  contentNotes: string[];
  similarSlugs: string[];
  versionNote?: string;
}

export const recommendationLabels: Record<RecommendationLabel, string> = {
  essential: "Essential",
  recommended: "Recommended",
  conditional: "Conditional",
  skip: "Skip",
  "fans-only": "For existing fans",
};

export const movieGuidance: Record<string, ViewingGuidance> = {
  "jumanji-open-world": {
    recommendation: "recommended",
    mood: ["rowdy", "comic", "spectacle-driven", "warm"],
    intensity: "moderate",
    timeCommitment: "One 126-minute crowd film; best with a group",
    rewatchValue: "medium",
    watchIf: ["You enjoyed Welcome to the Jungle or The Next Level", "You want a Christmas crowd-pleaser for mixed ages", "You like comedy built on cast chemistry more than plot"],
    skipIf: ["You want a tight, original story rather than a finale", "Broad video-game comedy wears on you", "You are watching alone and lukewarm on the series"],
    contentNotes: ["creature peril", "action violence", "mild innuendo in comic banter"],
    similarSlugs: ["jurassic-park", "everything-everywhere-all-at-once"],
  },

  dune: {
    recommendation: "essential",
    mood: ["epic", "patient", "political", "immersive"],
    intensity: "high",
    timeCommitment: "One long, dense film",
    rewatchValue: "high",
    watchIf: ["You want serious large-scale science fiction", "You value atmosphere, sound, and world-building", "You plan to watch the full Dune trilogy"],
    skipIf: ["You want constant action", "You prefer simple plots with immediate payoff", "You are not prepared for a first chapter that intentionally feels incomplete"],
    contentNotes: ["violence", "war imagery", "political persecution"],
    similarSlugs: ["dune-part-two", "interstellar", "avatar"],
  },
  "dune-part-two": {
    recommendation: "essential",
    mood: ["monumental", "tragic", "immersive", "intense"],
    intensity: "very high",
    timeCommitment: "One long film; watch Part One first",
    rewatchValue: "high",
    watchIf: ["You liked the first Dune", "You want blockbuster spectacle with moral weight", "You care about sound, scale, and production design"],
    skipIf: ["You have not seen Dune and want an easy entry point", "You want a reassuring hero story", "You dislike dense political fantasy"],
    contentNotes: ["violence", "war imagery", "disturbing fanaticism"],
    similarSlugs: ["dune", "dune-part-three", "mad-max-fury-road"],
  },
  oppenheimer: {
    recommendation: "essential",
    mood: ["dense", "urgent", "haunted", "political"],
    intensity: "high",
    timeCommitment: "Three hours of close attention",
    rewatchValue: "high",
    watchIf: ["You enjoy historical dramas with thriller mechanics", "You like morally unresolved biographical films", "You are comfortable with dense dialogue and cross-cut timelines"],
    skipIf: ["You want a conventional inspirational biopic", "You prefer visual action over hearings and dialogue", "You do not want a demanding three-hour film"],
    contentNotes: ["war trauma", "sexual content", "nuclear destruction imagery"],
    similarSlugs: ["fatherland", "the-shawshank-redemption", "the-godfather"],
  },
  "the-batman": {
    recommendation: "recommended",
    mood: ["noir", "rain-soaked", "brooding", "procedural"],
    intensity: "high",
    timeCommitment: "One very long superhero noir",
    rewatchValue: "medium",
    watchIf: ["You prefer detective stories to quippy superhero adventures", "You like grim urban atmosphere", "You want a slower, craft-driven comic-book film"],
    skipIf: ["You want colorful superhero fun", "You have little patience for a nearly three-hour runtime", "You dislike serial-killer crime imagery"],
    contentNotes: ["violence", "murder investigation", "terrorism"],
    similarSlugs: ["the-dark-knight", "pulp-fiction", "mad-max-fury-road"],
  },
  "everything-everywhere-all-at-once": {
    recommendation: "essential",
    mood: ["inventive", "chaotic", "emotional", "absurd"],
    intensity: "high",
    timeCommitment: "One fast, dense film",
    rewatchValue: "high",
    watchIf: ["You want original science fiction with emotional stakes", "You enjoy maximalist visual invention", "You like action mixed with family drama and absurd comedy"],
    skipIf: ["You prefer restrained realism", "You dislike rapid tonal shifts", "You want a simple linear plot"],
    contentNotes: ["violence", "sexual humor", "family conflict"],
    similarSlugs: ["spider-man-across-the-spider-verse", "interstellar", "the-odyssey"],
  },
  "top-gun-maverick": {
    recommendation: "recommended",
    mood: ["propulsive", "crowd-pleasing", "nostalgic", "clean-cut"],
    intensity: "moderate",
    timeCommitment: "One accessible blockbuster evening",
    rewatchValue: "high",
    watchIf: ["You want legible aerial action", "You enjoy legacy sequels with sincere emotion", "You need a crowd-pleasing film for mixed company"],
    skipIf: ["You dislike military nostalgia", "You want morally complex war cinema", "You prefer experimental blockbusters"],
    contentNotes: ["aerial combat", "death of a parent discussed", "military peril"],
    similarSlugs: ["avengers-endgame", "jurassic-park", "the-odyssey"],
  },
  "spider-man-across-the-spider-verse": {
    recommendation: "essential",
    mood: ["kinetic", "colorful", "emotional", "experimental"],
    intensity: "high",
    timeCommitment: "One dense animated feature",
    rewatchValue: "high",
    watchIf: ["You value animation as a visual art form", "You like superhero stories about authorship and choice", "You can tolerate a deliberate cliffhanger"],
    skipIf: ["You strongly dislike unfinished multipart stories", "You want realistic superhero action", "You prefer calm visual compositions"],
    contentNotes: ["fantasy violence", "family conflict", "intense peril"],
    similarSlugs: ["everything-everywhere-all-at-once", "the-dark-knight", "spider-man-brand-new-day"],
  },
  "mad-max-fury-road": {
    recommendation: "essential",
    mood: ["relentless", "visceral", "kinetic", "operatic"],
    intensity: "very high",
    timeCommitment: "Two intense hours",
    rewatchValue: "high",
    watchIf: ["You want action communicated through movement and geography", "You value practical stunt energy", "You prefer minimal exposition"],
    skipIf: ["You want quiet character study", "You dislike sustained chase violence", "You need conventional dialogue-heavy storytelling"],
    contentNotes: ["violence", "vehicular peril", "implied sexual slavery"],
    similarSlugs: ["dune-part-two", "the-dark-knight", "jurassic-park"],
  },
  interstellar: {
    recommendation: "recommended",
    mood: ["cosmic", "emotional", "solemn", "speculative"],
    intensity: "moderate",
    timeCommitment: "One long space epic",
    rewatchValue: "high",
    watchIf: ["You want science fiction about time and parental love", "You enjoy large-scale space imagery", "You can tolerate exposition and sentimentality"],
    skipIf: ["You dislike explanatory dialogue", "You want hard realism without metaphysical turns", "You prefer fast plotting"],
    contentNotes: ["family separation", "death", "space peril"],
    similarSlugs: ["dune", "avatar", "everything-everywhere-all-at-once"],
  },
  "you-can-see-everything": {
    recommendation: "essential",
    mood: ["uncomfortable", "strange", "self-aware", "investigative"],
    intensity: "moderate",
    timeCommitment: "One long documentary feature",
    rewatchValue: "medium",
    watchIf: ["You like documentaries that question their own access", "You are interested in performance, control, and media truth", "You enjoy formally unusual nonfiction"],
    skipIf: ["You want a straightforward true-crime recap", "You dislike deliberately uncomfortable interviewing", "You prefer clear moral narration"],
    contentNotes: ["fraud", "psychological manipulation", "legal jeopardy"],
    similarSlugs: ["oppenheimer", "fatherland", "the-shawshank-redemption"],
  },
  fatherland: {
    recommendation: "recommended",
    mood: ["restrained", "political", "melancholy", "precise"],
    intensity: "moderate",
    timeCommitment: "One very compact drama",
    rewatchValue: "medium",
    watchIf: ["You like distilled historical drama", "You value performance and composition over plot volume", "You want a shorter serious film"],
    skipIf: ["You want conventional spectacle", "You prefer fast pacing", "You are not interested in postwar political symbolism"],
    contentNotes: ["war aftermath", "political intimidation", "family grief"],
    similarSlugs: ["oppenheimer", "the-shawshank-redemption", "the-godfather"],
  },
  "the-odyssey": {
    recommendation: "recommended",
    mood: ["mythic", "imposing", "austere", "adventurous"],
    intensity: "high",
    timeCommitment: "One long mythological epic",
    rewatchValue: "medium",
    watchIf: ["You want classical myth treated as large-scale cinema", "You enjoy practical spectacle and nonlinear structure", "You like austere adventure stories"],
    skipIf: ["You want warm, fast-moving fantasy", "You dislike nonlinear storytelling", "You prefer intimate character drama"],
    contentNotes: ["violence", "monster peril", "war aftermath"],
    similarSlugs: ["dune", "jurassic-park", "avatar"],
  },
  "the-shawshank-redemption": {
    recommendation: "essential",
    mood: ["humane", "patient", "hopeful", "institutional"],
    intensity: "moderate",
    timeCommitment: "One accessible classic",
    rewatchValue: "high",
    watchIf: ["You want a durable drama about friendship and hope", "You are introducing someone to older prestige cinema", "You value patiently earned emotional payoff"],
    skipIf: ["You strongly dislike prison violence", "You want formal experimentation", "You are looking for a fast thriller"],
    contentNotes: ["prison violence", "sexual assault references", "suicide"],
    similarSlugs: ["the-godfather", "oppenheimer", "pulp-fiction"],
  },
  "the-godfather": {
    recommendation: "essential",
    mood: ["shadowed", "tragic", "formal", "familial"],
    intensity: "moderate",
    timeCommitment: "One long crime epic",
    rewatchValue: "high",
    watchIf: ["You want foundational crime cinema", "You appreciate patient pacing and ensemble acting", "You are interested in family power and moral corruption"],
    skipIf: ["You want fast contemporary pacing", "You dislike violence embedded in family drama", "You prefer clear heroic characters"],
    contentNotes: ["violence", "organized crime", "domestic abuse"],
    similarSlugs: ["pulp-fiction", "the-shawshank-redemption", "the-dark-knight"],
  },
  "the-dark-knight": {
    recommendation: "essential",
    mood: ["urban", "tense", "operatic", "crime-driven"],
    intensity: "high",
    timeCommitment: "One long superhero crime film",
    rewatchValue: "high",
    watchIf: ["You want superhero cinema built like a crime thriller", "You value a strong antagonist and moral pressure", "You want spectacle with structural discipline"],
    skipIf: ["You dislike dark violence", "You want light comic-book adventure", "You are tired of urban crime mythology"],
    contentNotes: ["violence", "terrorism", "psychological coercion"],
    similarSlugs: ["the-batman", "pulp-fiction", "mad-max-fury-road"],
  },
  "pulp-fiction": {
    recommendation: "essential",
    mood: ["cool", "violent", "comic", "fragmented"],
    intensity: "high",
    timeCommitment: "One nonlinear crime classic",
    rewatchValue: "high",
    watchIf: ["You enjoy nonlinear crime storytelling", "You like dialogue-driven violence and dark comedy", "You want a foundational 1990s film"],
    skipIf: ["You dislike strong language and sudden violence", "You prefer conventional linear plots", "You want comforting morality"],
    contentNotes: ["violence", "drug use", "sexual violence references", "strong language"],
    similarSlugs: ["the-godfather", "the-dark-knight", "the-shawshank-redemption"],
  },
  titanic: {
    recommendation: "recommended",
    mood: ["romantic", "sweeping", "tragic", "lavish"],
    intensity: "high",
    timeCommitment: "One very long romantic epic",
    rewatchValue: "medium",
    watchIf: ["You want classical Hollywood-scale romance", "You enjoy disaster spectacle anchored in melodrama", "You are in the mood for an emotional commitment"],
    skipIf: ["You dislike melodrama", "You want subtle restraint", "You are not prepared for disaster deaths and a long runtime"],
    contentNotes: ["death", "disaster peril", "class cruelty"],
    similarSlugs: ["avatar", "the-odyssey", "the-shawshank-redemption"],
  },
  avatar: {
    recommendation: "recommended",
    mood: ["immersive", "ecological", "colorful", "earnest"],
    intensity: "moderate",
    timeCommitment: "One long visual spectacle",
    rewatchValue: "medium",
    watchIf: ["You prioritize immersive world-building", "You enjoy ecological fantasy and large-scale action", "You want accessible spectacle"],
    skipIf: ["You want morally complex plotting", "You dislike earnest environmental allegory", "You are not interested in visual effects-driven cinema"],
    contentNotes: ["fantasy violence", "colonial warfare", "animal peril"],
    similarSlugs: ["dune", "interstellar", "the-odyssey"],
  },
  "avengers-endgame": {
    recommendation: "fans-only",
    mood: ["nostalgic", "massive", "emotional", "comic-book"],
    intensity: "high",
    timeCommitment: "Three hours plus substantial franchise context",
    rewatchValue: "medium",
    watchIf: ["You have followed the Marvel films", "You want cumulative franchise payoff", "You enjoy ensemble superhero spectacle"],
    skipIf: ["You are new to the franchise", "You want a standalone story", "You dislike large-scale comic-book action"],
    contentNotes: ["fantasy violence", "death", "war-scale destruction"],
    similarSlugs: ["avengers-doomsday", "spider-man-brand-new-day", "the-dark-knight"],
  },
  "jurassic-park": {
    recommendation: "essential",
    mood: ["wondrous", "tense", "adventurous", "inventive"],
    intensity: "high",
    timeCommitment: "One accessible classic adventure",
    rewatchValue: "high",
    watchIf: ["You want creature spectacle with genuine suspense", "You enjoy adventure films that balance awe and danger", "You are introducing someone to classic blockbusters"],
    skipIf: ["You strongly dislike dinosaur peril", "You want quiet realism", "You are sensitive to child endangerment scenes"],
    contentNotes: ["creature violence", "child peril", "death"],
    similarSlugs: ["mad-max-fury-road", "the-odyssey", "avatar"],
  },
  "avengers-doomsday": {
    recommendation: "fans-only",
    mood: ["massive", "franchise-heavy", "urgent", "crowd-pleasing"],
    intensity: "high",
    timeCommitment: "A major theatrical event requiring franchise context",
    rewatchValue: "medium",
    watchIf: ["You already follow the Marvel cinematic storyline", "You want a holiday-scale ensemble event", "You enjoy spectacle built around returning characters"],
    skipIf: ["You want a standalone entry point", "You are tired of multiverse stakes", "You prefer smaller or self-contained films"],
    contentNotes: ["fantasy violence", "large-scale destruction", "character peril"],
    similarSlugs: ["avengers-endgame", "spider-man-brand-new-day", "dune-part-three"],
  },
  "dune-part-three": {
    recommendation: "essential",
    mood: ["grave", "political", "epic", "consequential"],
    intensity: "very high",
    timeCommitment: "Trilogy-level commitment",
    rewatchValue: "medium",
    watchIf: ["You have watched the first two Dune films", "You want consequences rather than simple victory", "You are invested in the politics of prophecy and empire"],
    skipIf: ["You are new to Dune", "You want a clean heroic ending", "You dislike dense mythological politics"],
    contentNotes: ["war violence", "religious fanaticism", "political executions"],
    similarSlugs: ["dune", "dune-part-two", "the-odyssey"],
  },
  "spider-man-brand-new-day": {
    recommendation: "conditional",
    mood: ["energetic", "emotional", "comic-book", "reset-driven"],
    intensity: "moderate",
    timeCommitment: "One superhero sequel with franchise context",
    rewatchValue: "medium",
    watchIf: ["You enjoy character-centered Spider-Man stories", "You are curious about the franchise reset", "You want accessible superhero spectacle"],
    skipIf: ["You are fatigued by multiverse plotting", "You want a fully standalone film", "You dislike franchise-dependent emotional stakes"],
    contentNotes: ["fantasy violence", "identity loss", "family peril"],
    similarSlugs: ["spider-man-across-the-spider-verse", "avengers-doomsday", "the-dark-knight"],
    versionNote: "The December 2026 extended theatrical edition is aimed at returning fans. First-time viewers can treat the standard version as the cleaner entry point unless the added material is the specific attraction.",
  },
  inception: {
    "recommendation": "essential",
    "mood": [
      "cerebral",
      "propulsive",
      "dreamlike",
      "tense"
    ],
    "intensity": "high",
    "timeCommitment": "One dense 148-minute film",
    "rewatchValue": "high",
    "watchIf": [
      "You enjoy puzzle-box science fiction",
      "You want action with layered structure",
      "You like endings that support argument rather than simple answers"
    ],
    "skipIf": [
      "You dislike exposition-heavy plotting",
      "You want emotionally direct storytelling",
      "You have no patience for dream-rules and ambiguous endings"
    ],
    "contentNotes": [
      "violence",
      "suicide themes",
      "intense peril",
      "grief"
    ],
    "similarSlugs": [
      "interstellar",
      "everything-everywhere-all-at-once",
      "the-dark-knight"
    ]
  },
  "the-prestige": {
    recommendation: "essential",
    mood: ["obsessive", "elegant", "tragic", "layered"],
    intensity: "moderate",
    timeCommitment: "One layered 130-minute film",
    rewatchValue: "high",
    watchIf: ["You enjoy puzzle films with emotional consequences", "You like Christopher Nolan's structural games", "You want a mystery that becomes richer on rewatch"],
    skipIf: ["You dislike nested timelines and withheld information", "You want warm or reassuring characters", "You prefer straightforward thrillers without science-fiction elements"],
    contentNotes: ["death by drowning", "suicide", "violence", "grief", "execution imagery"],
    similarSlugs: ["inception", "the-dark-knight", "everything-everywhere-all-at-once"],
  },
  "mission-impossible-the-final-reckoning": {
    "recommendation": "conditional",
    "mood": [
      "monumental",
      "tense",
      "self-mythologizing",
      "physical"
    ],
    "intensity": "very high",
    "timeCommitment": "One 169-minute finale; Dead Reckoning strongly recommended first",
    "rewatchValue": "medium",
    "watchIf": [
      "You have followed the modern Mission: Impossible films",
      "You value practical-looking large-scale stunt sequences",
      "You want closure for the Entity storyline"
    ],
    "skipIf": [
      "You have not seen Dead Reckoning",
      "You dislike heavy franchise exposition",
      "You are sensitive to heights, drowning, or submarine peril"
    ],
    "contentNotes": [
      "intense action violence",
      "submarine peril",
      "aerial danger",
      "nuclear-threat imagery"
    ],
    "similarSlugs": [
      "top-gun-maverick",
      "mad-max-fury-road",
      "the-dark-knight"
    ]
  },
};

export const seriesGuidance: Record<string, ViewingGuidance> = {
  "dune-prophecy": {
    recommendation: "fans-only",
    mood: ["political", "mysterious", "institutional", "cold"],
    intensity: "moderate",
    timeCommitment: "One short season",
    rewatchValue: "low",
    watchIf: ["You are invested in Bene Gesserit mythology", "You enjoy institutional power struggles", "You have already watched the Dune films"],
    skipIf: ["You are new to Dune", "You want Arrakis-scale spectacle", "You dislike prequel mythology"],
    contentNotes: ["violence", "political manipulation", "sexual situations"],
    similarSlugs: ["game-of-thrones", "dark", "the-last-of-us"],
  },
  "breaking-bad": {
    recommendation: "essential",
    mood: ["tense", "meticulous", "moral", "escalating"],
    intensity: "very high",
    timeCommitment: "Five seasons; substantial but focused",
    rewatchValue: "high",
    watchIf: ["You want precise escalation and character transformation", "You enjoy crime stories about rationalization", "You can commit to a complete five-season arc"],
    skipIf: ["You want light comfort viewing", "You dislike drug violence and moral darkness", "You prefer fast resolution"],
    contentNotes: ["drug trade", "violence", "domestic conflict", "terminal illness"],
    similarSlugs: ["better-call-saul", "the-wire", "the-sopranos"],
  },
  "the-sopranos": {
    recommendation: "essential",
    mood: ["psychological", "funny", "bleak", "domestic"],
    intensity: "high",
    timeCommitment: "Six long seasons",
    rewatchValue: "high",
    watchIf: ["You want character-driven crime drama", "You appreciate moral ambiguity and dark comedy", "You are interested in the roots of prestige television"],
    skipIf: ["You want fast plotting", "You dislike unsympathetic protagonists", "You need clear resolution"],
    contentNotes: ["violence", "sexual content", "domestic abuse", "depression"],
    similarSlugs: ["the-wire", "breaking-bad", "better-call-saul"],
  },
  "the-wire": {
    recommendation: "essential",
    mood: ["systemic", "patient", "political", "tragic"],
    intensity: "high",
    timeCommitment: "Five dense seasons",
    rewatchValue: "high",
    watchIf: ["You want crime television about institutions", "You are willing to be patient through a slow opening", "You value social detail over heroic plotting"],
    skipIf: ["You want a simple police procedural", "You prefer immediate narrative payoff", "You dislike large ensembles"],
    contentNotes: ["violence", "drug trade", "child endangerment", "institutional corruption"],
    similarSlugs: ["the-sopranos", "breaking-bad", "chernobyl"],
  },
  "game-of-thrones": {
    recommendation: "conditional",
    mood: ["epic", "political", "brutal", "sprawling"],
    intensity: "very high",
    timeCommitment: "Eight very long seasons",
    rewatchValue: "medium",
    watchIf: ["You want large-scale fantasy politics", "You can tolerate brutality and a divisive final stretch", "You enjoy ensemble mythology"],
    skipIf: ["You want consistent payoff across all seasons", "You dislike sexual violence and cruelty", "You prefer compact stories"],
    contentNotes: ["graphic violence", "sexual violence", "incest", "torture"],
    similarSlugs: ["dune-prophecy", "the-last-of-us", "dark"],
  },
  "better-call-saul": {
    recommendation: "essential",
    mood: ["patient", "tragic", "precise", "intimate"],
    intensity: "high",
    timeCommitment: "Six seasons; slow-burn commitment",
    rewatchValue: "high",
    watchIf: ["You liked Breaking Bad", "You value slow-burn character tragedy", "You enjoy legal maneuvering and moral compromise"],
    skipIf: ["You want constant action", "You dislike prequels", "You have no patience for quiet episodes"],
    contentNotes: ["violence", "drug trade", "psychological distress"],
    similarSlugs: ["breaking-bad", "the-sopranos", "the-wire"],
  },
  chernobyl: {
    recommendation: "essential",
    mood: ["terrifying", "precise", "humane", "institutional"],
    intensity: "very high",
    timeCommitment: "One concise limited series",
    rewatchValue: "medium",
    watchIf: ["You want a complete story in five episodes", "You appreciate historical disaster drama", "You can handle disturbing realism"],
    skipIf: ["You are sensitive to radiation injuries and death", "You want light viewing", "You prefer fiction detached from real events"],
    contentNotes: ["radiation injuries", "death", "animal death", "state repression"],
    similarSlugs: ["the-wire", "the-pitt", "dark"],
  },
  "the-office-us": {
    recommendation: "recommended",
    mood: ["comforting", "awkward", "warm", "episodic"],
    intensity: "low",
    timeCommitment: "Nine seasons; easy to sample",
    rewatchValue: "high",
    watchIf: ["You want rewatchable workplace comedy", "You enjoy awkward character humor", "You need something episodic and familiar"],
    skipIf: ["You dislike cringe comedy", "You want continuous serialized plotting", "You expect consistent quality across nine seasons"],
    contentNotes: ["workplace harassment humor", "sexual references", "occasional crude jokes"],
    similarSlugs: ["rivals", "widows-bay", "the-pitt"],
  },
  dark: {
    recommendation: "recommended",
    mood: ["intricate", "brooding", "philosophical", "atmospheric"],
    intensity: "high",
    timeCommitment: "Three concentrated seasons",
    rewatchValue: "medium",
    watchIf: ["You enjoy complex time-travel plotting", "You like atmospheric European genre television", "You are willing to track families and timelines closely"],
    skipIf: ["You want casual viewing", "You dislike puzzle-box narratives", "You prefer emotionally direct storytelling"],
    contentNotes: ["missing children", "death", "incestuous time paradoxes", "suicide"],
    similarSlugs: ["stranger-things", "the-last-of-us", "dune-prophecy"],
  },
  "stranger-things": {
    recommendation: "recommended",
    mood: ["nostalgic", "accessible", "adventurous", "creature-driven"],
    intensity: "moderate",
    timeCommitment: "Five seasons with broad appeal",
    rewatchValue: "medium",
    watchIf: ["You want accessible supernatural adventure", "You enjoy ensemble friendship stories", "You are watching with teens or mixed-age viewers"],
    skipIf: ["You dislike nostalgia styling", "You want severe realism", "You are tired of long streaming episodes"],
    contentNotes: ["creature violence", "child peril", "body horror"],
    similarSlugs: ["dark", "the-last-of-us", "widows-bay"],
  },
  "the-last-of-us": {
    recommendation: "recommended",
    mood: ["brutal", "intimate", "grieving", "survivalist"],
    intensity: "very high",
    timeCommitment: "Two intense seasons and counting",
    rewatchValue: "medium",
    watchIf: ["You want survival drama with emotional specificity", "You appreciate strong episodic storytelling", "You can handle violence and bleakness"],
    skipIf: ["You dislike post-apocalyptic violence", "You want optimistic adventure", "You are sensitive to child peril and grief"],
    contentNotes: ["violence", "infected body horror", "child peril", "death"],
    similarSlugs: ["dark", "stranger-things", "chernobyl"],
  },
  "widows-bay": {
    recommendation: "essential",
    mood: ["strange", "funny", "coastal", "eerie"],
    intensity: "moderate",
    timeCommitment: "One ten-episode season",
    rewatchValue: "high",
    watchIf: ["You want horror-comedy with genuine atmosphere", "You like small-town mysteries", "You enjoy character-driven weirdness"],
    skipIf: ["You want straightforward horror", "You dislike tonal blending", "You prefer urban settings"],
    contentNotes: ["supernatural peril", "death", "comic vulgarity"],
    similarSlugs: ["stranger-things", "the-office-us", "rivals"],
  },
  "the-pitt": {
    recommendation: "essential",
    mood: ["urgent", "procedural", "humane", "exhausting"],
    intensity: "very high",
    timeCommitment: "Two real-time seasons",
    rewatchValue: "medium",
    watchIf: ["You want a rigorous workplace drama", "You appreciate real-time tension", "You are interested in healthcare labor and burnout"],
    skipIf: ["You find medical emergencies distressing", "You want escapist television", "You dislike relentless pacing"],
    contentNotes: ["medical trauma", "death", "workplace stress", "violence"],
    similarSlugs: ["chernobyl", "the-wire", "industry"],
  },
  industry: {
    recommendation: "recommended",
    mood: ["cutthroat", "fast", "intoxicating", "cynical"],
    intensity: "high",
    timeCommitment: "Four serialized seasons",
    rewatchValue: "medium",
    watchIf: ["You enjoy workplace power games", "You like fast, cruel dialogue", "You are interested in finance as behavior rather than exposition"],
    skipIf: ["You want sympathetic characters", "You dislike explicit content", "You find finance-world cynicism alienating"],
    contentNotes: ["sexual content", "drug use", "workplace abuse", "self-harm references"],
    similarSlugs: ["the-pitt", "the-sopranos", "rivals"],
  },
  rivals: {
    recommendation: "recommended",
    mood: ["glamorous", "ribald", "soapy", "competitive"],
    intensity: "moderate",
    timeCommitment: "Two lively seasons",
    rewatchValue: "medium",
    watchIf: ["You want glossy adult melodrama", "You enjoy media-world rivalry", "You like comedy mixed with sex, class, and power"],
    skipIf: ["You want restrained realism", "You dislike explicit sexual content", "You prefer crime or action plotting"],
    contentNotes: ["sexual content", "infidelity", "strong language", "adult humor"],
    similarSlugs: ["industry", "the-office-us", "widows-bay"],
  },
};

export type DecisionConfidence = "high-confidence" | "taste-dependent" | "commitment-risk" | "fan-service-first";

export const decisionConfidenceLabels: Record<DecisionConfidence, string> = {
  "high-confidence": "High confidence",
  "taste-dependent": "Taste-dependent",
  "commitment-risk": "Commitment risk",
  "fan-service-first": "Fan-service first",
};

export function getDecisionConfidence(guidance: ViewingGuidance): { label: string; explanation: string } {
  if (guidance.recommendation === "fans-only") {
    return { label: decisionConfidenceLabels["fan-service-first"], explanation: "Most valuable if you already care about the franchise, characters, or mythology." };
  }
  if (guidance.recommendation === "conditional" || guidance.intensity === "very high") {
    return { label: decisionConfidenceLabels["taste-dependent"], explanation: "Strong for the right viewer, but tone, intensity, or franchise dependence can change the experience sharply." };
  }
  if (/season|trilogy|three hours|long|commitment|episodes/i.test(guidance.timeCommitment)) {
    return { label: decisionConfidenceLabels["commitment-risk"], explanation: "The payoff can be real, but the time cost or required attention should be accepted before starting." };
  }
  return { label: decisionConfidenceLabels["high-confidence"], explanation: "The recommendation is comparatively broad, legible, and less dependent on niche taste or homework." };
}

export type AbandonmentRisk = "low" | "medium" | "high";

export interface SeriesCommitment {
  risk: AbandonmentRisk;
  label: string;
  note: string;
}

export const seriesCommitment: Record<string, SeriesCommitment> = {
  "dune-prophecy": { risk: "medium", label: "Medium abandonment risk", note: "Only one season is currently available, and the show is most rewarding for viewers already invested in Dune mythology." },
  "breaking-bad": { risk: "low", label: "Low abandonment risk", note: "A complete five-season structure with controlled escalation and a finale that resolves the central moral arc." },
  "the-sopranos": { risk: "low", label: "Low abandonment risk", note: "Long but complete. The famously ambiguous ending is intentional rather than a cancellation or unresolved production failure." },
  "the-wire": { risk: "medium", label: "Medium abandonment risk", note: "The opening is deliberately slow and institutionally dense, but viewers who persist receive a complete five-season payoff." },
  "game-of-thrones": { risk: "high", label: "High abandonment risk", note: "The scale is enormous, but the final-season reputation and accelerated resolution materially affect the commitment decision." },
  "better-call-saul": { risk: "low", label: "Low abandonment risk", note: "A complete six-season tragedy with unusual patience and a carefully considered ending." },
  chernobyl: { risk: "low", label: "Low abandonment risk", note: "A focused limited series with a defined ending and no open-ended continuation burden." },
  "the-office-us": { risk: "medium", label: "Medium abandonment risk", note: "Very long and uneven in later seasons, but episodic viewing makes partial commitment legitimate." },
  dark: { risk: "low", label: "Low abandonment risk", note: "Three complete seasons with a deliberate causal loop and a planned ending." },
  "stranger-things": { risk: "medium", label: "Medium abandonment risk", note: "Still ongoing with long gaps and increasing scale; commitment depends partly on tolerance for waiting." },
  "the-last-of-us": { risk: "medium", label: "Medium abandonment risk", note: "Ongoing and emotionally intense. The long-term endpoint is not yet visible even though the current seasons are strong." },
  "widows-bay": { risk: "low", label: "Low abandonment risk", note: "A short atmospheric first season makes the initial commitment easy to test." },
  "the-pitt": { risk: "medium", label: "Medium abandonment risk", note: "Ongoing, intense, and procedurally demanding, though the episode engine is consistent." },
  industry: { risk: "medium", label: "Medium abandonment risk", note: "Ongoing serialized workplace drama with abrasive characters and a tone that can become tiring if it does not fit." },
  rivals: { risk: "medium", label: "Medium abandonment risk", note: "Ongoing glossy melodrama; enjoyable in doses, but the tone is specific enough that viewers should sample before committing." },
};

export function getSeriesCommitment(slug: string) {
  return seriesCommitment[slug];
}

export type WatchOrderComplexity = "standalone" | "prior-entry-recommended" | "franchise-context-helpful" | "homework-required";

export const watchOrderComplexityLabels: Record<WatchOrderComplexity, string> = {
  standalone: "Standalone friendly",
  "prior-entry-recommended": "Prior entry recommended",
  "franchise-context-helpful": "Franchise context helpful",
  "homework-required": "Homework required",
};

export const movieWatchOrderComplexity: Record<string, { level: WatchOrderComplexity; note: string }> = {
  dune: { level: "standalone", note: "The correct first entry in the Dune film sequence." },
  "dune-part-two": { level: "homework-required", note: "Watch the 2021 Dune first; the plot and emotional stakes depend directly on it." },
  "dune-part-three": { level: "homework-required", note: "Requires both earlier Dune films for the political and emotional consequences to land." },
  "spider-man-across-the-spider-verse": { level: "prior-entry-recommended", note: "Best after Into the Spider-Verse, though the visual storytelling is accessible enough to sample independently." },
  "spider-man-brand-new-day": { level: "franchise-context-helpful", note: "Marvel continuity helps, especially around the reset premise and returning emotional stakes." },
  "avengers-endgame": { level: "homework-required", note: "A culmination film that depends on years of Marvel character and storyline investment." },
  "avengers-doomsday": { level: "homework-required", note: "Positioned as a major ensemble continuation rather than a clean standalone entry point." },
  "the-batman": { level: "standalone", note: "A fresh Batman continuity that does not require earlier Batman films." },
  "the-dark-knight": { level: "prior-entry-recommended", note: "Accessible on its own, though Batman Begins adds useful character and continuity context." },
  "top-gun-maverick": { level: "prior-entry-recommended", note: "Works independently, but the original Top Gun deepens the legacy emotional stakes." },
  "mad-max-fury-road": { level: "standalone", note: "Designed to communicate its world through action; earlier Mad Max knowledge is optional." },
  "jurassic-park": { level: "standalone", note: "The correct entry point and a complete film in itself." },
  inception: { level: "standalone", note: "A self-contained film; no prior Nolan or franchise viewing is required." },
  "the-prestige": { level: "standalone", note: "A self-contained film; no other Nolan viewing is required, though familiarity with his later puzzle films sharpens the comparison." },
  "mission-impossible-the-final-reckoning": { level: "homework-required", note: "Directly continues Dead Reckoning; Rogue Nation and Fallout add important character and continuity context." },
};

export function getMovieWatchOrderComplexity(slug: string) {
  return movieWatchOrderComplexity[slug] ?? { level: "standalone" as const, note: "No prior viewing is required for the core experience." };
}

export function getMovieGuidance(slug: string) {
  return movieGuidance[slug];
}

export function getSeriesGuidance(slug: string) {
  return seriesGuidance[slug];
}
