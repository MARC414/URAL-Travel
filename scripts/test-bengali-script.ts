/**
 * Fails the build when Bengali copy contains letters from another script.
 *
 * Why this exists: PR #176 shipped a Bengali article whose body mixed Arabic,
 * Cyrillic, Thai, Devanagari, Malayalam, Hebrew and CJK characters with Bengali,
 * including tokens such as `Włączaئن arbetর;}`. `tsc` passed, the prerender
 * passed, and `verify:build` passed — the page was live until a human read it.
 * A script check is a one-line rule that would have caught it before the merge.
 *
 * Rule: in Bengali copy, every letter is Bengali or Latin.
 *   - Latin stays, because product and place names keep their Latin spelling
 *     (`Klook`, `Grab`, `Maldives`, `Pešková`, `eSim`).
 *   - Bengali is the language. Any other script is corruption, not style.
 *
 * It also refuses a "Bengali" page that carries almost no Bengali, which is what
 * an English body rendered under /bn/ looks like.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const BENGALI = /[\u0980-\u09FF]/;
const LETTER = /\p{L}/u;
const BENGALI_OR_LATIN = /[\p{Script=Bengali}\p{Script=Latin}]/u;
/** Any Bengali article page must carry at least this many Bengali letters. */
const MIN_BENGALI_LETTERS = 500;

let checks = 0;
function test(name: string, fn: () => void) {
  try {
    fn();
  } catch (error) {
    console.error(`\nFAIL ${name}`);
    throw error;
  }
  checks += 1;
  console.log(`PASS ${name}`);
}

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)],
  );
}

/** Returns the first offending characters, with the line that carries them. */
function findForeignLetters(text: string): string[] {
  const problems: string[] = [];
  for (const line of text.split("\n")) {
    for (const character of line) {
      if (!LETTER.test(character) || BENGALI_OR_LATIN.test(character)) continue;
      const codePoint = `U+${character.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}`;
      problems.push(
        `${character} (${codePoint}) ${JSON.stringify(line.trim().slice(0, 90))}`,
      );
      break;
    }
    if (problems.length >= 5) break;
  }
  return problems;
}

const htmlText = (html: string) =>
  html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");

test("the Bengali sources contain no letters from another script", () => {
  const sources = [
    ...walk(path.join(ROOT, "src", "data")).filter(
      (file) => path.basename(file).startsWith("bengali") && file.endsWith(".ts"),
    ),
    ...walk(path.join(ROOT, "content", "blog")).filter((file) => file.endsWith(".md")),
  ];
  assert.ok(sources.length > 0, "no Bengali sources found");
  const problems: string[] = [];
  for (const file of sources) {
    const text = fs.readFileSync(file, "utf8");
    for (const problem of findForeignLetters(text)) {
      problems.push(`${path.relative(ROOT, file)}: ${problem}`);
    }
  }
  assert.deepEqual(problems, [], `Bengali copy mixes scripts:\n  ${problems.join("\n  ")}`);
});

test("every built Bengali page is Bengali and carries no foreign script", () => {
  const bengaliRoot = path.join(DIST, "bn");
  const pages = walk(bengaliRoot).filter((file) => file.endsWith(".html"));
  assert.ok(pages.length > 100, `expected the Bengali surface in dist/ (found ${pages.length} pages) — run npm run build first`);
  const problems: string[] = [];
  const thin: string[] = [];
  for (const file of pages) {
    const text = htmlText(fs.readFileSync(file, "utf8"));
    for (const problem of findForeignLetters(text)) {
      problems.push(`${path.relative(DIST, file)}: ${problem}`);
    }
    if (path.relative(DIST, file).startsWith(`bn${path.sep}blog${path.sep}`)) {
      const bengaliLetters = [...text].filter((character) => BENGALI.test(character)).length;
      if (bengaliLetters < MIN_BENGALI_LETTERS) {
        thin.push(`${path.relative(DIST, file)} (${bengaliLetters} Bengali letters)`);
      }
    }
  }
  assert.deepEqual(problems, [], `built Bengali HTML mixes scripts:\n  ${problems.join("\n  ")}`);
  assert.deepEqual(thin, [], `Bengali article pages look like English bodies:\n  ${thin.join("\n  ")}`);
});

test("the guard rejects the corruption it was written for", () => {
  const corrupted = [
    "কিন্তু तभी যখন লাইভ শর্ত",
    "Grab এবং Bolt Włączaئن arbetর;}",
    "বাংককের চাঁো ফ্রায়া নদী ও ওয়াট অরুণ মন্দির তামিল சொல்",
    "ตั๋ว Klook ডিল ·  VIP",
  ];
  for (const sample of corrupted) {
    assert.ok(findForeignLetters(sample).length > 0, `guard accepted corrupted copy: ${sample}`);
  }
  const clean = [
    "বাংলাদেশি ভ্রমণকারীরা Klook-এ ডিল যাচাই করেন।",
    "Pešková ও Peška বনাম Travel Service (মামলা C-315/15)",
    "Hulhumalé, Malé আর Maafushi — স্থানীয় দ্বীপ।",
  ];
  for (const sample of clean) {
    assert.deepEqual(findForeignLetters(sample), [], `guard rejected valid Bengali copy: ${sample}`);
  }
});

console.log(`\n${checks} Bengali script checks passed.`);
