import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {applySitemapPriorities, filterSitemapItems} from './src/seo/sitemap';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  jsonLdScript,
} from './src/seo/structuredData';

const SITE_ORIGIN = 'https://himanshuramavat.github.io/php-ci-docs';

const GLOBAL_KEYWORDS =
  'php docker image, php ci docker, docker php 8.3, phpunit docker container, composer docker image, php github actions docker, php gitlab ci docker, laravel docker testing, typo3 docker ci, php cd pipeline, docker image for php testing, phpunit github actions, phpstan docker, php code quality tools, reusable docker image php, php testing framework docker, bitbucket pipelines php docker, php continuous integration';

const config: Config = {
  // Short site name — used as the suffix on doc/blog titles (e.g. "Introduction | php-ci").
  title: 'php-ci',
  tagline:
    'Reusable Docker image for PHP CI/CD — PHP 8.1–8.4, Composer 2, and PHPUnit.',
  favicon: 'img/favicon.svg',

  // Production deployment target (GitHub Pages).
  url: 'https://himanshuramavat.github.io',
  baseUrl: '/php-ci-docs/',

  organizationName: 'himanshuramavat',
  projectName: 'php-ci-docs',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  headTags: [
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: jsonLdScript(buildOrganizationSchema()),
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: jsonLdScript(buildWebSiteSchema()),
    },
  ],

  // Mermaid diagram support.
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      // Offline / local full-text search.
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        indexBlog: true,
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/blog',
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/himanshuramavat/php-ci/tree/main/docs/',
        },
        blog: {
          showReadingTime: true,
          blogTitle: 'php-ci blog',
          blogDescription:
            'Release notes, announcements and tips for the php-ci Docker image.',
          postsPerPage: 10,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl:
            'https://github.com/himanshuramavat/php-ci/tree/main/blog/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
          ignorePatterns: ['/tags/**', '/blog/archive/**', '/search'],
          createSitemapItems: async (params) => {
            const {defaultCreateSitemapItems, ...rest} = params;
            const items = await defaultCreateSitemapItems(rest);
            return applySitemapPriorities(filterSitemapItems(items));
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/php-ci-social-card.svg',
    metadata: [
      {
        name: 'keywords',
        content: GLOBAL_KEYWORDS,
      },
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:site', content: '@himanshuramavat'},
      {property: 'og:site_name', content: 'php-ci Documentation'},
      {
        property: 'og:image',
        content: `${SITE_ORIGIN}/img/php-ci-social-card.svg`,
      },
      {
        property: 'og:image:alt',
        content: 'php-ci - Reusable PHP CI Docker Image',
      },
      {property: 'og:locale', content: 'en_US'},
    ],
    colorMode: {
      defaultMode: 'dark',
      // Respect the visitor's system preference on first visit.
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'php-ci',
      logo: {
        alt: 'php-ci logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {to: '/docs/guides', label: 'Guides', position: 'left'},
        {
          to: '/docs/reference/docker-tags',
          label: 'Docker Tags',
          position: 'left',
        },
        {
          href: 'https://hub.docker.com/r/himanshuramavat/php-ci',
          label: 'Docker Hub',
          position: 'right',
        },
        {
          href: 'https://github.com/himanshuramavat/php-ci',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Introduction', to: '/docs/intro'},
            {label: 'Quick Start', to: '/docs/quick-start'},
            {label: 'Installation', to: '/docs/installation'},
            {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
          ],
        },
        {
          title: 'Guides',
          items: [
            {label: 'PHPStan', to: '/docs/guides/phpstan'},
            {label: 'Code Coverage', to: '/docs/guides/code-coverage'},
            {label: 'Migrate from setup-php', to: '/docs/guides/migrate-from-setup-php'},
            {label: 'Troubleshooting', to: '/docs/guides/troubleshooting'},
            {label: 'Security', to: '/docs/guides/security'},
          ],
        },
        {
          title: 'Community',
          items: [
            {label: 'Contributing', to: '/docs/community/contributing'},
            {label: 'Code of Conduct', to: '/docs/community/code-of-conduct'},
            {label: 'Security Policy', to: '/docs/community/security-policy'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'Blog', to: '/blog'},
            {
              label: 'GitHub',
              href: 'https://github.com/himanshuramavat/php-ci',
            },
            {
              label: 'Docker Hub',
              href: 'https://hub.docker.com/r/himanshuramavat/php-ci',
            },
            {
              label: 'License (MIT)',
              href: 'https://github.com/himanshuramavat/php-ci/blob/main/LICENSE',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} php-ci. Built with Docusaurus. Licensed under MIT.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'docker', 'yaml', 'php', 'json', 'ini'],
    },
    mermaid: {
      theme: {light: 'neutral', dark: 'dark'},
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
