import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import {
  DocProvider,
  useDoc,
  useSidebarBreadcrumbs,
} from '@docusaurus/plugin-content-docs/client';
import DocItemMetadata from '@theme/DocItem/Metadata';
import DocItemLayout from '@theme/DocItem/Layout';
import type {Props} from '@theme/DocItem';
import {
  buildBreadcrumbListSchema,
  buildTechArticleSchema,
  jsonLdScript,
  SITE_ORIGIN,
} from '@site/src/seo/structuredData';

function DocStructuredData(): ReactNode {
  const {metadata} = useDoc();
  const sidebarBreadcrumbs = useSidebarBreadcrumbs();

  const pageUrl = `${SITE_ORIGIN}${metadata.permalink}`;

  const breadcrumbItems = [
    {name: 'Home', url: `${SITE_ORIGIN}/`},
    {name: 'Docs', url: `${SITE_ORIGIN}/docs/intro`},
  ];

  if (sidebarBreadcrumbs) {
    for (const item of sidebarBreadcrumbs) {
      if (item.type === 'category' || item.type === 'link') {
        breadcrumbItems.push({
          name: item.label,
          url: `${SITE_ORIGIN}${item.href}`,
        });
      }
    }
  }

  breadcrumbItems.push({name: metadata.title, url: pageUrl});

  const techArticle = buildTechArticleSchema({
    title: metadata.title,
    description: metadata.description,
    url: pageUrl,
    dateModified: metadata.lastUpdatedAt
      ? new Date(metadata.lastUpdatedAt).toISOString()
      : undefined,
  });

  return (
    <Head>
      <script type="application/ld+json">
        {jsonLdScript(techArticle)}
      </script>
      <script type="application/ld+json">
        {jsonLdScript(buildBreadcrumbListSchema(breadcrumbItems))}
      </script>
    </Head>
  );
}

export default function DocItem(props: Props): ReactNode {
  const docHtmlClassName = `docs-doc-id-${props.content.metadata.id}`;
  const MDXComponent = props.content;
  return (
    <DocProvider content={props.content}>
      <HtmlClassNameProvider className={docHtmlClassName}>
        <DocStructuredData />
        <DocItemMetadata />
        <DocItemLayout>
          <MDXComponent />
        </DocItemLayout>
      </HtmlClassNameProvider>
    </DocProvider>
  );
}
