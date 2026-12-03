/**
 * Fails the build when Bengali copy contains letters from another script.
 *
 * Why this exists: PR #176 shipped a Bengali article whose body mixed Arabic,
 * Cyrillic, Thai, Devanagari, Malayalam, Hebrew and CJK characters with Bengali,
 * including tokens such as `Włączaئن arbetর;}`. `tsc` passed, the prerender
 * passed, and `verify:build` passed — the page was live until a human read it.
 *
 * The first version of this guard only looked at `src/data/bengali*.ts`, the blog
 * markdown, and prerendered HTML with `<script>` stripped. Three holes, all of
 * them real: the corpus of Bengali copy also lives in `src/components` and
 * `src/utils`, the FAQ JSON-LD is a `<script>` block, and the genuinely broken
 * strings were in lazily-loaded JS chunks that never appear in prerendered HTML.
 * It now reads all of `src/`, all of `content/`, every built page *including*
 * JSON-LD, and every built JS chunk.
 *
 * Rule: in Bengali copy, every letter is Bengali or Latin.
 *   - Latin stays, because product and place names keep their Latin spelling
 *     (`Klook`, `Grab`, `Maldives`, `Pešková`, `eSim`).
 *   - Bengali is the language. Any other script is corruption, not style.
 *
 * One strict rule everywhere: a line (or a JS string literal) that carries
 * Bengali may only carry Bengali and Latin letters. The single exception is the
 * AED currency label `د.إ`, which is a symbol rather than Bengali prose and is
 * stripped before the check.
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

const isLetter = (character: string) => /\p{L}/u.test(character);
const isBengaliOrLatin = (character: string) => /[\p{Script=Bengali}\p{Script=Latin}]/u.test(character);
const describe = (character: string) =>
  `${character} (U+${character.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")})`;

/**
 * The AED label is a currency symbol, not prose, and it legitimately appears in
 * a symbol table next to Bengali copy. It is the only tolerated exception.
 */
const STANDALONE_CURRENCY = /\u062F\u002E\u0625/g;
const normalize = (text: string) => text.replace(STANDALONE_CURRENCY, "AED");

/** A line that carries Bengali may only carry Bengali and Latin letters. */
function offencesInCopy(rawText: string): string[] {
  const problems: string[] = [];
  for (const line of normalize(rawText).split("\n")) {
    if (!BENGALI.test(line)) continue;
    for (const character of line) {
      if (!isLetter(character) || isBengaliOrLatin(character)) continue;
      const at = line.indexOf(character);
      problems.push(`${describe(character)} in ${JSON.stringify(line.trim().slice(Math.max(0, at - 45), at + 45))}`);
      break;
    }
  }
  return problems;
}

test("the Bengali copy in src/ and content/ uses only Bengali and Latin letters", () => {
  const sources = [
    ...walk(path.join(ROOT, "src")).filter((file) => file.endsWith(".ts") || file.endsWith(".tsx")),
    ...walk(path.join(ROOT, "content")).filter((file) => file.endsWith(".md")),
  ];
  assert.ok(sources.length > 100, `expected the whole source tree (found ${sources.length} files)`);
  let bengaliFiles = 0;
  const problems: string[] = [];
  for (const file of sources) {
    const text = fs.readFileSync(file, "utf8");
    if (!BENGALI.test(text)) continue;
    bengaliFiles += 1;
    for (const problem of offencesInCopy(text)) problems.push(`${path.relative(ROOT, file)}: ${problem}`);
  }
  assert.ok(bengaliFiles > 5, `expected Bengali copy across several source files (found ${bengaliFiles})`);
  assert.deepEqual(problems, [], `Bengali copy mixes scripts:\n  ${problems.join("\n  ")}`);
});

test("every built page is Bengali, including its JSON-LD, and carries no foreign script", () => {
  const pages = walk(DIST).filter((file) => file.endsWith(".html"));
  assert.ok(pages.length > 100, `expected the built site in dist/ (found ${pages.length} pages) — run npm run build first`);
  const problems: string[] = [];
  const thin: string[] = [];
  for (const file of pages) {
    const html = fs.readFileSync(file, "utf8");
    const relative = path.relative(DIST, file);
    for (const problem of offencesInCopy(html)) problems.push(`${relative}: ${problem}`);
    if (relative.startsWith(`bn${path.sep}blog${path.sep}`)) {
      const text = html
        .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
        .replace(/<[^>]+>/g, " ");
      const bengaliLetters = [...text].filter((character) => BENGALI.test(character)).length;
      if (bengaliLetters < MIN_BENGALI_LETTERS) thin.push(`${relative} (${bengaliLetters} Bengali letters)`);
    }
  }
  assert.deepEqual(problems, [], `built Bengali HTML mixes scripts:\n  ${problems.join("\n  ")}`);
  assert.deepEqual(thin, [], `Bengali article pages look like English bodies:\n  ${thin.join("\n  ")}`);
});

test("no built JavaScript chunk carries a foreign script inside Bengali UI copy", () => {
  const chunks = walk(path.join(DIST, "assets")).filter((file) => file.endsWith(".js"));
  assert.ok(chunks.length > 20, `expected built JS chunks (found ${chunks.length}) — run npm run build first`);
  const literal = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`((?:[^`\\]|\\.)*)`/g;
  const problems: string[] = [];
  let bengaliChunks = 0;
  for (const file of chunks) {
    const text = fs.readFileSync(file, "utf8");
    if (!BENGALI.test(text)) continue;
    bengaliChunks += 1;
    // Check string literals, not the whole minified line: code around them is
    // not copy, and one Bengali string per literal is exactly the unit users read.
    for (const match of text.matchAll(literal)) {
      const copy = match[1] ?? match[2] ?? match[3] ?? "";
      if (!BENGALI.test(copy)) continue;
      for (const problem of offencesInCopy(copy)) problems.push(`${path.relative(DIST, file)}: ${problem}`);
    }
  }
  assert.ok(bengaliChunks > 0, "no built JS chunk carries Bengali copy — the client-rendered Bengali surface disappeared");
  // Client-rendered Bengali (attraction pages, FAQ schema, cost guides) ships here
  // and nowhere else, so this is the surface a prerender-only check misses.
  assert.deepEqual(problems, [], `built JS ships corrupted Bengali copy:\n  ${problems.join("\n  ")}`);
});

test("the guard rejects the corruption it was written for", () => {
  const corrupted = [
    "কিন্তু तभी যখন লাইভ শর্ত",
    "Grab এবং Bolt Włączaئن arbetর;}",
    "বাংলাদেশি পর্যটকদের গাইডেড গুপтур ভ্রমণ",
    "ছুটির জন্য 어느 মাসগুলো সেরা",
    "আপনার ফোন শুধু пevyclueller- localidad নেটওয়ার্কের সাথে সংযুক্ত হয়",
    "থেকে আউটবাউন্ড যাত্রীদের একটিオリジナル বাংলাদেশি পাসপোর্ট",
    "বয়সসীমা लागू থাকতে পারে",
    "একজন বাংলাদেশি 여행কারী ঢাকা বিমানবন্দর",
  ];
  // Note: Latin words spliced into Bengali (`আরামleben`) are a different defect
  // class — this guard allows Latin by design, so those need human review.
  for (const sample of corrupted) {
    assert.ok(offencesInCopy(sample).length > 0, `guard accepted corrupted copy: ${sample}`);
  }
  const clean = [
    "বাংলাদেশি ভ্রমণকারীরা Klook-এ ডিল যাচাই করেন।",
    "Pešková ও Peška বনাম Travel Service (মামলা C-315/15)",
    "Hulhumalé, Malé আর Maafushi — স্থানীয় দ্বীপ।",
    "স্কিপ-দ্য-লাইন টিকেট · স্কিপ-দ্য-লাইন পাস গাইড",
    "বয়সসীমা প্রযোজ্য হতে পারে; প্রযোজ্য ভিসা নিয়ম দেখুন।",
  ];
  for (const sample of clean) {
    assert.deepEqual(offencesInCopy(sample), [], `guard rejected valid Bengali copy: ${sample}`);
  }
  // The one tolerated exception: the AED label beside Bengali copy.
  assert.deepEqual(
    offencesInCopy("মূল্য: <span>د.إ AED</span>"),
    [],
    "guard flagged the legitimate AED currency label",
  );
});

console.log(`\n${checks} Bengali script checks passed.`);
