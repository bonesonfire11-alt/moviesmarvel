import fs from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);

function loadTsModule(path) {
  const source = fs.readFileSync(path, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const exports = {};
  const moduleShim = { exports };
  new Function("exports", "require", "module", output)(exports, require, moduleShim);
  return exports;
}

const { articles } = loadTsModule("data/articles.ts");
const { movies } = loadTsModule("data/movies.ts");
const { series } = loadTsModule("data/series.ts");
const { genres } = loadTsModule("data/genres.ts");
const { releaseRadar } = loadTsModule("data/release-radar.ts");
const { releaseCoveragePlans, coverageWorkflow, coverageStageOffsets } = loadTsModule("data/content-calendar.ts");
const { franchises } = loadTsModule("data/franchises.ts");
const { authors } = loadTsModule("data/authors.ts");
const { movieGuidance, seriesGuidance } = loadTsModule("data/viewing-guidance.ts");

const errors = [];
const warnings = [];
const genreSlugs = new Set(genres.map((genre) => genre.slug));
const movieSlugs = new Set(movies.map((movie) => movie.slug));
const seriesSlugs = new Set(series.map((item) => item.slug));
const authorSlugs = new Set(authors.map((author) => author.slug));
const articleSlugSet = new Set(articles.map((article) => article.slug));

function error(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function words(text) {
  return String(text).trim().split(/\s+/).filter(Boolean).length;
}

function articleText(article) {
  return [
    article.title,
    article.excerpt,
    article.bottomLine,
    ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]),
    ...article.faq.flatMap((item) => [item.q, item.a]),
  ].join(" ");
}

function checkUnique(items, label) {
  const seen = new Map();
  for (const item of items) {
    if (seen.has(item.slug)) error(`${label}: duplicate slug '${item.slug}'`);
    seen.set(item.slug, true);
  }
}

function checkPalette(owner, palette) {
  if (!Array.isArray(palette) || palette.length !== 3 || palette.some((color) => !/^#[0-9a-f]{6}$/i.test(color))) {
    error(`${owner}: palette must contain exactly three lowercase or uppercase hex colors`);
  }
}

const bannedPhrases = [
  "delve into",
  "game-changer",
  "game changer",
  "in today's fast-paced world",
  "something for everyone",
  "buckle up",
  "look no further",
  "hidden gem",
  "must-watch masterpiece",
  "elevate your",
  "unlock the",
  "rich tapestry",
];

checkUnique(articles, "articles");
checkUnique(movies, "movies");
checkUnique(series, "series");
checkUnique(genres, "genres");
checkUnique(releaseRadar, "release radar");
checkUnique(franchises, "franchises");
checkUnique(authors, "authors");

for (const author of authors) {
  const label = `author '${author.slug}'`;
  if (!author.name || !author.role || !author.bio || !author.initials || !author.credentials) error(`${label}: incomplete byline metadata`);
  if (author.kind !== "desk" && author.kind !== "person") error(`${label}: kind must be 'desk' or 'person'`);
  if (!Array.isArray(author.beats) || author.beats.length < 2) error(`${label}: expected at least two coverage beats`);
  if (author.kind === "desk" && !author.disclosure) error(`${label}: collective desk bylines require a transparency disclosure`);
}

for (const genre of genres) {
  if (!genre.name || !genre.description || !/^#[0-9a-f]{6}$/i.test(genre.color)) error(`genre '${genre.slug}': incomplete genre metadata`);
}

for (const movie of movies) {
  const label = `movie '${movie.slug}'`;
  if (!movie.title || !movie.director || !movie.logline || !movie.synopsis || !movie.whyWatch || !movie.verdict) error(`${label}: missing required editorial text`);
  if (!Number.isInteger(movie.year) || movie.year < 1888 || movie.year > 2100) error(`${label}: invalid year`);
  if (!Number.isFinite(movie.runtimeMinutes) || movie.runtimeMinutes < 20) error(`${label}: invalid runtime`);
  if (!Array.isArray(movie.cast) || movie.cast.length < 3) error(`${label}: expected at least three principal cast entries`);
  if (!Array.isArray(movie.genres) || !movie.genres.length) error(`${label}: missing genres`);
  for (const genre of movie.genres ?? []) if (!genreSlugs.has(genre)) error(`${label}: unknown genre '${genre}'`);
  if (movie.editorialScore < 0 || movie.editorialScore > 10) error(`${label}: editorial score outside 0-10`);
  if (words(`${movie.synopsis} ${movie.whyWatch} ${movie.verdict}`) < 65) warn(`${label}: entity editorial text is thin`);
  checkPalette(label, movie.palette);
}

for (const item of series) {
  const label = `series '${item.slug}'`;
  if (!item.title || !item.creator || !item.network || !item.logline || !item.synopsis || !item.whyWatch || !item.verdict) error(`${label}: missing required editorial text`);
  if (!Number.isInteger(item.startYear) || item.startYear < 1940 || item.startYear > 2100) error(`${label}: invalid start year`);
  if (item.endYear && item.endYear < item.startYear) error(`${label}: end year precedes start year`);
  if (!Number.isInteger(item.seasons) || item.seasons < 1) error(`${label}: invalid season count`);
  if (item.episodes !== undefined && (!Number.isInteger(item.episodes) || item.episodes < item.seasons)) error(`${label}: invalid episode count`);
  if (!Array.isArray(item.cast) || item.cast.length < 3) error(`${label}: expected at least three principal cast entries`);
  for (const genre of item.genres ?? []) if (!genreSlugs.has(genre)) error(`${label}: unknown genre '${genre}'`);
  if (item.editorialScore < 0 || item.editorialScore > 10) error(`${label}: editorial score outside 0-10`);
  if (words(`${item.synopsis} ${item.whyWatch} ${item.verdict}`) < 65) warn(`${label}: entity editorial text is thin`);
  checkPalette(label, item.palette);
  if (item.deepDive) {
    const dw = item.deepDive.reduce((n, sec) => n + words(sec.paragraphs.join(" ")), 0);
    if (!Array.isArray(item.deepDive) || item.deepDive.length < 2) error(`${label}: deepDive needs at least two sections`);
    else if (dw < 250) warn(`${label}: deepDive is thin (${dw} words)`);
  }
}

const paragraphOwners = new Map();
for (const article of articles) {
  for (const section of article.sections) {
    for (const paragraph of section.paragraphs) {
      const normalized = paragraph.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
      if (!paragraphOwners.has(normalized)) paragraphOwners.set(normalized, []);
      paragraphOwners.get(normalized).push(article.slug);
    }
  }
}

for (const article of articles) {
  const label = `article '${article.slug}'`;
  if (!article.title || !article.excerpt || !article.bottomLine) error(`${label}: missing title, excerpt, or bottom line`);
  if (!authorSlugs.has(article.author)) error(`${label}: unknown byline '${article.author}'`);
  if (!genreSlugs.has(article.primaryGenre)) error(`${label}: unknown primary genre '${article.primaryGenre}'`);
  if (Number.isNaN(Date.parse(article.publishedAt))) error(`${label}: invalid publication date`);
  if (article.updatedAt && Number.isNaN(Date.parse(article.updatedAt))) error(`${label}: invalid updated date`);
  if (!Number.isNaN(Date.parse(article.publishedAt)) && Date.parse(article.publishedAt) > Date.now()) error(`${label}: publication date is in the future`);
  if (article.updatedAt && !Number.isNaN(Date.parse(article.updatedAt))) {
    if (Date.parse(article.updatedAt) > Date.now()) error(`${label}: updated date is in the future`);
    if (!Number.isNaN(Date.parse(article.publishedAt)) && Date.parse(article.updatedAt) < Date.parse(article.publishedAt)) error(`${label}: updated date precedes publication date`);
  }
  if (!Array.isArray(article.sections) || article.sections.length < 4) error(`${label}: expected at least four sections`);
  if (!Array.isArray(article.faq) || article.faq.length < 3) error(`${label}: expected at least three FAQ entries`);
  if (!Array.isArray(article.movieSlugs)) error(`${label}: movieSlugs must be an array`);
  for (const slug of article.movieSlugs ?? []) if (!movieSlugs.has(slug)) error(`${label}: unknown movie slug '${slug}'`);
  for (const slug of article.seriesSlugs ?? []) if (!seriesSlugs.has(slug)) error(`${label}: unknown series slug '${slug}'`);
  if (article.type === "review") {
    if (typeof article.rating !== "number" || article.rating < 0 || article.rating > 10) error(`${label}: review requires a 0-10 rating`);
    if (!article.pros?.length || !article.cons?.length) error(`${label}: review requires pros and cons`);
    if (!article.takeaways?.length) error(`${label}: review requires key takeaways`);
    if (!article.movieSlugs.length && !(article.seriesSlugs ?? []).length) error(`${label}: review is not attached to a movie or series entity`);
  }
  const totalWords = words(articleText(article));
  const targetWords = { review: 750, explainer: 700, roundup: 850, guide: 750 }[article.type] ?? 750;
  if (totalWords < 700) error(`${label}: only ${totalWords} words; minimum is 700`);
  if (totalWords < targetWords) warn(`${label}: ${totalWords} words; target for ${article.type} articles is ${targetWords}+`);
  if (article.title.length > 72) warn(`${label}: title is ${article.title.length} characters; consider keeping it under 72`);
  if (article.excerpt.length < 90 || article.excerpt.length > 180) warn(`${label}: excerpt is ${article.excerpt.length} characters; target is roughly 90-180`);
  const lowerText = articleText(article).toLowerCase();
  for (const phrase of bannedPhrases) {
    if (lowerText.includes(phrase)) error(`${label}: contains clichéd or low-quality phrase '${phrase}'`);
  }
}

for (const [paragraph, owners] of paragraphOwners) {
  const distinct = [...new Set(owners)];
  if (distinct.length > 1 && paragraph.split(/\s+/).length > 12) {
    error(`duplicate paragraph shared by articles: ${distinct.join(", ")}`);
  }
}

for (const franchise of franchises) {
  const label = `franchise '${franchise.slug}'`;
  if (!franchise.name || !franchise.description || !franchise.updatedAt) error(`${label}: missing required franchise metadata`);
  if (Number.isNaN(Date.parse(franchise.updatedAt))) error(`${label}: invalid updatedAt date`);
  if (!Array.isArray(franchise.sections) || franchise.sections.length < 4) error(`${label}: expected at least four editorial sections`);
  if (!Array.isArray(franchise.faq) || franchise.faq.length < 3) error(`${label}: expected at least three FAQ entries`);
  if (!Array.isArray(franchise.watchOrder) || franchise.watchOrder.length < 2) error(`${label}: expected at least two watch-order entries`);
  for (const slug of franchise.movieSlugs ?? []) if (!movieSlugs.has(slug)) error(`${label}: unknown movie slug '${slug}'`);
  for (const slug of franchise.seriesSlugs ?? []) if (!seriesSlugs.has(slug)) error(`${label}: unknown series slug '${slug}'`);
  for (const slug of franchise.articleSlugs ?? []) if (!articles.some((article) => article.slug === slug)) error(`${label}: unknown article slug '${slug}'`);
  for (const item of franchise.watchOrder ?? []) {
    if (!item.title || !item.note || !item.importance) error(`${label}: incomplete watch-order item '${item.title ?? "untitled"}'`);
    if (item.href?.startsWith("/movies/") && !movieSlugs.has(item.href.replace("/movies/", ""))) error(`${label}: watch-order movie link target does not exist`);
    if (item.href?.startsWith("/series/") && !seriesSlugs.has(item.href.replace("/series/", ""))) error(`${label}: watch-order series link target does not exist`);
  }
  checkPalette(label, franchise.palette);
  const franchiseWords = words(franchise.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]).join(" "));
  if (franchiseWords < 700) warn(`${label}: franchise editorial copy is ${franchiseWords} words; target is 700+`);
}

const utcToday = new Date().toISOString().slice(0, 10);
for (const item of releaseRadar) {
  const label = `release radar '${item.slug}'`;
  if (!item.title || !item.dateLabel || !item.note || !item.format) error(`${label}: incomplete release metadata`);
  if (Number.isNaN(Date.parse(item.sortDate))) error(`${label}: invalid sortDate '${item.sortDate}'`);
  if (!item.verification) {
    error(`${label}: missing release verification metadata`);
  } else {
    if (!["confirmed", "unverified", "rumored", "delayed"].includes(item.verification.state)) error(`${label}: invalid verification state '${item.verification.state}'`);
    if (!item.verification.sourceName || !item.verification.sourceUrl) error(`${label}: verification requires sourceName and sourceUrl`);
    if (item.verification.sourceUrl && !/^https:\/\//i.test(item.verification.sourceUrl)) error(`${label}: verification sourceUrl must use HTTPS`);
    if (Number.isNaN(Date.parse(item.verification.lastCheckedAt))) error(`${label}: invalid verification lastCheckedAt date`);
    if (!Number.isNaN(Date.parse(item.verification.lastCheckedAt)) && item.verification.lastCheckedAt > utcToday) error(`${label}: verification lastCheckedAt is in the future`);
  }
  if (!Number.isNaN(Date.parse(item.sortDate))) {
    if (item.status === "coming-soon" && item.sortDate <= utcToday) error(`${label}: marked coming-soon even though sortDate is today or in the past`);
    if (item.status === "out-now" && item.sortDate > utcToday) error(`${label}: marked out-now before its sortDate`);
  }
  if (item.verification?.state !== "confirmed" && item.status === "out-now") error(`${label}: out-now releases require confirmed verification`);
  if (item.href?.startsWith("/movies/") && !movieSlugs.has(item.href.replace("/movies/", ""))) error(`${label}: movie link target does not exist`);
  if (item.href?.startsWith("/series/") && !seriesSlugs.has(item.href.replace("/series/", ""))) error(`${label}: series link target does not exist`);
  checkPalette(label, item.palette);
  if (item.deepDive) {
    const dw = item.deepDive.reduce((n, sec) => n + words(sec.paragraphs.join(" ")), 0);
    if (!Array.isArray(item.deepDive) || item.deepDive.length < 2) error(`${label}: deepDive needs at least two sections`);
    else if (dw < 250) warn(`${label}: deepDive is thin (${dw} words)`);
  }
}

const validCoverageStages = new Set(["pre-release", "release-day", "spoiler-window", "follow-up", "evergreen-update"]);
const workflowStageSet = new Set();
for (const step of coverageWorkflow) {
  const label = `coverage workflow '${step.stage}'`;
  if (!validCoverageStages.has(step.stage)) error(`${label}: invalid stage key`);
  if (workflowStageSet.has(step.stage)) error(`${label}: duplicate workflow stage`);
  workflowStageSet.add(step.stage);
  if (!Number.isInteger(step.offsetDays)) error(`${label}: offsetDays must be an integer`);
  if (coverageStageOffsets[step.stage] !== step.offsetDays) error(`${label}: coverageStageOffsets does not match workflow offset`);
  if (!step.label || !step.output || !step.purpose) error(`${label}: incomplete workflow metadata`);
  if (!Array.isArray(step.requirements) || step.requirements.length < 2) error(`${label}: expected at least two editorial requirements`);
}
for (const stage of validCoverageStages) if (!workflowStageSet.has(stage)) error(`coverage workflow missing stage '${stage}'`);

function coverageTargetDate(sortDate, offsetDays) {
  const date = new Date(`${sortDate}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return undefined;
  date.setUTCDate(date.getUTCDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

const releaseBySlug = new Map(releaseRadar.map((item) => [item.slug, item]));
const plannedReleases = new Set();
for (const plan of releaseCoveragePlans) {
  const label = `coverage plan '${plan.releaseSlug}'`;
  if (plannedReleases.has(plan.releaseSlug)) error(`${label}: duplicate release coverage plan`);
  plannedReleases.add(plan.releaseSlug);
  const release = releaseBySlug.get(plan.releaseSlug);
  if (!release) error(`${label}: unknown release-radar slug`);
  if (!["high", "medium", "low"].includes(plan.priority)) error(`${label}: invalid priority '${plan.priority}'`);
  if (!plan.audience || plan.audience.length < 35) error(`${label}: audience description is missing or too thin`);
  if (!Array.isArray(plan.tasks) || !plan.tasks.length) {
    error(`${label}: expected at least one coverage task`);
    continue;
  }
  const seenStages = new Set();
  for (const task of plan.tasks) {
    const taskLabel = `${label} ${task.stage} task`;
    if (!validCoverageStages.has(task.stage)) error(`${taskLabel}: invalid stage key`);
    if (seenStages.has(task.stage)) error(`${taskLabel}: duplicate stage`);
    seenStages.add(task.stage);
    if (!["planned", "published", "not-needed"].includes(task.status)) error(`${taskLabel}: invalid status '${task.status}'`);
    if (!task.workingTitle || task.workingTitle.length < 12) error(`${taskLabel}: missing or thin working title`);
    if (task.articleSlug && !articleSlugSet.has(task.articleSlug)) error(`${taskLabel}: unknown article slug '${task.articleSlug}'`);
    if (task.status === "published" && !task.articleSlug) error(`${taskLabel}: published tasks require articleSlug`);
    if (task.status !== "published" && task.articleSlug) error(`${taskLabel}: unpublished tasks must not claim an articleSlug`);
    if (task.status === "planned" && release && !Number.isNaN(Date.parse(release.sortDate))) {
      const target = coverageTargetDate(release.sortDate, coverageStageOffsets[task.stage]);
      if (target) {
        const ageDays = Math.floor((Date.parse(`${utcToday}T00:00:00.000Z`) - Date.parse(`${target}T00:00:00.000Z`)) / 86400000);
        if (ageDays > 21) warn(`${taskLabel}: planned target date '${target}' is ${ageDays} days old; update status or recommit the coverage decision`);
      }
    }
  }
}

function checkGuidance(owner, guidance, validSlugs) {
  if (!guidance) {
    error(`${owner}: missing decision-first viewing guidance`);
    return;
  }
  if (!guidance.recommendation || !guidance.intensity || !guidance.timeCommitment || !guidance.rewatchValue) error(`${owner}: incomplete guidance metadata`);
  if (!Array.isArray(guidance.mood) || guidance.mood.length < 2) error(`${owner}: expected at least two mood descriptors`);
  if (!Array.isArray(guidance.watchIf) || guidance.watchIf.length < 2) error(`${owner}: expected at least two watch-if reasons`);
  if (!Array.isArray(guidance.skipIf) || guidance.skipIf.length < 2) error(`${owner}: expected at least two skip-if reasons`);
  if (!Array.isArray(guidance.contentNotes) || !guidance.contentNotes.length) error(`${owner}: expected content notes`);
  if (!Array.isArray(guidance.similarSlugs) || guidance.similarSlugs.length < 2) error(`${owner}: expected at least two similar titles`);
  for (const slug of guidance.similarSlugs ?? []) if (!validSlugs.has(slug)) error(`${owner}: unknown similar title '${slug}'`);
}

for (const movie of movies) checkGuidance(`movie '${movie.slug}' guidance`, movieGuidance[movie.slug], movieSlugs);
for (const item of series) checkGuidance(`series '${item.slug}' guidance`, seriesGuidance[item.slug], seriesSlugs);
for (const slug of Object.keys(movieGuidance)) if (!movieSlugs.has(slug)) error(`viewing guidance references unknown movie '${slug}'`);
for (const slug of Object.keys(seriesGuidance)) if (!seriesSlugs.has(slug)) error(`viewing guidance references unknown series '${slug}'`);

for (const message of errors) console.error(`ERROR  ${message}`);
for (const message of warnings) console.warn(`WARN   ${message}`);
console.log(`Validated ${articles.length} articles, ${movies.length} movies, ${series.length} series, ${genres.length} genres, ${franchises.length} franchises, ${authors.length} bylines, ${releaseRadar.length} release-radar items, and ${releaseCoveragePlans.length} release coverage plans.`);
console.log(`${errors.length} error(s), ${warnings.length} warning(s).`);

if (errors.length) process.exit(1);
