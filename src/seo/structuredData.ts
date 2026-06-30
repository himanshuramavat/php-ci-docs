export const SITE_ORIGIN = 'https://himanshuramavat.github.io/php-ci-docs';

export type BreadcrumbItem = {
  name: string;
  url: string;
};

export function buildOrganizationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'php-ci',
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/img/logo.svg`,
    sameAs: [
      'https://github.com/himanshuramavat/php-ci',
      'https://hub.docker.com/r/himanshuramavat/php-ci',
    ],
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'php-ci Documentation',
    url: SITE_ORIGIN,
    description:
      'Documentation for php-ci — a reusable Docker image for PHP CI/CD pipelines with PHP 8.1–8.4, Composer 2, and PHPUnit.',
  };
}

export function buildSoftwareApplicationSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'php-ci',
    description:
      'Reusable Docker image for PHP CI/CD on GitHub Actions, GitLab CI, and Bitbucket Pipelines. PHP 8.1–8.4 with Composer 2 and PHPUnit.',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    url: SITE_ORIGIN,
    downloadUrl: 'https://hub.docker.com/r/himanshuramavat/php-ci',
  };
}

export function buildTechArticleSchema(params: {
  title: string;
  description: string;
  url: string;
  dateModified?: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: params.title,
    description: params.description,
    url: params.url,
    ...(params.dateModified ? {dateModified: params.dateModified} : {}),
    author: {
      '@type': 'Organization',
      name: 'php-ci',
      url: SITE_ORIGIN,
    },
    publisher: {
      '@type': 'Organization',
      name: 'php-ci',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/img/logo.svg`,
      },
    },
  };
}

export function buildBreadcrumbListSchema(
  items: BreadcrumbItem[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildBlogPostingSchema(params: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  authorName: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: params.title,
    description: params.description,
    url: params.url,
    datePublished: params.datePublished,
    author: {
      '@type': 'Person',
      name: params.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'php-ci',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}/img/logo.svg`,
      },
    },
  };
}

export function jsonLdScript(data: Record<string, unknown>): string {
  return JSON.stringify(data);
}
