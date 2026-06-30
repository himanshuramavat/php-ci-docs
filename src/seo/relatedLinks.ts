export type RelatedLink = {
  label: string;
  to: string;
};

const RELATED_BY_DOC_ID: Record<string, RelatedLink[]> = {
  intro: [
    {label: 'Quick Start', to: '/docs/quick-start'},
    {label: 'Installation', to: '/docs/installation'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
  'quick-start': [
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'Installation', to: '/docs/installation'},
    {label: 'Troubleshooting', to: '/docs/guides/troubleshooting'},
  ],
  installation: [
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
    {label: 'Quick Start', to: '/docs/quick-start'},
    {label: 'Deploy Variant', to: '/docs/reference/deploy-variant'},
  ],
  'php-81': [
    {label: 'PHP 8.2', to: '/docs/php-versions/php-82'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
    {label: 'Quick Start', to: '/docs/quick-start'},
  ],
  'php-82': [
    {label: 'PHP 8.3', to: '/docs/php-versions/php-83'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
    {label: 'Quick Start', to: '/docs/quick-start'},
  ],
  'php-83': [
    {label: 'PHP 8.4', to: '/docs/php-versions/php-84'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
  ],
  'php-84': [
    {label: 'PHP 8.3', to: '/docs/php-versions/php-83'},
    {label: 'Deploy Variant', to: '/docs/reference/deploy-variant'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
  typo3: [
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'Deploy Variant', to: '/docs/reference/deploy-variant'},
    {label: 'PHP Extensions', to: '/docs/reference/php-extensions'},
  ],
  laravel: [
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'Code Coverage', to: '/docs/guides/code-coverage'},
    {label: 'Quick Start', to: '/docs/quick-start'},
  ],
  'generic-php': [
    {label: 'PHPStan Guide', to: '/docs/guides/phpstan'},
    {label: 'Included Tools', to: '/docs/reference/included-tools'},
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
  ],
  'github-actions': [
    {label: 'GitLab CI', to: '/docs/ci-providers/gitlab-ci'},
    {label: 'Bitbucket Pipelines', to: '/docs/ci-providers/bitbucket-pipelines'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
  'gitlab-ci': [
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'Bitbucket Pipelines', to: '/docs/ci-providers/bitbucket-pipelines'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
  'bitbucket-pipelines': [
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'GitLab CI', to: '/docs/ci-providers/gitlab-ci'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
  'docker-tags': [
    {label: 'Installation', to: '/docs/installation'},
    {label: 'Deploy Variant', to: '/docs/reference/deploy-variant'},
    {label: 'Changelog', to: '/docs/reference/changelog'},
  ],
  'deploy-variant': [
    {label: 'TYPO3 Guide', to: '/docs/frameworks/typo3'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
    {label: 'Security Guide', to: '/docs/guides/security'},
  ],
  'included-tools': [
    {label: 'PHPStan Guide', to: '/docs/guides/phpstan'},
    {label: 'PHP Extensions', to: '/docs/reference/php-extensions'},
    {label: 'Generic PHP', to: '/docs/frameworks/generic-php'},
  ],
  'php-extensions': [
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
    {label: 'Included Tools', to: '/docs/reference/included-tools'},
    {label: 'Troubleshooting', to: '/docs/guides/troubleshooting'},
  ],
  changelog: [
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
    {label: 'Blog', to: '/blog'},
    {label: 'Installation', to: '/docs/installation'},
  ],
  contributing: [
    {label: 'Code of Conduct', to: '/docs/community/code-of-conduct'},
    {label: 'Security Policy', to: '/docs/community/security-policy'},
    {label: 'Introduction', to: '/docs/intro'},
  ],
  'code-of-conduct': [
    {label: 'Contributing', to: '/docs/community/contributing'},
    {label: 'Security Policy', to: '/docs/community/security-policy'},
  ],
  'security-policy': [
    {label: 'Security Guide', to: '/docs/guides/security'},
    {label: 'Contributing', to: '/docs/community/contributing'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
  phpstan: [
    {label: 'Generic PHP', to: '/docs/frameworks/generic-php'},
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'Included Tools', to: '/docs/reference/included-tools'},
  ],
  'code-coverage': [
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'Laravel Guide', to: '/docs/frameworks/laravel'},
    {label: 'Troubleshooting', to: '/docs/guides/troubleshooting'},
  ],
  'multi-stage-builds': [
    {label: 'Installation', to: '/docs/installation'},
    {label: 'Security Guide', to: '/docs/guides/security'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
  'migrate-from-setup-php': [
    {label: 'GitHub Actions', to: '/docs/ci-providers/github-actions'},
    {label: 'Quick Start', to: '/docs/quick-start'},
    {label: 'GitLab CI', to: '/docs/ci-providers/gitlab-ci'},
  ],
  troubleshooting: [
    {label: 'Installation', to: '/docs/installation'},
    {label: 'PHP Extensions', to: '/docs/reference/php-extensions'},
    {label: 'Quick Start', to: '/docs/quick-start'},
  ],
  security: [
    {label: 'Installation', to: '/docs/installation'},
    {label: 'Security Policy', to: '/docs/community/security-policy'},
    {label: 'Docker Tags', to: '/docs/reference/docker-tags'},
  ],
};

export function getRelatedLinks(docId: string | undefined): RelatedLink[] {
  if (!docId) {
    return [];
  }
  return RELATED_BY_DOC_ID[docId] ?? [];
}
