import { test } from 'node:test';
import assert from 'node:assert/strict';
import { extractHeadings, sortPages } from '../plugins/headings.mjs';

test('lists ## headings with Docusaurus anchor ids', () => {
  const md =
    '---\ntitle: Blink\n---\n\n## Getting Started\n\ntext\n\n### Detail\n\n## Next Steps\n';
  assert.deepEqual(extractHeadings(md), [
    { text: 'Getting Started', id: 'getting-started' },
    { text: 'Next Steps', id: 'next-steps' },
  ]);
});

test('falls back to ### when a page has no ## headings', () => {
  assert.deepEqual(extractHeadings('### One\n\n### Two\n'), [
    { text: 'One', id: 'one' },
    { text: 'Two', id: 'two' },
  ]);
});

test('ignores headings inside fenced code', () => {
  const md =
    '## Real\n\n```python\n## a comment, not a heading\n```\n\n~~~\n## nor this\n~~~\n';
  assert.deepEqual(extractHeadings(md), [{ text: 'Real', id: 'real' }]);
});

test('keeps only the text of links, images and inline markup', () => {
  const md =
    '## [Lesson 1: Introduction to Micro:bit](L1-E1)\n\n## Using `cpx.pixels` and **bold**\n\n## <span>Tagged</span> text\n';
  assert.deepEqual(extractHeadings(md), [
    {
      text: 'Lesson 1: Introduction to Micro:bit',
      id: 'lesson-1-introduction-to-microbit',
    },
    { text: 'Using cpx.pixels and bold', id: 'using-cpxpixels-and-bold' },
    { text: 'Tagged text', id: 'tagged-text' },
  ]);
});

test('uses explicit {#id} anchors', () => {
  assert.deepEqual(extractHeadings('## Setup {#setup-steps}\n'), [
    { text: 'Setup', id: 'setup-steps' },
  ]);
});

test('numbers repeated headings the way Docusaurus does', () => {
  assert.deepEqual(
    extractHeadings('## Try it\n\n## Try it\n').map((h) => h.id),
    ['try-it', 'try-it-1']
  );
});

test('slugs accented headings', () => {
  assert.deepEqual(extractHeadings('## Leçon 3 : Programmation avancée\n'), [
    {
      text: 'Leçon 3 : Programmation avancée',
      id: 'leçon-3--programmation-avancée',
    },
  ]);
});

test('a page without headings has none', () => {
  assert.deepEqual(extractHeadings('---\ntitle: x\n---\nJust text.\n'), []);
});

test('sorts by level, then exercise number, with missing values last', () => {
  const pages = [
    { id: 'l2e1', level: 2, exercise: 1 },
    { id: 'none', level: null, exercise: null },
    { id: 'l1e10', level: 1, exercise: 10 },
    { id: 'l1-index', level: 1, exercise: null },
    { id: 'l1e2', level: '1', exercise: '2' },
  ];
  assert.deepEqual(
    sortPages(pages).map((p) => p.id),
    ['l1e2', 'l1e10', 'l1-index', 'l2e1', 'none']
  );
});
