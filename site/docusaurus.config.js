import remarkTextDirectivesAsText from './plugins/remark-text-directives-as-text.js';
import msGhPagesConfig, { parseFrontMatter as msParseFrontMatter } from '@morganstanley/docusaurus-preset-ms-gh-pages/config';

const locales = ['en-US', 'fr-CA', 'pt-BR'];
const levelWord = { 'en-US': 'Level', 'fr-CA': 'Niveau', 'pt-BR': 'Nível' };
const localeOf = (file) => locales.find((l) => file.includes(`/i18n/${l}/`)) ?? 'en-US';

/**
 * Makerspace frontmatter on top of the Morgan Stanley translation:
 * exercises sort by `exercise`, level index pages by `level`.
 * `template` and `tags` were Gatsby-only.
 */
async function parseFrontMatter(params) {
  const result = await msParseFrontMatter(params);
  const fm = result.frontMatter;
  // Path inside the exercises docs, e.g. "microbit/level-1/index.mdx".
  const doc = params.filePath.split(/\/(?:exercises|docusaurus-plugin-content-docs\/current)\//).pop();
  const isIndex = /(^|\/)index\.mdx?$/.test(doc);
  if (fm.exercise != null) {
    fm.sidebar_position = Number(fm.exercise);
  } else if (isIndex && doc.split('/').length === 2) {
    fm.sidebar_position = 0; // a curriculum's own page comes first
  } else if (isIndex && fm.level != null) {
    // Levels and grouped lessons (intro, robotics, arcade) sort by level;
    // a level-N page names its sidebar group, as the Gatsby nav did.
    fm.sidebar_position = Number(fm.level);
    if (/(^|\/)level-\d+\/index\.mdx?$/.test(doc)) {
      fm.sidebar_label ??= `${levelWord[localeOf(params.filePath)]} ${fm.level}`;
    }
  } else if (params.filePath.includes('/src/pages/') === false) {
    fm.sidebar_position = 100 + Number(fm.order ?? 0); // setup pages and the like, after the levels
  }
  delete fm.template;
  delete fm.tags;
  return result;
}

// activeBaseRegex matches the full pathname, which starts with baseUrl and,
// outside English, the locale. The Make a Makerspace page is
// /makerspace/makerspace/, so the patterns are anchored.
const localePrefix = `^/makerspace/(${locales.slice(1).join('|')}/)?`;
const page = (to, label) => ({ to, label, position: 'right', activeBaseRegex: `${localePrefix}${to.slice(1)}` });

export default msGhPagesConfig({
  title: 'Makerspace by Morgan Stanley',
  description: 'An introduction to coding by professional software engineers',
  baseUrl: '/makerspace/',
  i18n: {
    defaultLocale: 'en-US',
    locales,
    localeConfigs: {
      'en-US': { label: 'English', htmlLang: 'en-US' },
      'fr-CA': { label: 'Français', htmlLang: 'fr-CA' },
      'pt-BR': { label: 'Português', htmlLang: 'pt-BR' },
    },
  },
  markdown: { format: 'mdx', parseFrontMatter },
  navbarItems: [
    {
      to: '/',
      label: 'Home',
      position: 'right',
      // The full pathname: the homepage of any locale.
      activeBaseRegex: `${localePrefix}$`,
    },
    page('/exercises/', 'Learn'),
    page('/teach/', 'Teach'),
    page('/makerspace/', 'Make a Makerspace'),
    page('/about/', 'About'),
    { type: 'localeDropdown', position: 'right' },
    { type: 'search', position: 'right' },
  ],
  preset: {
    docs: {
      path: 'exercises',
      routeBasePath: 'exercises',
      sidebarPath: './sidebars.js',
      beforeDefaultRemarkPlugins: [remarkTextDirectivesAsText],
    },
    pages: { beforeDefaultRemarkPlugins: [remarkTextDirectivesAsText] },
    search: { language: ['en', 'fr', 'pt'] },
    theme: { customCss: './src/css/custom.css' },
  },
});
