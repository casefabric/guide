// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'CaseFabric Reference Guide',
  tagline: 'How to use CaseFabric, a CMMN based case engine',
  favicon: 'img/favicon.png',

  url: 'https://guide.casefabric.com',
  baseUrl: '/',
  // Pages are written as <path>.html, so the links of the former site (/docs/<id>.html)
  // still resolve; docker/nginx/default.conf serves them without the extension.
  trailingSlash: false,

  organizationName: 'casefabric',
  projectName: 'casefabric-guide',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  markdown: {
    // .md files are CommonMark (plain HTML allowed, no JSX); only .mdx files are MDX.
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // The docs live next to this folder, in <repository>/docs.
          path: '../docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          exclude: ['assets/**'],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/favicon-32x32.png',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      docs: {
        sidebar: {
          autoCollapseCategories: true,
        },
      },
      navbar: {
        style: 'dark',
        logo: {
          alt: 'CaseFabric',
          src: 'img/casefabric.svg',
          href: '/docs',
        },
        items: [
          { to: '/docs', label: 'Overview', activeBaseRegex: '^/docs(/overview/.*)?/?$' },
          { to: '/docs/getting-started/overview', label: 'Getting Started', activeBasePath: '/docs/getting-started/' },
          { to: '/docs/training/Introduction', label: 'Training', activeBasePath: '/docs/training/' },
          { to: '/docs/cmmn/overview', label: 'CMMN', activeBasePath: '/docs/cmmn/' },
          { to: '/docs/designer/overview', label: 'Case Designer', activeBasePath: '/docs/designer/' },
          { to: '/docs/engine/overview', label: 'Case Engine', activeBasePath: '/docs/engine/' },
          { to: '/docs/extensions/overview', label: 'Extensions', activeBasePath: '/docs/extensions/' },
          { to: '/docs/api/overview', label: 'API Reference', activeBasePath: '/docs/api/' },
          { to: '/docs/mendix/overview', label: 'DCM for Mendix', activeBasePath: '/docs/mendix/' },
          { to: '/docs/release/overview', label: 'Releases', activeBasePath: '/docs/release/' },
        ],
      },
      prism: {
        additionalLanguages: ['java', 'json', 'yaml', 'bash', 'sql', 'properties'],
      },
    }),
};

module.exports = config;
