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

const { releaseRadar } = loadTsModule("data/release-radar.ts");
const { releaseCoveragePlans, coverageWorkflow, coverageStageOffsets } = loadTsModule("data/content-calendar.ts");

const showAll = process.argv.includes("--all");
const today = new Date().toISOString().slice(0, 10);
const todayTime = Date.parse(`${today}T00:00:00.000Z`);
const releaseBySlug = new Map(releaseRadar.map((item) => [item.slug, item]));
const workflowByStage = new Map(coverageWorkflow.map((step) => [step.stage, step]));

function addDays(dateISO, days) {
  const date = new Date(`${dateISO}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function dayDiff(target) {
  return Math.round((Date.parse(`${target}T00:00:00.000Z`) - todayTime) / 86400000);
}

function urgency(target) {
  const diff = dayDiff(target);
  if (diff < 0) return `OVERDUE ${Math.abs(diff)}d`;
  if (diff === 0) return "DUE TODAY";
  if (diff <= 2) return `DUE IN ${diff}d`;
  if (diff <= 7) return `UPCOMING ${diff}d`;
  return `SCHEDULED ${diff}d`;
}

console.log(`MoviesMarvel hot-release coverage calendar — ${today} UTC`);
console.log("Targets are computed from confirmed release windows. Never publish a verdict before verified viewing.\n");

const rows = [];
for (const plan of releaseCoveragePlans) {
  const release = releaseBySlug.get(plan.releaseSlug);
  if (!release) continue;
  for (const task of plan.tasks) {
    const target = addDays(release.sortDate, coverageStageOffsets[task.stage]);
    rows.push({ plan, release, task, target, diff: dayDiff(target) });
  }
}

const groups = new Map();
for (const row of rows) {
  if (!groups.has(row.release.slug)) groups.set(row.release.slug, []);
  groups.get(row.release.slug).push(row);
}
const sortedGroups = [...groups.values()]
  .map((group) => group.sort((a, b) => a.target.localeCompare(b.target)))
  .sort((a, b) => a[0].target.localeCompare(b[0].target) || b[0].plan.priority.localeCompare(a[0].plan.priority));

for (const group of sortedGroups) {
  const visibleRows = group.filter((row) => showAll || row.task.status !== "not-needed");
  if (!visibleRows.length) continue;
  const { plan, release } = group[0];
  console.log(`\n${release.title} — ${release.dateLabel} · ${release.format}${release.platform ? ` on ${release.platform}` : ""} · priority ${plan.priority}`);
  console.log(`Audience: ${plan.audience}`);
  for (const row of visibleRows) {
    const step = workflowByStage.get(row.task.stage);
    const state = row.task.status === "planned" ? urgency(row.target) : row.task.status.toUpperCase().replace("-", " ");
    console.log(`  ${row.target}  ${state.padEnd(14)}  ${step?.label ?? row.task.stage}`);
    console.log(`             ${row.task.workingTitle}`);
    if (row.task.articleSlug) console.log(`             Article: /articles/${row.task.articleSlug}`);
    if (row.task.notes) console.log(`             Note: ${row.task.notes}`);
  }
}

console.log("\nWorkflow rules:");
for (const step of coverageWorkflow) {
  console.log(`- ${step.label} (${step.offsetDays >= 0 ? `T+${step.offsetDays}` : `T${step.offsetDays}`}): ${step.output}`);
}
