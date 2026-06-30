import {SITE_ORIGIN} from './structuredData';

type ChangeFreq =
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'always'
  | 'never';

type SitemapItem = {
  url: string;
  lastmod?: string | null;
  changefreq?: ChangeFreq | null;
  priority?: number | null;
};

function pathFromUrl(url: string): string {
  return url.replace(SITE_ORIGIN, '').replace(/\/$/, '') || '/';
}

const SITEMAP_EXCLUDED_PATH_PREFIXES = [
  '/blog/archive',
  '/blog/tags',
  '/search',
];

export function filterSitemapItems(items: SitemapItem[]): SitemapItem[] {
  return items.filter((item) => {
    const path = pathFromUrl(item.url);
    return !SITEMAP_EXCLUDED_PATH_PREFIXES.some(
      (prefix) => path === prefix || path.startsWith(`${prefix}/`),
    );
  });
}

export function applySitemapPriorities(items: SitemapItem[]): SitemapItem[] {
  return items.map((item) => {
    const path = pathFromUrl(item.url);

    if (path === '/') {
      return {...item, priority: 1.0};
    }
    if (['/docs/intro', '/docs/quick-start'].includes(path)) {
      return {...item, priority: 0.9};
    }
    if (
      path.startsWith('/docs/ci-providers') ||
      path.startsWith('/docs/frameworks') ||
      path.startsWith('/docs/guides') ||
      path === '/docs/installation'
    ) {
      return {...item, priority: 0.8};
    }
    if (path === '/docs/reference/changelog') {
      return {...item, priority: 0.4};
    }
    if (
      path.startsWith('/docs/reference') ||
      path.startsWith('/docs/php-versions')
    ) {
      return {...item, priority: 0.7};
    }
    if (
      path.startsWith('/docs/community') ||
      path === '/docs/reference/changelog'
    ) {
      return {...item, priority: 0.4};
    }
    if (path.startsWith('/blog/')) {
      return {...item, priority: 0.6};
    }

    return item;
  });
}
