// Docusaurus config for the Makerspace site. The look (header, hero banners,
// exercise layout, footer) is the site's own, in src/theme and src/css.
import { themes as prismThemes } from 'prism-react-renderer';
import remarkTextDirectivesAsText from './plugins/remark-text-directives-as-text.js';

/** `template` and `tags` were Gatsby-only frontmatter. */
async function parseFrontMatter(params) {
  const result = await params.defaultParseFrontMatter(params);
  delete result.frontMatter.template;
  delete result.frontMatter.tags;
  return result;
}

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'Makerspace by Morgan Stanley',
  tagline: 'An introduction to coding by professional software engineers',
  favicon: 'favicon.ico',
  url: 'https://morganstanley.github.io',
  baseUrl: '/makerspace/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {
    defaultLocale: 'en-US',
    locales: ['en-US', 'fr-CA', 'pt-BR'],
    localeConfigs: {
      'en-US': { label: 'English', htmlLang: 'en-US' },
      'fr-CA': { label: 'Français', htmlLang: 'fr-CA' },
      'pt-BR': { label: 'Português', htmlLang: 'pt-BR' },
    },
  },
  markdown: {
    format: 'mdx',
    parseFrontMatter,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'exercises',
          routeBasePath: 'exercises',
          // The exercise pages draw their own navigation (src/theme/DocItem/Layout).
          sidebarPath: false,
          beforeDefaultRemarkPlugins: [remarkTextDirectivesAsText],
        },
        pages: { beforeDefaultRemarkPlugins: [remarkTextDirectivesAsText] },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      },
    ],
  ],
  plugins: ['./plugins/exercise-index.js'],
  themeConfig: {
    colorMode: { defaultMode: 'light', disableSwitch: true },
    metadata: [
      {
        name: 'description',
        content: 'An introduction to coding by professional software engineers',
      },
    ],
    prism: { theme: prismThemes.dracula },
  },
};
