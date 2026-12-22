import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  categories,
  groupByLevel,
  indexListing,
  neighbours,
  pagesInCategory,
} from '../src/utils/exercises.mjs';

// Shaped like the global data from plugins/exercise-index.js: already sorted.
const page = (permalink, category, level, exercise) => ({
  permalink,
  category,
  level,
  exercise,
  title: permalink,
});
const pages = [
  page('/cp/l1/', 'CircuitPython', 1, null),
  page('/cp/l1/e1/', 'CircuitPython', 1, 1),
  page('/cp/l1/e2/', 'CircuitPython', 1, 2),
  page('/mb/l1/e1/', 'microbit', 1, 1),
  page('/cp/l2/e1/', 'CircuitPython', 2, 1),
  page('/mb/l2/e1/', 'microbit', 2, 1),
  page('/exercises/', null, null, null),
];

test('previous and next stay within the category, across levels', () => {
  const { previous, next } = neighbours(pages, '/cp/l1/e2/');
  assert.equal(previous.permalink, '/cp/l1/e1/');
  assert.equal(next.permalink, '/cp/l2/e1/');
});

test('the first and last pages of a category have one neighbour', () => {
  assert.equal(neighbours(pages, '/mb/l1/e1/').previous, null);
  assert.equal(neighbours(pages, '/mb/l1/e1/').next.permalink, '/mb/l2/e1/');
  assert.equal(neighbours(pages, '/mb/l2/e1/').next, null);
});

test('an unknown page has no neighbours', () => {
  assert.deepEqual(neighbours(pages, '/nope/'), { previous: null, next: null });
});

test('groups a category by level, in order', () => {
  const groups = groupByLevel(pagesInCategory(pages, 'CircuitPython'));
  assert.deepEqual(
    groups.map((g) => [g.level, g.pages.map((p) => p.permalink)]),
    [
      [1, ['/cp/l1/', '/cp/l1/e1/', '/cp/l1/e2/']],
      [2, ['/cp/l2/e1/']],
    ]
  );
});

test('pages without a category are their own group', () => {
  assert.deepEqual(
    pagesInCategory(pages, undefined).map((p) => p.permalink),
    ['/exercises/']
  );
});

test('lists categories in the order they appear, skipping pages without one', () => {
  assert.deepEqual(categories(pages), ['CircuitPython', 'microbit']);
});

test('an index page lists the exercises of its category and level only', () => {
  assert.deepEqual(
    indexListing(pages, { category: 'CircuitPython', level: 1 }).map(
      (p) => p.permalink
    ),
    ['/cp/l1/e1/', '/cp/l1/e2/']
  );
  assert.deepEqual(
    indexListing(pages, { category: undefined, level: undefined }),
    []
  );
});
