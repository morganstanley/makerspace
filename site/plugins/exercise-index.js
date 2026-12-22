// Exposes every exercises page (title, permalink, frontmatter and top-level
// headings) as global data, so the exercise nav, previous/next links and
// index pages can list them the way the Gatsby site's GraphQL queries did.
import fs from 'node:fs/promises';
import path from 'node:path';
import GithubSlugger from 'github-slugger';

// Top-level headings (## if any, otherwise ###), skipping fenced code, with
// the same anchor ids Docusaurus generates.
function extractHeadings(source) {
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

export default function exerciseIndexPlugin(context) {
  return {
    name: 'exercise-index',
    async allContentLoaded({ allContent, actions }) {
      const docs =
        allContent['docusaurus-plugin-content-docs']?.default?.loadedVersions[0]
          ?.docs ?? [];
      const pages = await Promise.all(
        docs.map(async (doc) => {
          const file = path.join(
            context.siteDir,
            doc.source.replace(/^@site\//, '')
          );
          const {
            exercise = null,
            level = null,
            category = null,
          } = doc.frontMatter;
          return {
            title: doc.title,
            permalink: doc.permalink,
            exercise,
            level,
            category,
            headings: extractHeadings(await fs.readFile(file, 'utf8')),
          };
        })
      );
      // As the Gatsby queries did: by level, then exercise number (missing values last).
      const key = (v) =>
        v === null || v === '' ? Number.MAX_SAFE_INTEGER : Number(v);
      pages.sort(
        (a, b) =>
          key(a.level) - key(b.level) || key(a.exercise) - key(b.exercise)
      );
      actions.setGlobalData({ pages });
    },
  };
}
