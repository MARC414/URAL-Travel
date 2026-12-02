/**
 * Brand-mark integrity.
 *
 * The owner asked for one thing above all: the generic four-point "AI sparkle"
 * glyph out of the site, replaced by the real URAL Ascent mark. A one-off sweep
 * would satisfy that today and fail tomorrow — the next component that wants a
 * "new / smart" accent would reach for Sparkles again. So the rule lives here.
 *
 * It also pins the thing the pixel review caught: the brand gold #F6B73C may not
 * be used as ink on a gold surface. The first attempt at the affiliate toast did
 * exactly that and the flight path and star disappeared into the chip.
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");

let passed = 0;
const failures: string[] = [];

function test(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
    console.log(`PASS ${name}`);
  } catch (error) {
    failures.push(`${name}\n    ${(error as Error).message}`);
    console.log(`FAIL ${name}`);
  }
}

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

/** Every .ts/.tsx file under src, recursively. */
function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const SOURCE_FILES = walk(SRC);
const rel = (file: string) => path.relative(ROOT, file);

const BANNED_ICON_NAMES = new Set(["Sparkles", "Wand2", "WandSparkles", "Stars"]);

function findBannedIconReferences(fileName: string, text: string): Set<string> {
  const source = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest);
  const found = new Set<string>();
  const record = (name: string) => {
    if (BANNED_ICON_NAMES.has(name)) found.add(name);
  };

  // Identifiers include import aliases, JSX tags and property access. Ordinary copy is not code;
  // only look at strings when the syntax uses them to name a member or import/export.
  function visit(node: ts.Node) {
    if (ts.isIdentifier(node)) record(node.text);
    if (ts.isElementAccessExpression(node) && ts.isStringLiteralLike(node.argumentExpression)) {
      record(node.argumentExpression.text);
    }
    if (ts.isComputedPropertyName(node) && ts.isStringLiteralLike(node.expression)) {
      record(node.expression.text);
    }
    if (ts.isImportSpecifier(node) || ts.isExportSpecifier(node) || ts.isBindingElement(node)) {
      if (node.propertyName && ts.isStringLiteral(node.propertyName)) record(node.propertyName.text);
      if (ts.isExportSpecifier(node) && ts.isStringLiteral(node.name)) record(node.name.text);
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  return found;
}

// ---------------------------------------------------------------------------

test("icon names in product copy, template text, JSX text and comments are ignored", () => {
  const fixtures = [
    ["inventory.ts", 'export const product = { name: "Meet the Stars", label: `See Sparkles` };'],
    ["ProductCard.tsx", 'const card = <p title="Wand2">See the Stars</p>;'],
    ["inventory.ts", "// Product photos show Stars\n/* No WandSparkles in the copy. */"],
  ];
  for (const [fileName, text] of fixtures) {
    const found = findBannedIconReferences(fileName, text);
    assert(found.size === 0, `plain text in ${fileName} was reported as code: ${[...found].join(", ")}`);
  }
});

test("all banned icon imports are found even when renamed", () => {
  for (const name of ["Sparkles", "Wand2", "WandSparkles", "Stars"]) {
    const found = findBannedIconReferences("Accent.ts", `import { ${name} as Accent } from "lucide-react";`);
    assert(found.size === 1 && found.has(name), `missed aliased import of ${name}`);
  }
});

test("banned icon JSX tags and qualified references are found", () => {
  const found = findBannedIconReferences("Accent.tsx", `
    import * as Icons from "lucide-react";
    const direct = <Sparkles />;
    const qualified = <Icons.WandSparkles />;
    const bracket = Icons["Stars"];
  `);
  for (const name of ["Sparkles", "WandSparkles", "Stars"]) {
    assert(found.has(name), `missed component reference to ${name}`);
  }
});

test("statically named imports, exports and destructuring are found when quoted", () => {
  const found = findBannedIconReferences("Accent.ts", `
    import { "Stars" as Accent } from "./icon-barrel";
    export { Accent as "Sparkles" };
    const { "Wand2": Wand } = Icons;
    const { ["WandSparkles"]: AnotherWand } = Icons;
  `);
  assert(found.has("Stars"), "missed quoted import name Stars");
  assert(found.has("Sparkles"), "missed quoted export name Sparkles");
  assert(found.has("Wand2"), "missed quoted destructuring of Wand2");
  assert(found.has("WandSparkles"), "missed computed destructuring of WandSparkles");
});

const referencesByFile = SOURCE_FILES.map((file) => ({
  file,
  references: findBannedIconReferences(file, readFileSync(file, "utf8")),
}));

test("the generic Sparkles glyph is not used anywhere in src", () => {
  const offenders = referencesByFile.filter(({ references }) => references.has("Sparkles"))
    .map(({ file }) => rel(file));

  assert(
    offenders.length === 0,
    `Sparkles is back in ${offenders.length} file(s): ${offenders.join(", ")}. ` +
      `Use AscentMark for brand identity, or drop the accent entirely.`
  );
});

test("no other generic 'magic accent' icon is referenced as a brand stand-in", () => {
  const offenders = referencesByFile.filter(({ references }) =>
    [...references].some((name) => name !== "Sparkles")
  ).map(({ file }) => rel(file));
  assert(offenders.length === 0, `generic accent icon found in: ${offenders.join(", ")}`);
});

test("AscentMark exists and exposes the documented variants", () => {
  const file = path.join(SRC, "components/AscentMark.tsx");
  assert(existsSync(file), "src/components/AscentMark.tsx is missing");
  const source = readFileSync(file, "utf8");
  for (const variant of ["ivory", "navy", "monoNavy", "monoIvory", "emerald", "onIvory"]) {
    assert(source.includes(`${variant}:`), `variant "${variant}" is not mapped to a source`);
  }
});

test("every asset AscentMark references exists and ships in public/", () => {
  const source = readFileSync(path.join(SRC, "components/AscentMark.tsx"), "utf8");
  const sources = [...source.matchAll(/"(\/assets\/brand\/[^"]+)"/g)].map((m) => m[1]);
  assert(sources.length >= 4, `expected at least 4 asset paths, found ${sources.length}`);
  const missing = sources.filter(
    (asset) => !existsSync(path.join(ROOT, "public", asset.replace(/^\//, "")))
  );
  assert(missing.length === 0, `referenced but not published: ${missing.join(", ")}`);
});

test("the brand gold is never used as ink on a gold surface", () => {
  // Guard the specific mistake the pixel review found: a `bg-[#F6B73C]` wrapper
  // whose AscentMark asks for the standard ivory/navy variant, which paints the
  // gold arc onto the gold chip and erases it.
  const source = readFileSync(path.join(SRC, "App.tsx"), "utf8");
  const goldChip = /bg-\[#F6B73C\][^>]*>\s*<AscentMark[^/]*variant="([a-zA-Z]+)"/g;
  const bad: string[] = [];
  for (const match of source.matchAll(goldChip)) {
    if (!match[1].startsWith("mono")) bad.push(match[1]);
  }
  assert(
    bad.length === 0,
    `a gold-surface chip renders the "${bad.join(", ")}" variant; gold-on-gold erases the arc and star — use monoNavy`
  );
});

test("AscentMark never renders an unbounded size", () => {
  const source = readFileSync(path.join(SRC, "components/AscentMark.tsx"), "utf8");
  // The mark is line art; below ~16px the arch loses its counter. The component
  // cannot know the context, so call sites are checked instead.
  const callSites = SOURCE_FILES.filter((f) => !f.endsWith("AscentMark.tsx"));
  const tooSmall: string[] = [];
  for (const file of callSites) {
    const text = readFileSync(file, "utf8");
    for (const match of text.matchAll(/<AscentMark[^>]*size=\{(\d+)\}/g)) {
      if (Number(match[1]) < 16) tooSmall.push(`${rel(file)}: ${match[1]}px`);
    }
  }
  assert(tooSmall.length === 0, `mark rendered below legibility floor: ${tooSmall.join(", ")}`);
});

test("the colourway icon set is declared in its own manifest, original untouched", () => {
  // The owner's site.webmanifest is an ORIGINAL FILE and is not edited. The
  // expanded colourway/maskable set therefore lives in a separate manifest.
  const extraPath = path.join(ROOT, "public/assets/brand/favicon/icons-colourways.webmanifest");
  assert(existsSync(extraPath), "icons-colourways.webmanifest is missing");

  const extra = JSON.parse(readFileSync(extraPath, "utf8")) as {
    icons: { src: string; sizes: string; purpose?: string }[];
  };

  const purposes = new Set(extra.icons.map((icon) => icon.purpose ?? "any"));
  assert(purposes.has("any"), "no 'any' purpose icons declared");
  assert(purposes.has("maskable"), "no maskable icons — Android will crop the arch off");

  const sizes = new Set(extra.icons.map((icon) => icon.sizes));
  assert(sizes.has("192x192"), "no 192x192 icon");
  assert(sizes.has("512x512"), "no 512x512 icon");

  const missing = extra.icons
    .map((icon) => icon.src)
    .filter((src) => !existsSync(path.join(ROOT, "public", src.replace(/^\//, ""))));
  assert(missing.length === 0, `manifest points at missing files: ${missing.join(", ")}`);

  // And the original must still be byte-identical (also covered by the baseline).
  const original = readFileSync(
    path.join(ROOT, "public/assets/brand/favicon/site.webmanifest"),
    "utf8"
  );
  assert(
    original.includes("favicon-192.png") && !original.includes("maskable"),
    "the owner's original site.webmanifest was edited — add a new manifest instead"
  );
});

test("a root /favicon.ico exists so the default browser request does not 404", () => {
  const ico = path.join(ROOT, "public/favicon.ico");
  assert(existsSync(ico), "public/favicon.ico is missing — browsers request it by default");
  const head = readFileSync(ico).subarray(0, 6);
  assert(head.readUInt16LE(0) === 0, "favicon.ico has a bad reserved field");
  assert(head.readUInt16LE(2) === 1, "favicon.ico is not an icon container (type != 1)");
  assert(head.readUInt16LE(4) >= 1, "favicon.ico declares no images");
});

test("index.html points at the root icons it actually ships", () => {
  const html = readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert(
    /<link rel="shortcut icon" href="\/favicon\.ico"/.test(html),
    "index.html does not reference the root /favicon.ico"
  );
  assert(
    /<link rel="apple-touch-icon"[^>]*href="\/apple-touch-icon\.png"/.test(html),
    "index.html does not reference the root /apple-touch-icon.png"
  );
  // Exactly one theme-color; a second one silently overrides in some browsers.
  const themeColors = html.match(/<meta name="theme-color"/g) ?? [];
  assert(themeColors.length === 1, `expected exactly 1 theme-color meta, found ${themeColors.length}`);
});

test("every icon URL in index.html resolves to a real file in public/", () => {
  const html = readFileSync(path.join(ROOT, "index.html"), "utf8");

  // Only root-relative, unhashed references. A file placed outside public/ gets
  // rewritten to /assets/name-HASH.png by Vite, which looks fine in source and
  // 404s in production — that bug shipped once already, so pin it here.
  const refs = [...html.matchAll(/(?:rel="(?:icon|shortcut icon|apple-touch-icon|manifest)"[^>]*href=")([^"]+)"/g)]
    .map((match) => match[1])
    .filter((href) => href.startsWith("/"));

  assert(refs.length >= 4, `expected several icon references, found ${refs.length}`);

  const hashed = refs.filter((href) => /\/[^/]+-[A-Za-z0-9_-]{8}\.[a-z]+$/.test(href));
  assert(hashed.length === 0, `icon URL looks build-hashed (file may live outside public/): ${hashed.join(", ")}`);

  const missing = refs.filter((href) => !existsSync(path.join(ROOT, "public", href.replace(/^\//, ""))));
  assert(missing.length === 0, `icon referenced but not in public/: ${missing.join(", ")}`);
});

test("the owner's original brand assets are byte-for-byte unchanged", () => {
  // OWNER RULE: URAL icons are never modified — not resized, reformatted or
  // recoloured in place. New sizes and colourways are ADDED as new files. This
  // caught a real breach: favicon-16.png had been regenerated in place.
  const manifestPath = path.join(ROOT, "scripts/brand-asset-baseline.json");
  assert(existsSync(manifestPath), "brand-asset-baseline.json is missing");

  const baseline = JSON.parse(readFileSync(manifestPath, "utf8")) as {
    files: Record<string, string>;
  };

  const changed: string[] = [];
  const missing: string[] = [];
  for (const [file, expected] of Object.entries(baseline.files)) {
    const full = path.join(ROOT, file);
    if (!existsSync(full)) {
      missing.push(file);
      continue;
    }
    const actual = createHash("sha256").update(readFileSync(full)).digest("hex");
    if (actual !== expected) changed.push(file);
  }

  assert(
    changed.length === 0,
    `original brand assets were modified: ${changed.join(", ")} — ` +
      `restore them and add a new file instead of overwriting`
  );
  assert(missing.length === 0, `original brand assets were deleted: ${missing.join(", ")}`);
});

test("the icon generator never writes over an existing brand asset", () => {
  const source = readFileSync(path.join(ROOT, "scripts/generate-brand-icons.ts"), "utf8");

  // Every job must be for a NEW file, or an explicitly listed regeneration of a
  // generated (not owner) asset. The owner's set is the baseline manifest.
  const baseline = JSON.parse(
    readFileSync(path.join(ROOT, "scripts/brand-asset-baseline.json"), "utf8")
  ) as { files: Record<string, string> };
  const ownerFiles = new Set(Object.keys(baseline.files));

  const jobs = [...source.matchAll(/out:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert(jobs.length > 0, "no generation jobs found — did the script change shape?");

  const collisions = jobs.filter((out) => {
    const resolved = path
      .resolve(ROOT, "public/assets/brand/favicon", out)
      .replace(ROOT + "/", "");
    return ownerFiles.has(resolved);
  });

  assert(
    collisions.length === 0,
    `generator would overwrite owner assets: ${collisions.join(", ")}`
  );
});

// ---------------------------------------------------------------------------

if (failures.length > 0) {
  console.error(`\n${failures.length} brand-mark check(s) failed:`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`\n${passed} brand-mark checks passed.`);
