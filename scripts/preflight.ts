/**
 * Run every gate that CI runs, locally, before a commit is pushed.
 *
 * Why this exists: CI runs ~60 separate npm scripts and there was no single
 * local command that ran them. `npm run verify:build` passes while
 * `npm run test:uk-hub` fails, so a push looked clean and CI went red on a
 * different check each time — several round trips to discover failures that
 * were all reproducible in a few minutes locally.
 *
 * The step list is read from `.github/workflows/ci.yml` rather than copied, so
 * a step added to CI is picked up here automatically and the two cannot drift.
 * That is the same reasoning as the UK hub test deriving its slug list from the
 * predicate it renders with.
 *
 * Usage:
 *   npm run preflight              every CI step
 *   npm run preflight -- --fast    skip the slow ones (build + verify:build)
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const CI_FILE = path.join(".github", "workflows", "ci.yml");

/** Steps that must not run twice: `build` already runs generate:scheduled. */
const IMPLIED_BY_BUILD = new Set(["generate:scheduled"]);

/** Skipped by `--fast`: minutes, not seconds, and the slowest to be wrong. */
const SLOW = new Set(["build", "verify:build"]);

function ciSteps(): string[] {
  const yml = readFileSync(CI_FILE, "utf8");
  const found = [...yml.matchAll(/^\s+run:\s*npm run ([a-z:0-9-]+)\s*$/gm)].map((m) => m[1]);
  return [...new Set(found)];
}

function main() {
  const fast = process.argv.includes("--fast");
  const steps = ciSteps().filter((s) => !IMPLIED_BY_BUILD.has(s));
  if (steps.length === 0) {
    console.error(`preflight: no steps found in ${CI_FILE}`);
    process.exit(1);
  }

  const queue = fast ? steps.filter((s) => !SLOW.has(s)) : steps;
  const skipped = steps.filter((s) => !queue.includes(s));

  console.log(`preflight: ${queue.length} step(s) from ${CI_FILE}`);
  if (skipped.length) console.log(`preflight: skipped ${skipped.join(", ")}`);

  const failed: string[] = [];
  const started = Date.now();

  for (const [index, step] of queue.entries()) {
    const label = `[${index + 1}/${queue.length}] ${step}`;
    const at = Date.now();
    try {
      execFileSync("npm", ["run", step], { stdio: "inherit", shell: true });
      console.log(`✓ ${label} (${((Date.now() - at) / 1000).toFixed(1)}s)`);
    } catch {
      console.error(`✗ ${label}`);
      failed.push(step);
    }
  }

  const total = ((Date.now() - started) / 1000).toFixed(1);
  if (failed.length === 0) {
    console.log(`\npreflight: all ${queue.length} step(s) passed in ${total}s`);
    return;
  }

  // Report every failure, not just the first: discovering them one at a time is
  // the exact round-trip cost this command exists to remove.
  console.error(`\npreflight: ${failed.length} step(s) failed in ${total}s:`);
  for (const step of failed) console.error(`  - ${step}`);
  console.error(`\nRun each one directly for the full output, e.g. \`npm run ${failed[0]}\``);
  process.exit(1);
}

main();
