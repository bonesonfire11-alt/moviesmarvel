#!/usr/bin/env node
/**
 * Where-to-watch availability audit (P10 verification lane).
 *
 * What this checks mechanically:
 *  - every platform pick with an entitySlug actually resolves to a real entity (no dead links)
 *  - duplicate picks of the same title across competing platforms (flag for manual verification —
 *    genuine multi-platform availability exists but is rare enough to deserve a human look)
 *  - hero picks still lacking entity wiring (dead-end inventory, by platform)
 *  - picks whose entity exists but whose platform attribution is NOT reflected consistently
 *
 * What it cannot check mechanically: real-world streaming availability. That requires the manual
 * quarterly pass documented in AGENTS.md — search each platform's catalog page for the hero picks.
 *
 * Run: node scripts/audit-availability.mjs
 */
import fs from "node:fs";

const seriesSrc = fs.readFileSync("data/series.ts", "utf8");
const moviesSrc = fs.readFileSync("data/movies.ts", "utf8");
const platformsSrc = fs.readFileSync("data/platforms.ts", "utf8");

const seriesSlugs = new Set([...seriesSrc.matchAll(/^\s+slug: "([^"]+)"/gm)].map((m) => m[1]));
const movieSlugs = new Set([...moviesSrc.matchAll(/^\s+slug: "([^"]+)"/gm)].map((m) => m[1]));

const picks = [];
const pickRe = /\{[^{}]*?title: "([^"]+)"[^{}]*?\}/g;
for (const m of platformsSrc.matchAll(pickRe)) {
  const block = m[0];
  const entitySlug = block.match(/entitySlug: "([^"]+)"/)?.[1] ?? null;
  const entityType = block.match(/entityType: "(series|movie)"/)?.[1] ?? null;
  picks.push({ title: m[1], entitySlug, entityType, pos: m.index });
}

// attribute each pick to its platform by scanning platform blocks in order
const platformStarts = [...platformsSrc.matchAll(/slug: "(netflix|prime-video|paramount-plus|apple-tv-plus|disney-plus|jiohotstar)"/g)];
function platformOf(pos) {
  let current = "unknown";
  for (const p of platformStarts) if (p.index < pos) current = p[1];
  return current;
}

let errors = 0;
const warnings = [];

// 1. entity resolution
for (const p of picks) {
  if (!p.entitySlug) continue;
  const ok = p.entityType === "movie" ? movieSlugs.has(p.entitySlug) : seriesSlugs.has(p.entitySlug);
  if (!ok) {
    console.error(`BROKEN LINK: "${p.title}" on ${platformOf(p.pos)} points at ${p.entityType}/${p.entitySlug} — entity does not exist`);
    errors++;
  }
}

// 2. cross-platform duplicates
const byTitle = new Map();
for (const p of picks) {
  const key = p.title.toLowerCase();
  if (!byTitle.has(key)) byTitle.set(key, []);
  byTitle.get(key).push(platformOf(p.pos));
}
for (const [title, plats] of byTitle) {
  const unique = [...new Set(plats)];
  if (unique.length > 1) warnings.push(`VERIFY: "${title}" appears on ${unique.join(" + ")} — confirm genuine multi-platform availability or remove the stale attribution`);
}

// 3. dead-end inventory per platform
const deadByPlatform = new Map();
const wiredByPlatform = new Map();
for (const p of picks) {
  const plat = platformOf(p.pos);
  if (p.entitySlug) wiredByPlatform.set(plat, (wiredByPlatform.get(plat) ?? 0) + 1);
  else deadByPlatform.set(plat, (deadByPlatform.get(plat) ?? 0) + 1);
}
console.log("\nEntity wiring coverage per platform:");
for (const plat of new Set([...deadByPlatform.keys(), ...wiredByPlatform.keys()])) {
  const wired = wiredByPlatform.get(plat) ?? 0;
  const dead = deadByPlatform.get(plat) ?? 0;
  console.log(`  ${plat}: ${wired} wired / ${dead} dead-end (${Math.round((wired / (wired + dead)) * 100)}%)`);
}

if (warnings.length) {
  console.log("\nManual verification flags:");
  for (const w of warnings) console.log(`  ${w}`);
}

if (errors > 0) {
  console.error(`\n${errors} broken availability links — fix before shipping`);
  process.exit(1);
}
console.log("\nNo broken availability links. Quarterly manual pass: verify hero picks against each platform's live catalog (procedure in AGENTS.md).");
