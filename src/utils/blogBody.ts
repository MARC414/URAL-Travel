/**
 * Shared blog-body parsing for the React article view and scripts/prerender.ts.
 *
 * Keeping the block split and the pipe-table parser in one module means the
 * saved HTML and the hydrated React page agree on what is a paragraph, a table
 * and a blank line. The parser does not touch copy: it only recognises the
 * markdown structure the content already authors.
 */

export const MD_TABLE_SEPARATOR = /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/;

export interface MarkdownTableBlock {
  header: string[];
  rows: string[][];
}

/**
 * Split a blog body into blocks on blank lines. Accepts CRLF, LF and
 * whitespace-only blank lines, matching how the articles are authored.
 */
export function splitBlogBlocks(text: string): string[] {
  const source = String(text ?? "");
  if (!source) return [];
  return source.split(/\r?\n(?:[ \t]*\r?\n)+/);
}

/**
 * Markdown pipe tables in a blog body.
 *
 * Every block used to render as a paragraph, so authored pipe tables reached
 * readers as literal `| Item | Source |` text. A real <table> is what the
 * content standard requires (and what AI extractors can read as rows).
 */
export function parseMarkdownTableBlock(block: string): MarkdownTableBlock | null {
  const lines = block
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length < 2) return null;
  if (!lines.every((line) => line.startsWith("|"))) return null;
  if (!MD_TABLE_SEPARATOR.test(lines[1])) return null;
  const cells = (line: string) =>
    line
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((cell) => cell.trim());
  const [header, , ...rest] = lines;
  return { header: cells(header), rows: rest.map(cells) };
}
