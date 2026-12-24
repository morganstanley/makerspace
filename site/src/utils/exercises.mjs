// How the exercise pages are listed, kept free of React so the tests can
// import it. `pages` is the sorted list from plugins/exercise-index.js.

export function distinct(values) {
  return values.filter((v, i) => values.indexOf(v) === i);
}

/** The pages of one category (frontmatter `category`), in order. */
export function pagesInCategory(pages, category) {
  return pages.filter((p) => p.category === (category ?? null));
}

/** The previous and next pages of `permalink` within its category. */
export function neighbours(pages, permalink) {
  const current = pages.find((p) => p.permalink === permalink);
  if (!current) return { previous: null, next: null };
  const list = pagesInCategory(pages, current.category);
  const i = list.indexOf(current);
  return { previous: list[i - 1] ?? null, next: list[i + 1] ?? null };
}

/** Pages grouped by level, in the order the levels first appear. */
export function groupByLevel(pages) {
  return distinct(pages.map((p) => p.level)).map((level) => ({
    level,
    pages: pages.filter((p) => p.level === level),
  }));
}

/** The categories that appear, in order. */
export function categories(pages) {
  return distinct(pages.map((p) => p.category).filter((c) => c !== null));
}

/** The exercises an index page lists: same category and level, with an exercise number. */
export function indexListing(pages, { category, level }) {
  return pages.filter(
    (p) =>
      p.category === (category ?? null) &&
      p.level === (level ?? null) &&
      p.exercise !== null
  );
}
