// Fails when the build is missing a page listed in tests/urls.txt, so a moved
// or renamed page can't break existing links unnoticed, or when a page's
// header links don't go to the four section pages in its own language (a link
// that goes to the wrong page that exists isn't a broken link, so the build
// doesn't catch it). Run after the build:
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

// Every page's header links go to the four section pages in its language.
const baseUrl = '/makerspace/';
const locales = ['fr-CA', 'pt-BR'];
const sections = ['exercises/', 'teach/', 'makerspace/', 'about/'];
const wrong = [];
let pages = 0;
for (const url of expected) {
  const html = fs.readFileSync(path.join(build, url, 'index.html'), 'utf8');
  const header = html.match(/<header class="header-main">[\s\S]*?<\/header>/);
  if (!header) continue;
  pages += 1;
  const locale = locales.find((l) => url.startsWith(`/${l}/`));
  const prefix = locale ? `${baseUrl}${locale}/` : baseUrl;
  const hrefs = [
    ...header[0].matchAll(/class="nav-link(?:-current)?" href="([^"]*)"/g),
  ].map((m) => m[1]);
  const want = sections.map((s) => prefix + s);
  if (hrefs.join(' ') !== want.join(' ')) {
    wrong.push(`${url}: ${hrefs.join(' ')}`);
  }
}
if (wrong.length) {
  console.error(`${wrong.length} pages have wrong header links:`);
  for (const line of wrong.slice(0, 10)) console.error(`  ${line}`);
  process.exit(1);
}

console.log(
  `All ${expected.length} pages in tests/urls.txt are built, and the header links on ${pages} pages are right.`
);
