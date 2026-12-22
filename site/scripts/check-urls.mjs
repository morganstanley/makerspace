// Fails when the build is missing a page listed in tests/urls.txt, so a moved
// or renamed page can't break existing links unnoticed. Run after the build:
// npm run build && npm run check-urls
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const site = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const build = path.join(site, 'build');
if (!fs.existsSync(build)) {
  console.error('No build: run npm run build first.');
  process.exit(1);
}

const expected = fs
  .readFileSync(path.join(site, 'tests', 'urls.txt'), 'utf8')
  .split('\n')
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'));

// "/exercises/" is served from build/exercises/index.html.
const missing = expected.filter(
  (url) => !fs.existsSync(path.join(build, url, 'index.html'))
);

if (missing.length) {
  console.error(
    `${missing.length} of ${expected.length} pages are missing from the build:`
  );
  for (const url of missing) console.error(`  ${url}`);
  process.exit(1);
}
console.log(`All ${expected.length} pages in tests/urls.txt are built.`);
