import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Manual sidebar mirroring the /docs tree. Category labels and ordering are
 * driven by each folder's _category_.json file, but the explicit structure
 * below keeps the navigation deterministic and easy to reorder.
 */
const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    'quick-start',
    {
      type: 'category',
      label: 'Guides',
      link: {type: 'generated-index', slug: '/guides'},
      items: [
        'guides/phpstan',
        'guides/code-coverage',
        'guides/multi-stage-builds',
        'guides/migrate-from-setup-php',
        'guides/troubleshooting',
        'guides/security',
      ],
    },
    'installation',
    {
      type: 'category',
      label: 'PHP Versions',
      link: {type: 'generated-index', slug: '/php-versions'},
      items: [
        'php-versions/php-81',
        'php-versions/php-82',
        'php-versions/php-83',
        'php-versions/php-84',
      ],
    },
    {
      type: 'category',
      label: 'Frameworks',
      link: {type: 'generated-index', slug: '/frameworks'},
      items: [
        'frameworks/typo3',
        'frameworks/laravel',
        'frameworks/generic-php',
      ],
    },
    {
      type: 'category',
      label: 'CI Providers',
      link: {type: 'generated-index', slug: '/ci-providers'},
      items: [
        'ci-providers/github-actions',
        'ci-providers/gitlab-ci',
        'ci-providers/bitbucket-pipelines',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      link: {type: 'generated-index', slug: '/reference'},
      items: [
        'reference/docker-tags',
        'reference/deploy-variant',
        'reference/included-tools',
        'reference/php-extensions',
        'reference/changelog',
      ],
    },
    {
      type: 'category',
      label: 'Community',
      link: {type: 'generated-index', slug: '/community'},
      items: [
        'community/contributing',
        'community/code-of-conduct',
        'community/security-policy',
      ],
    },
  ],
};

export default sidebars;
