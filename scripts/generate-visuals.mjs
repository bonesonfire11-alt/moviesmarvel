#!/usr/bin/env node
/**
 * Generates original cinematic editorial artwork for local movie/series entities.
 *
 * These are not posters, film stills, actor likenesses, or franchise logos. The
 * prompts deliberately request original atmospheric imagery only; the site then
 * overlays its own typographic editorial treatment. Images are generated once
 * and committed as local assets, so the production site remains zero-API.
 *
 * Usage:
 *   node scripts/generate-visuals.mjs
 *   node scripts/generate-visuals.mjs --force
 *   node scripts/generate-visuals.mjs --slug=dune-part-two
 */
import fs from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const IMG_DIR = "public/img/titles";
const MODEL = process.env.CF_IMAGE_MODEL || "@cf/black-forest-labs/flux-1-schnell";
const FORCE = process.argv.includes("--force");
const ONLY_SLUG = (process.argv.find((arg) => arg.startsWith("--slug=")) || "").split("=")[1] || null;

function loadEnv() {
  if (!fs.existsSync(".env.local")) return;
  for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2];
  }
}

function loadTsModule(path) {
  const source = fs.readFileSync(path, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  const moduleShim = { exports };
  new Function("exports", "require", "module", output)(exports, require, moduleShim);
  return exports;
}

loadEnv();
const { movies } = loadTsModule("data/movies.ts");
const { series } = loadTsModule("data/series.ts");
const { releaseRadar } = loadTsModule("data/release-radar.ts");

const genreVisuals = {
  "sci-fi": "vast otherworldly landscape, monumental scale, distant futuristic structures, atmospheric dust and dramatic sky",
  action: "kinetic cinematic atmosphere, smoke, practical lights, dramatic motion blur in the environment, high contrast composition",
  drama: "intimate cinematic interior, window light, emotional negative space, textured walls, restrained naturalistic color",
  thriller: "tense nocturnal interior or rain-soaked street, deep shadows, distant practical lights, unsettling atmosphere",
  crime: "moody urban night scene, colored light reflections on wet pavement, completely empty street or interrogation-room atmosphere, moral tension, no signage",
  comedy: "bright but cinematic everyday environment, playful color contrast, warm practical lighting, carefully composed chaos",
  animation: "painterly cinematic fantasy environment, expressive color, handcrafted texture, imaginative scale, no characters or creatures",
  superhero: "dramatic city skyline at night, storm light, high rooftop atmosphere, monumental scale, no people or costumed figures",
  horror: "ominous dark interior or landscape, fog, negative space, unsettling practical light, restrained cinematic dread",
  romance: "warm intimate cinematic setting, dusk light, emotional atmosphere, elegant composition, soft practical lights",
  mystery: "foggy cinematic location, clues implied through composition, moody window or street light, restrained tension",
  fantasy: "mythic landscape, ancient architecture, dramatic clouds, textured practical-light fantasy atmosphere",
};

const STYLE = "Original cinematic editorial key art, photorealistic but slightly painterly, dramatic practical lighting, premium magazine cover quality, wide 16:9 composition, center-weighted environment or object, atmospheric depth, clean darker negative space across the lower third for a title overlay. Environment and objects only: absolutely no people, faces, bodies, humanoid silhouettes, characters, creatures, or actor likenesses. Absolutely no readable text, letters, numbers, logos, posters, billboards, signs, copyrighted character designs, franchise iconography, costumes, or objects uniquely associated with an existing franchise. Do not imitate a specific film poster.";

const promptOverrides = {
  "top-gun-maverick": "Cinematic aviation atmosphere above clouds at golden hour, distant jets as tiny abstract silhouettes, vast sky, speed implied through cloud movement, mentoring and legacy mood, no cockpit detail",
  "breaking-bad": "Empty southwestern desert landscape at dusk under a green-amber storm sky, distant mesas, lonely roadside atmosphere, moral tension, cinematic restraint",
  "the-wire": "Empty American rowhouse street at dusk with wet pavement, distant port cranes, cold sodium light, institutional urban atmosphere, no readable signs",
  "ray-gunn-release": "Retro-futuristic noir metropolis at night, elevated railways, neon-colored fog, animated-film sense of wonder translated into cinematic realism, empty streets",
  "coyote-vs-acme-release": "Vast southwestern desert canyon at golden hour, empty highway disappearing into heat shimmer, absurd legal-comedy tension implied through scale and isolation",
  "i-play-rocky-release": "Empty old boxing gym at dawn, heavy bag hanging in dusty window light, worn wooden floor, blue-collar determination and sports-movie atmosphere",
  "cliff-booth-release": "Sun-faded Hollywood hillside road at dusk, vintage-car-era atmosphere, distant studio water tower as an abstract silhouette, dry golden light",
  "angry-birds-3-release": "Bright tropical island jungle canopy in stylized cinematic light, playful saturated color, wind-blown leaves, family-animation energy without characters",
  "emily-in-paris-season-6-release": "Parisian cafe street and balcony rooftops at dawn, warm golden light, romantic comedy atmosphere, empty cobblestone street, no readable signs",
  "jumanji-open-world-release": "Dense mysterious jungle temple clearing, shafts of golden light through vines, adventure atmosphere, ancient stone forms, dangerous scale",
};

function visualPrompt(item, kind) {
  const primaryGenre = item.genres?.[0] ?? "drama";
  const world = genreVisuals[primaryGenre] ?? genreVisuals.drama;
  const concept = (item.logline || item.note || item.title).replace(/\s+/g, " ").slice(0, 260);
  if (promptOverrides[item.slug]) return `${promptOverrides[item.slug]}. ${STYLE}`;
  return `${world}. Original atmospheric interpretation of this ${kind} premise, not a literal adaptation: ${concept}. ${STYLE}`;
}

async function generateImage(prompt, outPath, auth) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${auth.account}/ai/run/${MODEL}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${auth.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, steps: 4 }),
    signal: AbortSignal.timeout(180_000),
  });
  if (!res.ok) {
    const body = await res.text();
    return { ok: false, status: res.status, message: body.slice(0, 180) };
  }
  const data = await res.json();
  const b64 = data.result?.image;
  if (!b64) return { ok: false, status: res.status, message: "no image in response" };
  await sharp(Buffer.from(b64, "base64"))
    .resize(1200, 675, { fit: "cover", position: "attention" })
    .jpeg({ quality: 84 })
    .toFile(outPath);
  return { ok: true };
}

function addImageField(dataPath, slug) {
  const imageLine = `    image: "/img/titles/${slug}.jpg",`;
  let text = fs.readFileSync(dataPath, "utf8");
  const objectStart = text.indexOf(`slug: "${slug}",`);
  if (objectStart < 0) throw new Error(`cannot find ${slug} in ${dataPath}`);
  const newline = text.includes("\r\n") ? "\r\n" : "\n";
  const objectEnd = text.indexOf(`${newline}  },`, objectStart);
  const objectText = text.slice(objectStart, objectEnd);
  if (objectText.includes("image:")) return false;
  const marker = `slug: "${slug}",${newline}`;
  text = text.replace(marker, `${marker}${imageLine}${newline}`);
  fs.writeFileSync(dataPath, text);
  return true;
}

async function main() {
  if (!process.env.CF_API_TOKEN || !process.env.CF_ACCOUNT_ID) {
    console.error("Missing CF_API_TOKEN or CF_ACCOUNT_ID in .env.local");
    process.exit(1);
  }
  fs.mkdirSync(IMG_DIR, { recursive: true });
  const auth = { token: process.env.CF_API_TOKEN, account: process.env.CF_ACCOUNT_ID };
  const entities = [
    ...movies.map((item) => ({ ...item, kind: "film", dataPath: "data/movies.ts" })),
    ...series.map((item) => ({ ...item, kind: "series", dataPath: "data/series.ts" })),
    ...releaseRadar
      .filter((item) => !item.href)
      .map((item) => ({
        ...item,
        kind: item.type === "series" ? "series" : "film",
        logline: item.note,
        genres: item.type === "series" ? ["drama"] : ["adventure"],
        dataPath: "data/release-radar.ts",
      })),
  ].filter((item) => !ONLY_SLUG || item.slug === ONLY_SLUG);

  let generated = 0;
  let skipped = 0;
  let failed = 0;
  for (const item of entities) {
    const outPath = `${IMG_DIR}/${item.slug}.jpg`;
    if (!FORCE && fs.existsSync(outPath)) {
      skipped++;
      continue;
    }
    process.stdout.write(`generating ${item.slug}... `);
    const result = await generateImage(visualPrompt(item, item.kind), outPath, auth);
    if (!result.ok) {
      failed++;
      console.log(`failed (${result.status}) ${result.message}`);
      if (result.status === 429) {
        console.log("quota exhausted; rerun tomorrow to continue missing images");
        break;
      }
      continue;
    }
    if (addImageField(item.dataPath, item.slug)) {
      // Field added on first successful generation.
    }
    generated++;
    console.log("ok");
  }

  // Existing files can belong to entities whose data was reset; ensure every present file is referenced.
  for (const item of entities) {
    if (fs.existsSync(`${IMG_DIR}/${item.slug}.jpg`)) addImageField(item.dataPath, item.slug);
  }
  console.log(`done: ${generated} generated, ${skipped} skipped, ${failed} failed`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
