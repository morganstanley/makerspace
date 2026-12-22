# Makerspace Site

This directory contains the [Docusaurus](https://docusaurus.io) source for the [Makerspace website](https://morganstanley.github.io/makerspace/). It keeps the look of the earlier Gatsby site: its header, hero banners, exercise layout and footer are in `src/theme/` and `src/components/`, and its styles in `src/css/custom.css`. CI builds the site into `site/build` and deploys it to GitHub Pages (`gh-pages` branch) when changes are merged to `main`.

## How to contribute to the site

### Dependencies

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org/en/) 26 (see `.nvmrc`) and npm 12

You can use the C-Spell plugin to validate spelling. English and French are configured in `cspell.json` at the repository root.

### Develop

```bash
cd site
npm install
npm run start
```

Then load [http://localhost:3000/makerspace/](http://localhost:3000/makerspace/). The development server serves one locale at a time; to work on French, run `npm run start -- --locale fr-CA`.

| Command | Purpose |
| --- | --- |
| `npm run start` | Development server (English) |
| `npm run build` | Production build of all three locales into `site/build` |
| `npm run serve` | Serve the production build |
| `npm run write-translations` | Add new interface strings to the `i18n/<locale>/` JSON files |
| `npm run format` | Format code with Prettier |

### Where content lives

| Content | English | French and Portuguese |
| --- | --- | --- |
| Exercises | `exercises/` | `i18n/<locale>/docusaurus-plugin-content-docs/current/` |
| Teach, About, Make a Makerspace, Continue | `src/pages/*.mdx` | `i18n/<locale>/docusaurus-plugin-content-pages/` |
| Homepage | `src/pages/index.js` | `i18n/<locale>/code.json` |
| Header, footer and exercise labels | `src/theme/Navbar`, `src/theme/Footer`, `src/components/exercises.js` | `i18n/<locale>/code.json` |
| Shared images | `assets/images/`, `static/images/` | the same files |

Pages are Markdown (`.md`) or MDX (`.mdx`); both are parsed as MDX. Tables and raw HTML such as `<details>` work.

### Translations and URLs

- English is the default locale and has no prefix (`/exercises/`). French and Portuguese pages are under `/fr-CA/` and `/pt-BR/`.
- A page that has no translation shows the English text under the locale's URL, so switching language never leads to a 404.
- Links inside translated content should not include the locale: write `/exercises/python/`, and Docusaurus adds `/fr-CA/` on French pages.
- The language menu in the header switches to the same page in the chosen language.

### Exercises

Exercises live under `exercises/<track>/...`. Current tracks are `makecode` (`intro`, `arcade`, `robotics`), `circuitpython`, `python`, `microbit` and `imagicharm`; each exercise page lists the other exercises of its `category`, by level.

Each exercise has its own folder containing an `index.md` (or `index.mdx`) and its images, for example `exercises/makecode/robotics/E2/index.md`. Every exercise starts with front matter:

```yaml
---
title: Variables and Logic Blocks
level: 3
exercise: 2
category: Robotics
description: Variables and Logic Blocks
---
```

- `category`, `level` and `exercise` place the page in the list on the left of each exercise ("Level N", then "N ) Title"), and set the previous and next links at the bottom of the page. To add an exercise, pick the next number in sequence.
- A page without `exercise`, such as `level-N/index.mdx`, gets a full-screen banner with its `title` and `subtitle`, followed by the exercises of the same `category` and `level`.
- The page title is rendered as the page heading, so don't repeat it as a top-level `#` heading. Start the body with `##` headings; they are listed under the current exercise on the left.

### Look and feel

- Banner photos are chosen in `src/css/custom.css` by the class `hero-<title>`, the page title in lower case with dashes (for example `hero-make-a-makerspace`). A title with no rule gets the default photo.
- The start of `src/css/custom.css` sets Docusaurus's base styles (Infima) back to what the Gatsby site had; the rest is the Gatsby site's CSS, unchanged.

### Publish

Create a pull request and reach out to the contributing team for review and merge. CI builds the site on every pull request to `main` and deploys to GitHub Pages when `main` is updated.

---

## Notes from experienced instructors

### General guidance

- Plan your sessions with clear learning objectives.
- Use hands-on activities and encourage questions.
- Adapt pacing based on student feedback.

---

## Sample timeline and budget

> If images are broken, convert the `.xcf` files in `/site/raw-assets/` to `.png` or `.jpg` using GIMP or an online converter, then place them in `/site/static/images/`.

Sample timeline:
![Sample Timeline](./static/images/timeline.png)

Sample budget:
![Sample Budget](./static/images/budget.png)
