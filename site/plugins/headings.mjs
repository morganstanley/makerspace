// Build-time helpers for plugins/exercise-index.js, kept apart so the tests
// can import them.
import GithubSlugger from 'github-slugger';

/**
 * The top-level headings of a Markdown/MDX file (## if any, otherwise ###),
 * with the anchor ids Docusaurus gives them. Skips the frontmatter and fenced
 * code, and keeps only the text of links, images and inline markup.
 */
export function extractHeadings(source) {
  const lines = source.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
  const found = [];
  let inFence = false;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) found.push({ level: m[1].length, text: m[2] });
  }
  const top = Math.min(...found.map((h) => h.level));
  const slugger = new GithubSlugger();
  return found
    .map((h) => {
      // Docusaurus slugs every heading, so keep the slugger in step with it.
      const explicit = /\{#([^}]+)\}$/.exec(h.text);
      const text = h.text
        .replace(/\s*\{#[^}]+\}$/, '')
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // links and images: keep the text
        .replace(/<[^>]+>/g, '')
        .replace(/[`*_]/g, '');
      return {
        level: h.level,
        text,
        id: explicit ? explicit[1] : slugger.slug(text),
      };
    })
    .filter((h) => h.level === top)
    .map(({ text, id }) => ({ text, id }));
}

/** As the Gatsby queries sorted them: by level, then exercise number; missing values last. */
export function sortPages(pages) {
  const key = (v) =>
    v === null || v === undefined || v === ''
      ? Number.MAX_SAFE_INTEGER
      : Number(v);
  return [...pages].sort(
    (a, b) => key(a.level) - key(b.level) || key(a.exercise) - key(b.exercise)
  );
}
