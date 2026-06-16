import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'php-ci',
  tagline: 'Production-ready reusable PHP CI Docker image',
  favicon: 'img/favicon.svg',

  // Production deployment target (GitHub Pages).
  url: 'https://himanshuramavat.github.io',
  baseUrl: '/php-ci-docs/',

  organizationName: 'himanshuramavat',
  projectName: 'php-ci-docs',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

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
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/php-ci-social-card.svg',
    metadata: [
      {
        name: 'description',
        content:
          'php-ci is a reusable Docker image for CI/CD pipelines supporting PHP 8.1–8.4 with Composer 2, PHPUnit and TYPO3 testing tools pre-installed.',
      },
      {
        name: 'keywords',
        content:
          'php, ci, cd, docker, composer, phpunit, typo3, laravel, github actions, gitlab ci, bitbucket pipelines',
      },
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:title', content: 'php-ci — reusable PHP CI Docker image'},
      {
        name: 'twitter:description',
        content:
          'Production-ready reusable PHP CI Docker image. Built for TYPO3, Laravel and modern PHP projects.',
      },
      {property: 'og:type', content: 'website'},
      {property: 'og:title', content: 'php-ci — reusable PHP CI Docker image'},
      {
        property: 'og:description',
        content:
          'Production-ready reusable PHP CI Docker image. Built for TYPO3, Laravel and modern PHP projects.',
      },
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
