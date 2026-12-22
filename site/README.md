# Makerspace Site

This directory contains the [Docusaurus](https://docusaurus.io) source for the [Makerspace website](https://morganstanley.github.io/makerspace/). It uses `@morganstanley/docusaurus-preset-ms-gh-pages`, the Morgan Stanley theme from [morganstanley/ms-gh-pages](https://github.com/morganstanley/ms-gh-pages), for the header, footer, fonts and search. CI builds the site into `site/build` and deploys it to GitHub Pages (`gh-pages` branch) when changes are merged to `main`.

## How to contribute to the site

### Dependencies

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org/en/) 26 (see `.nvmrc`) and npm 12
- Read access to GitHub Packages, for the Morgan Stanley preset: create a personal access token with the `read:packages` scope and add it to your `~/.npmrc`:

  ```
  @morganstanley:registry=https://npm.pkg.github.com
  //npm.pkg.github.com/:_authToken=<token>
  ```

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
| Menu labels | `docusaurus.config.js` | `i18n/<locale>/docusaurus-theme-classic/navbar.json` |
| Shared images | `assets/images/`, `static/images/` | the same files |

Pages are Markdown (`.md`) or MDX (`.mdx`); both are parsed as MDX. Tables and raw HTML such as `<details>` work.

### Translations and URLs

- English is the default locale and has no prefix (`/exercises/`). French and Portuguese pages are under `/fr-CA/` and `/pt-BR/`.
- A page that has no translation shows the English text under the locale's URL, so switching language never leads to a 404.
- Links inside translated content should not include the locale: write `/exercises/python/`, and Docusaurus adds `/fr-CA/` on French pages.
- The language menu in the header switches to the same page in the chosen language.

### Exercises

Exercises live under `exercises/<track>/...`. Current tracks are `makecode` (`intro`, `arcade`, `robotics`), `circuitpython`, `python`, `microbit` and `imagicharm`; each has its own sidebar (`sidebars.js`).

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

- `exercise` orders pages within a level in the sidebar, and sets the previous and next links at the bottom of each page. To add an exercise, pick the next number in sequence.
- In a `level-N/index.mdx` page, `level` labels the sidebar group ("Level N", translated) and orders it.
- The page title is rendered as the page heading, so don't repeat it as a top-level `#` heading. Start the body with `##` headings; they populate the table of contents.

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
