// Exposes every exercises page (title, permalink, frontmatter and top-level
// headings) as global data, so the exercise nav, previous/next links and
// index pages can list them the way the Gatsby site's GraphQL queries did.
import fs from 'node:fs/promises';
import path from 'node:path';
import { extractHeadings, sortPages } from './headings.mjs';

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
      actions.setGlobalData({ pages: sortPages(pages) });
    },
  };
}
